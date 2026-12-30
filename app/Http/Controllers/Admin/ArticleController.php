<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveArticleRequest;
use App\Models\Article;
use App\Models\AuditLog;
use App\Models\Category;
use App\Models\Tag;
use App\Models\User;
use App\Services\RichTextSanitizer;
use App\Services\RoutineSessionSyncService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class ArticleController extends Controller
{
    public function __construct(
        private RoutineSessionSyncService $syncService,
    ) {}

    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', Article::class);

        /** @var User $user */
        $user = $request->user();

        $q = trim((string) $request->string('q'));
        $type = trim((string) $request->string('type'));
        $status = trim((string) $request->string('status'));

        $baseQuery = Article::query();
        if (! $user->isAdmin() && $user->isWriter() && ! $user->isReviewer()) {
            $baseQuery->where('created_by', $user->id);
        }

        $statusCounts = [
            'all' => (clone $baseQuery)->count(),
            'draft' => (clone $baseQuery)->where('status', ContentStatus::Draft->value)->count(),
            'pending_review' => (clone $baseQuery)->where('status', ContentStatus::PendingReview->value)->count(),
            'needs_revision' => (clone $baseQuery)->where('status', ContentStatus::NeedsRevision->value)->count(),
            'published' => (clone $baseQuery)->where('status', ContentStatus::Published->value)->count(),
        ];

        $query = (clone $baseQuery)->with([
            'category:id,name',
            'creator:id,name',
            'reviewer:id,name',
            'routineSession.program:id,name',
        ]);

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('title', "%{$q}%")
                    ->orWhereHas('creator', static fn (Builder $authorQuery): Builder => $authorQuery->whereLike('name', "%{$q}%"));
            });
        }

        if ($type !== '') {
            $query->where('type', $type);
        }

        if ($status !== '') {
            $query->where('status', $status);
        }

        if ($user->isReviewer() && ! $user->isAdmin()) {
            $query->orderByRaw("CASE WHEN status = 'pending_review' THEN 0 ELSE 1 END")
                ->orderByDesc('submitted_at')
                ->latest();
        } elseif ($user->isWriter() && ! $user->isAdmin()) {
            $query->orderByRaw("CASE WHEN status = 'needs_revision' THEN 0 WHEN status = 'draft' THEN 1 ELSE 2 END")
                ->latest();
        } else {
            $query->latest();
        }

        $articles = $query->paginate(15)->withQueryString()->through(static fn (Article $article): array => [
            'id' => $article->id,
            'title' => $article->title,
            'slug' => $article->slug,
            'type' => $article->type->value,
            'type_label' => $article->type->label(),
            'status' => $article->status->value,
            'status_label' => $article->status->label(),
            'category_name' => $article->category->name ?? 'Umum',
            'author_name' => $article->creator->name ?? 'Redaksi K3 Hub',
            'reviewer_name' => $article->reviewer?->name,
            'submitted_at' => $article->submitted_at?->translatedFormat('d M Y, H:i'),
            'reviewed_at' => $article->reviewed_at?->translatedFormat('d M Y, H:i'),
            'review_notes' => $article->review_notes,
            'event_date' => $article->event_date?->translatedFormat('d M Y'),
            'view_count' => $article->view_count,
            'routine_session_id' => $article->routineSession?->id,
            'routine_session_label' => $article->routineSession?->displayLabel(),
            'updated_at' => $article->updated_at?->translatedFormat('d M Y'),
            'is_own_article' => $article->created_by === $user->id,
            'can_edit' => Gate::forUser($user)->allows('update', $article),
            'can_delete' => Gate::forUser($user)->allows('delete', $article),
            'can_submit' => Gate::forUser($user)->allows('submitForReview', $article),
            'can_review' => Gate::forUser($user)->allows('viewReview', $article),
            'can_decide' => Gate::forUser($user)->allows('decideReview', $article),
        ]);

        return Inertia::render('admin/articles/index', [
            'articles' => $articles,
            'statusCounts' => $statusCounts,
            'articleTypes' => ArticleType::options(),
            'contentStatuses' => ContentStatus::articleOptions(),
            'permissions' => [
                'canCreate' => Gate::forUser($user)->allows('create', Article::class),
                'canReview' => $user->isAdmin() || $user->isReviewer(),
                'isAdmin' => $user->isAdmin(),
                'isWriter' => $user->isWriter(),
                'isReviewer' => $user->isReviewer(),
            ],
            'filters' => [
                'q' => $q,
                'type' => $type,
                'status' => $status,
            ],
        ]);
    }

    public function create(Request $request): Response
    {
        Gate::authorize('create', Article::class);

        /** @var User $user */
        $user = $request->user();

        return Inertia::render('admin/articles/form', [
            'article' => null,
            ...$this->formOptions($user),
        ]);
    }

    public function store(SaveArticleRequest $request): RedirectResponse
    {
        Gate::authorize('create', Article::class);

        /** @var array<string, mixed> $validated */
        $validated = $request->validated();
        /** @var User $user */
        $user = $request->user();

        $coverPath = $this->handleCoverUpload($request->file('cover_image'));
        $status = ContentStatus::from((string) $validated['status']);

        try {
            $article = DB::transaction(function () use ($validated, $user, $coverPath, $status): Article {
                $article = Article::query()->create([
                    'category_id' => ($validated['category_id'] ?? null) ?: null,
                    'created_by' => $user->id,
                    'title' => $validated['title'],
                    'type' => $validated['type'],
                    'content' => RichTextSanitizer::sanitize((string) $validated['content']) ?? '',
                    'excerpt' => $validated['excerpt'] ?? null,
                    'cover_image' => $coverPath,
                    'event_date' => ($validated['event_date'] ?? null) ?: null,
                    'location' => $validated['location'] ?? null,
                    'slug' => $this->generateUniqueSlug((string) $validated['title']),
                    'meta_title' => $validated['meta_title'] ?? null,
                    'meta_description' => $validated['meta_description'] ?? null,
                    'status' => $status,
                    'published_at' => $status === ContentStatus::Published ? now() : null,
                    'submitted_at' => $status === ContentStatus::PendingReview ? now() : null,
                    'reviewed_by' => $status === ContentStatus::Published ? $user->id : null,
                    'reviewed_at' => $status === ContentStatus::Published ? now() : null,
                ]);

                $article->tags()->sync($validated['tags'] ?? []);

                return $article;
            });
        } catch (Throwable $exception) {
            if ($coverPath !== null) {
                Storage::disk('public')->delete($coverPath);
            }

            throw $exception;
        }

        AuditLog::record(
            action: $status === ContentStatus::PendingReview ? 'article.submitted_for_review' : 'article.created',
            auditable: $article,
            details: ['title' => $article->title, 'type' => $article->type->value, 'status' => $status->value],
            actor: $user,
        );

        $toastMessage = $status === ContentStatus::PendingReview
            ? 'Naskah berhasil disimpan dan diajukan ke Reviewer.'
            : 'Artikel / Agenda berhasil disimpan.';

        Inertia::flash('toast', ['type' => 'success', 'message' => $toastMessage]);

        return to_route('admin.articles.index');
    }

    public function edit(Request $request, Article $article): Response
    {
        Gate::authorize('update', $article);

        /** @var User $user */
        $user = $request->user();
        $article->load(['tags:id', 'reviewer:id,name', 'routineSession.program:id,name']);

        return Inertia::render('admin/articles/form', [
            'article' => [
                'id' => $article->id,
                'title' => $article->title,
                'type' => $article->type->value,
                'category_id' => $article->category_id ?? '',
                'content' => $article->content,
                'excerpt' => $article->excerpt ?? '',
                'event_date' => $article->event_date?->format('Y-m-d') ?? '',
                'location' => $article->location ?? '',
                'status' => $article->status->value,
                'status_label' => $article->status->label(),
                'review_notes' => $article->review_notes,
                'reviewer_name' => $article->reviewer?->name,
                'reviewed_at' => $article->reviewed_at?->translatedFormat('d M Y, H:i'),
                'submitted_at' => $article->submitted_at?->translatedFormat('d M Y, H:i'),
                'meta_title' => $article->meta_title ?? '',
                'meta_description' => $article->meta_description ?? '',
                'cover_image_url' => $article->cover_image ? Storage::disk('public')->url($article->cover_image) : null,
                'slug' => $article->slug,
                'tags' => $article->tags->pluck('id')->all(),
                'routine_session' => $article->routineSession ? [
                    'id' => $article->routineSession->id,
                    'label' => $article->routineSession->displayLabel(),
                ] : null,
            ],
            ...$this->formOptions($user),
        ]);
    }

    public function update(SaveArticleRequest $request, Article $article): RedirectResponse
    {
        Gate::authorize('update', $article);

        /** @var array<string, mixed> $validated */
        $validated = $request->validated();
        /** @var User $user */
        $user = $request->user();

        $oldCoverPath = $article->cover_image;
        $coverPath = $oldCoverPath;
        $uploadedCoverPath = null;

        if ((bool) ($validated['remove_cover'] ?? false)) {
            $coverPath = null;
        }

        if ($request->hasFile('cover_image')) {
            $uploadedCoverPath = $this->handleCoverUpload($request->file('cover_image'));
            $coverPath = $uploadedCoverPath;
        }

        $status = ContentStatus::from((string) $validated['status']);
        $publishedAt = $article->published_at;
        if ($status === ContentStatus::Published && $publishedAt === null) {
            $publishedAt = now();
        }

        $submittedAt = $article->submitted_at;
        if ($status === ContentStatus::PendingReview) {
            $submittedAt = now();
        }

        $reviewedBy = $article->reviewed_by;
        $reviewedAt = $article->reviewed_at;
        if ($status === ContentStatus::Published && $article->status !== ContentStatus::Published) {
            $reviewedBy = $user->id;
            $reviewedAt = now();
        }

        try {
            DB::transaction(function () use (
                $article,
                $validated,
                $coverPath,
                $status,
                $publishedAt,
                $submittedAt,
                $reviewedBy,
                $reviewedAt,
            ): void {
                $article->update([
                    'category_id' => ($validated['category_id'] ?? null) ?: null,
                    'title' => $validated['title'],
                    'type' => $validated['type'],
                    'content' => RichTextSanitizer::sanitize((string) $validated['content']) ?? '',
                    'excerpt' => $validated['excerpt'] ?? null,
                    'cover_image' => $coverPath,
                    'event_date' => ($validated['event_date'] ?? null) ?: null,
                    'location' => $validated['location'] ?? null,
                    'meta_title' => $validated['meta_title'] ?? null,
                    'meta_description' => $validated['meta_description'] ?? null,
                    'status' => $status,
                    'published_at' => $publishedAt,
                    'submitted_at' => $submittedAt,
                    'reviewed_by' => $reviewedBy,
                    'reviewed_at' => $reviewedAt,
                ]);

                $article->tags()->sync($validated['tags'] ?? []);

                $this->syncService->syncSessionFromArticle($article);
            });
        } catch (Throwable $exception) {
            if ($uploadedCoverPath !== null) {
                Storage::disk('public')->delete($uploadedCoverPath);
            }

            throw $exception;
        }

        if ($oldCoverPath !== null && $oldCoverPath !== $coverPath) {
            Storage::disk('public')->delete($oldCoverPath);
        }

        AuditLog::record(
            action: $status === ContentStatus::PendingReview ? 'article.submitted_for_review' : 'article.updated',
            auditable: $article,
            details: ['title' => $article->title, 'status' => $article->status->value],
            actor: $user,
        );

        $toastMessage = $status === ContentStatus::PendingReview
            ? 'Naskah berhasil diperbarui dan diajukan ke Reviewer.'
            : 'Artikel / Agenda berhasil diperbarui.';

        Inertia::flash('toast', ['type' => 'success', 'message' => $toastMessage]);

        return to_route('admin.articles.index');
    }

    public function destroy(Request $request, Article $article): RedirectResponse
    {
        Gate::authorize('delete', $article);

        $title = $article->title;
        $coverPath = $article->cover_image;
        /** @var User $user */
        $user = $request->user();

        DB::transaction(function () use ($article, $title, $user, $coverPath): void {
            $this->syncService->cleanupBeforeArticleDelete($article);

            AuditLog::record('article.deleted', $article, ['title' => $title], $user);

            $article->tags()->detach();
            $article->delete();

            if ($coverPath !== null) {
                DB::afterCommit(static function () use ($coverPath): void {
                    Storage::disk('public')->delete($coverPath);
                });
            }
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => "Artikel '{$title}' telah dihapus."]);

        return back();
    }

    public function review(Request $request, Article $article): Response
    {
        Gate::authorize('viewReview', $article);

        /** @var User $user */
        $user = $request->user();
        $article->load(['category:id,name', 'creator:id,name,unit_kerja', 'reviewer:id,name', 'tags:id,name', 'routineSession.program:id,name']);

        return Inertia::render('admin/articles/review', [
            'article' => [
                'id' => $article->id,
                'title' => $article->title,
                'slug' => $article->slug,
                'type' => $article->type->value,
                'type_label' => $article->type->label(),
                'status' => $article->status->value,
                'status_label' => $article->status->label(),
                'category_name' => $article->category->name ?? 'Umum',
                'author_name' => $article->creator->name ?? 'Redaksi K3 Hub',
                'author_unit' => $article->creator?->unit_kerja,
                'reviewer_name' => $article->reviewer?->name,
                'submitted_at' => $article->submitted_at?->translatedFormat('d M Y, H:i'),
                'reviewed_at' => $article->reviewed_at?->translatedFormat('d M Y, H:i'),
                'published_at' => $article->published_at?->translatedFormat('d M Y, H:i'),
                'review_notes' => $article->review_notes,
                'excerpt' => $article->excerpt,
                'content' => $article->content,
                'cover_image_url' => $article->cover_image ? Storage::disk('public')->url($article->cover_image) : null,
                'event_date' => $article->event_date?->translatedFormat('l, d F Y'),
                'location' => $article->location,
                'meta_title' => $article->meta_title,
                'meta_description' => $article->meta_description,
                'tags' => $article->tags->pluck('name')->all(),
                'routine_session_label' => $article->routineSession?->displayLabel(),
            ],
            'isOwnArticle' => $article->created_by === $user->id,
            'canDecide' => Gate::forUser($user)->allows('decideReview', $article),
            'canEdit' => Gate::forUser($user)->allows('update', $article),
        ]);
    }

    public function submitForReview(Request $request, Article $article): RedirectResponse
    {
        Gate::authorize('submitForReview', $article);

        /** @var User $user */
        $user = $request->user();

        $article->update([
            'status' => ContentStatus::PendingReview,
            'submitted_at' => now(),
        ]);

        AuditLog::record(
            action: 'article.submitted_for_review',
            auditable: $article,
            details: ['title' => $article->title],
            actor: $user,
        );

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Naskah berhasil diajukan untuk ditinjau Reviewer.',
        ]);

        return back();
    }

    public function approveAndPublish(Request $request, Article $article): RedirectResponse
    {
        Gate::authorize('decideReview', $article);

        /** @var array{review_notes?: string|null} $validated */
        $validated = $request->validate([
            'review_notes' => ['nullable', 'string', 'max:2000'],
        ]);

        /** @var User $reviewer */
        $reviewer = $request->user();
        $notes = isset($validated['review_notes']) && trim($validated['review_notes']) !== ''
            ? trim($validated['review_notes'])
            : null;

        DB::transaction(function () use ($article, $reviewer, $notes): void {
            $article->update([
                'status' => ContentStatus::Published,
                'published_at' => $article->published_at ?? now(),
                'reviewed_by' => $reviewer->id,
                'reviewed_at' => now(),
                'review_notes' => $notes,
            ]);

            $this->syncService->syncSessionFromArticle($article);
        });

        AuditLog::record(
            action: 'article.approved_published',
            auditable: $article,
            details: ['title' => $article->title, 'reviewer' => $reviewer->name],
            actor: $reviewer,
        );

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Artikel / Agenda telah disetujui dan diterbitkan ke publik.',
        ]);

        return to_route('admin.articles.index');
    }

    public function requestRevision(Request $request, Article $article): RedirectResponse
    {
        Gate::authorize('decideReview', $article);

        /** @var array{review_notes: string} $validated */
        $validated = $request->validate(
            [
                'review_notes' => ['required', 'string', 'min:10', 'max:2000'],
            ],
            [
                'review_notes.required' => 'Catatan revisi wajib diisi agar Writer mengetahui bagian yang perlu diperbaiki.',
                'review_notes.min' => 'Catatan revisi minimal 10 karakter.',
            ],
        );

        /** @var User $reviewer */
        $reviewer = $request->user();

        $article->update([
            'status' => ContentStatus::NeedsRevision,
            'reviewed_by' => $reviewer->id,
            'reviewed_at' => now(),
            'review_notes' => trim($validated['review_notes']),
        ]);

        AuditLog::record(
            action: 'article.revision_requested',
            auditable: $article,
            details: ['title' => $article->title, 'reviewer' => $reviewer->name],
            actor: $reviewer,
        );

        Inertia::flash('toast', [
            'type' => 'warning',
            'message' => 'Naskah dikembalikan ke Writer disertai catatan revisi.',
        ]);

        return to_route('admin.articles.index');
    }

    /**
     * @return array<string, mixed>
     */
    private function formOptions(User $user): array
    {
        $categories = Category::query()
            ->with('parent:id,name')
            ->orderByRaw('COALESCE(parent_id, id), sort_order, id')
            ->get()
            ->map(static fn (Category $cat): array => [
                'id' => $cat->id,
                'name' => $cat->parent ? "{$cat->parent->name} — {$cat->name}" : $cat->name,
            ]);

        $contentStatuses = $user->isAdmin()
            ? [
                ['value' => ContentStatus::Draft->value, 'label' => ContentStatus::Draft->label()],
                ['value' => ContentStatus::PendingReview->value, 'label' => ContentStatus::PendingReview->label()],
                ['value' => ContentStatus::Published->value, 'label' => ContentStatus::Published->label()],
            ]
            : ContentStatus::writerOptions();

        return [
            'categories' => $categories,
            'tags' => Tag::query()->orderBy('name')->get(['id', 'name']),
            'articleTypes' => ArticleType::options(),
            'contentStatuses' => $contentStatuses,
            'isAdmin' => $user->isAdmin(),
            'maxImageMb' => (int) round((int) config('k3hub.uploads.image_max_kb', 5120) / 1024),
        ];
    }

    private function handleCoverUpload(?UploadedFile $file): ?string
    {
        if (! $file instanceof UploadedFile) {
            return null;
        }

        $path = $file->store('covers', 'public');

        return is_string($path) ? $path : null;
    }

    private function generateUniqueSlug(string $title): string
    {
        $baseSlug = Str::slug($title) ?: 'artikel-k3';
        $slug = $baseSlug;
        $counter = 1;

        while (Article::query()->where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.$counter++;
        }

        return $slug;
    }
}
