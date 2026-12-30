<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveK3DocumentRequest;
use App\Models\AuditLog;
use App\Models\BaseK3Document;
use App\Models\Category;
use App\Models\Tag;
use App\Models\User;
use App\Services\RichTextSanitizer;
use App\Support\K3DocumentCatalog;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

abstract class AbstractK3DocumentController extends Controller
{
    /**
     * @return class-string<BaseK3Document>
     */
    abstract protected function modelClass(): string;

    abstract protected function catalogKey(): string;

    abstract protected function inertiaIndexPage(): string;

    abstract protected function inertiaFormPage(): string;

    protected function renderIndex(Request $request): Response
    {
        $q = trim((string) $request->string('q'));
        $status = trim((string) $request->string('status'));
        $access = trim((string) $request->string('access'));

        $modelClass = $this->modelClass();
        $meta = K3DocumentCatalog::meta($this->catalogKey());

        $query = $modelClass::query()->with(['category:id,name']);

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('title', "%{$q}%")
                    ->orWhereLike('document_number', "%{$q}%");
            });
        }

        if ($status !== '') {
            $query->where('status', $status);
        }

        if ($access === 'public') {
            $query->where('is_internal_only', false);
        } elseif ($access === 'internal') {
            $query->where('is_internal_only', true);
        }

        $documents = $query->latest()->paginate(15)->withQueryString()->through(static function (BaseK3Document $doc): array {
            return [
                'id' => $doc->id,
                'title' => $doc->title,
                'slug' => $doc->slug,
                'document_number' => $doc->document_number,
                'year' => $doc->year,
                'legal_status' => $doc->legal_status->value,
                'legal_status_label' => $doc->legal_status->label(),
                'is_internal_only' => $doc->is_internal_only,
                'has_file' => $doc->hasStoredFile(),
                'external_url' => $doc->external_url,
                'status' => $doc->status->value,
                'status_label' => $doc->status->label(),
                'category_name' => $doc->category->name,
                'view_count' => $doc->view_count,
                'download_count' => $doc->download_count,
                'public_url' => $doc->publicShowUrl(),
                'updated_at' => $doc->updated_at?->translatedFormat('d M Y H:i'),
            ];
        });

        $statusCounts = [
            'all' => $modelClass::query()->count(),
            'published' => $modelClass::query()->where('status', ContentStatus::Published->value)->count(),
            'draft' => $modelClass::query()->where('status', ContentStatus::Draft->value)->count(),
        ];

        return Inertia::render($this->inertiaIndexPage(), [
            'catalog' => [
                'key' => $meta['key'],
                'title' => $meta['admin_title'],
                'subtitle' => $meta['admin_subtitle'],
                'add_label' => $meta['add_label'],
            ],
            'documents' => $documents,
            'statusCounts' => $statusCounts,
            'contentStatuses' => ContentStatus::options(),
            'filters' => [
                'q' => $q,
                'status' => $status,
                'access' => $access,
            ],
        ]);
    }

    protected function renderCreate(): Response
    {
        return Inertia::render($this->inertiaFormPage(), [
            'document' => null,
            ...$this->formOptions(),
        ]);
    }

    protected function storeDocument(SaveK3DocumentRequest $request): RedirectResponse
    {
        /** @var array<string, mixed> $validated */
        $validated = $request->validated();
        /** @var User $admin */
        $admin = $request->user();
        $modelClass = $this->modelClass();
        $meta = K3DocumentCatalog::meta($this->catalogKey());

        [$filePath, $fileSize] = $this->handlePdfUpload($request->file('file'));
        $status = ContentStatus::from((string) $validated['status']);

        try {
            /** @var BaseK3Document $document */
            $document = DB::transaction(function () use ($modelClass, $validated, $admin, $filePath, $fileSize, $status): BaseK3Document {
                /** @var BaseK3Document $document */
                $document = $modelClass::query()->create([
                    'category_id' => $validated['category_id'],
                    'created_by' => $admin->id,
                    'replaced_by_id' => ($validated['replaced_by_id'] ?? null) ?: null,
                    'title' => $validated['title'],
                    'document_number' => $validated['document_number'] ?? null,
                    'year' => $validated['year'] ?? null,
                    'legal_status' => $validated['legal_status'],
                    'legal_note' => $validated['legal_note'] ?? null,
                    'abstract' => RichTextSanitizer::sanitize(isset($validated['abstract']) ? (string) $validated['abstract'] : null),
                    'file_path' => $filePath,
                    'file_size' => $fileSize,
                    'external_url' => $validated['external_url'] ?? null,
                    'is_internal_only' => (bool) ($validated['is_internal_only'] ?? false),
                    'slug' => $this->generateUniqueSlug((string) $validated['title']),
                    'meta_title' => $validated['meta_title'] ?? null,
                    'meta_description' => $validated['meta_description'] ?? null,
                    'status' => $status,
                    'published_at' => $status === ContentStatus::Published ? now() : null,
                ]);

                /** @var list<int> $tagIds */
                $tagIds = $validated['tags'] ?? [];
                $document->tags()->sync($tagIds);

                return $document;
            });
        } catch (Throwable $exception) {
            if ($filePath !== null) {
                Storage::disk('local')->delete($filePath);
            }

            throw $exception;
        }

        AuditLog::record(
            action: "{$meta['key']}.created",
            auditable: $document,
            details: ['title' => $document->title, 'document_number' => $document->document_number],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => "{$meta['short_label']} berhasil ditambahkan."]);

        return to_route("{$meta['admin_route_prefix']}.index");
    }

    protected function renderEdit(BaseK3Document $document): Response
    {
        $document->load('tags:id');

        return Inertia::render($this->inertiaFormPage(), [
            'document' => [
                'id' => $document->id,
                'title' => $document->title,
                'document_number' => $document->document_number ?? '',
                'category_id' => $document->category_id,
                'year' => $document->year ?? '',
                'legal_status' => $document->legal_status->value,
                'legal_note' => $document->legal_note ?? '',
                'replaced_by_id' => $document->replaced_by_id ?? '',
                'abstract' => $document->abstract ?? '',
                'external_url' => $document->external_url ?? '',
                'is_internal_only' => $document->is_internal_only,
                'status' => $document->status->value,
                'meta_title' => $document->meta_title ?? '',
                'meta_description' => $document->meta_description ?? '',
                'has_file' => $document->hasStoredFile(),
                'file_size_label' => $document->hasStoredFile() && $document->file_size !== null ? number_format($document->file_size / 1024, 0).' KB' : null,
                'slug' => $document->slug,
                'public_url' => $document->publicShowUrl(),
                'tags' => $document->tags->pluck('id')->all(),
            ],
            ...$this->formOptions($document->id),
        ]);
    }

    protected function updateDocument(SaveK3DocumentRequest $request, BaseK3Document $document): RedirectResponse
    {
        /** @var array<string, mixed> $validated */
        $validated = $request->validated();
        /** @var User $admin */
        $admin = $request->user();
        $meta = K3DocumentCatalog::meta($this->catalogKey());

        $oldFilePath = $document->file_path;
        $filePath = $oldFilePath;
        $fileSize = $document->file_size;
        $uploadedFilePath = null;

        if ((bool) ($validated['remove_file'] ?? false)) {
            $filePath = null;
            $fileSize = null;
        }

        if ($request->hasFile('file')) {
            [$uploadedFilePath, $fileSize] = $this->handlePdfUpload($request->file('file'));
            $filePath = $uploadedFilePath;
        }

        $status = ContentStatus::from((string) $validated['status']);
        $publishedAt = $document->published_at;
        if ($status === ContentStatus::Published && $publishedAt === null) {
            $publishedAt = now();
        }

        try {
            DB::transaction(function () use ($document, $validated, $filePath, $fileSize, $status, $publishedAt): void {
                $document->update([
                    'category_id' => $validated['category_id'],
                    'replaced_by_id' => ($validated['replaced_by_id'] ?? null) ?: null,
                    'title' => $validated['title'],
                    'document_number' => $validated['document_number'] ?? null,
                    'year' => $validated['year'] ?? null,
                    'legal_status' => $validated['legal_status'],
                    'legal_note' => $validated['legal_note'] ?? null,
                    'abstract' => RichTextSanitizer::sanitize(isset($validated['abstract']) ? (string) $validated['abstract'] : null),
                    'file_path' => $filePath,
                    'file_size' => $fileSize,
                    'external_url' => $validated['external_url'] ?? null,
                    'is_internal_only' => (bool) ($validated['is_internal_only'] ?? false),
                    'meta_title' => $validated['meta_title'] ?? null,
                    'meta_description' => $validated['meta_description'] ?? null,
                    'status' => $status,
                    'published_at' => $publishedAt,
                ]);

                /** @var list<int> $tagIds */
                $tagIds = $validated['tags'] ?? [];
                $document->tags()->sync($tagIds);
            });
        } catch (Throwable $exception) {
            if ($uploadedFilePath !== null) {
                Storage::disk('local')->delete($uploadedFilePath);
            }

            throw $exception;
        }

        if ($oldFilePath !== null && $oldFilePath !== $filePath) {
            Storage::disk('local')->delete($oldFilePath);
        }

        AuditLog::record(
            action: "{$meta['key']}.updated",
            auditable: $document,
            details: ['title' => $document->title, 'legal_status' => $document->legal_status->value],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => "Perubahan {$meta['short_label']} berhasil disimpan."]);

        return to_route("{$meta['admin_route_prefix']}.index");
    }

    protected function destroyDocument(Request $request, BaseK3Document $document): RedirectResponse
    {
        $title = $document->title;
        $filePath = $document->file_path;
        $meta = K3DocumentCatalog::meta($this->catalogKey());

        /** @var User $admin */
        $admin = $request->user();

        DB::transaction(function () use ($document, $meta, $title, $admin, $filePath): void {
            AuditLog::record("{$meta['key']}.deleted", $document, ['title' => $title], $admin);

            $document->tags()->detach();
            $document->favorites()->delete();
            $document->delete();

            if ($filePath !== null) {
                DB::afterCommit(static function () use ($filePath): void {
                    Storage::disk('local')->delete($filePath);
                });
            }
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => "{$meta['short_label']} '{$title}' telah dihapus."]);

        return back();
    }

    /**
     * @return array<string, mixed>
     */
    private function formOptions(?int $ignoreId = null): array
    {
        $modelClass = $this->modelClass();
        $meta = K3DocumentCatalog::meta($this->catalogKey());

        $categories = Category::query()
            ->with('parent:id,name')
            ->orderByRaw('COALESCE(parent_id, id), sort_order, id')
            ->get()
            ->map(static fn (Category $cat): array => [
                'id' => $cat->id,
                'name' => $cat->parent ? "{$cat->parent->name} — {$cat->name}" : $cat->name,
            ]);

        $replacementCandidates = $modelClass::query()
            ->when($ignoreId !== null, static fn (Builder $q) => $q->where('id', '!=', $ignoreId))
            ->orderByDesc('year')
            ->orderBy('title')
            ->limit(80)
            ->get(['id', 'title', 'document_number'])
            ->map(static fn (BaseK3Document $doc): array => [
                'id' => $doc->id,
                'label' => $doc->document_number ? "{$doc->document_number} — {$doc->title}" : $doc->title,
            ]);

        return [
            'catalog' => [
                'key' => $meta['key'],
                'title' => $meta['title'],
                'short_label' => $meta['short_label'],
                'number_label' => $meta['number_label'],
                'number_placeholder' => $meta['number_placeholder'],
            ],
            'categories' => $categories,
            'tags' => Tag::query()->orderBy('name')->get(['id', 'name']),
            'replacementCandidates' => $replacementCandidates,
            'legalStatuses' => DocumentLegalStatus::options(),
            'contentStatuses' => ContentStatus::options(),
            'maxPdfMb' => (int) round((int) config('k3hub.uploads.pdf_max_kb', 20480) / 1024),
        ];
    }

    /**
     * @return array{0: string|null, 1: int|null}
     */
    private function handlePdfUpload(mixed $file): array
    {
        if (! $file instanceof UploadedFile) {
            return [null, null];
        }

        $path = $file->store('documents', 'local');

        return [is_string($path) ? $path : null, $file->getSize() ?: null];
    }

    private function generateUniqueSlug(string $title): string
    {
        $modelClass = $this->modelClass();
        $base = Str::slug($title) ?: 'dokumen-k3';
        $slug = $base;
        $counter = 2;

        while ($modelClass::query()->where('slug', $slug)->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
