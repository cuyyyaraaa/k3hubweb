<?php

namespace App\Http\Controllers\Public;

use App\Enums\DocumentLegalStatus;
use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\BaseK3Document;
use App\Models\Category;
use App\Models\Tag;
use App\Models\User;
use App\Models\UserFavorite;
use App\Services\RichTextSanitizer;
use App\Support\K3DocumentCatalog;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class K3DocumentCatalogController extends Controller
{
    public function index(Request $request, string $section): Response
    {
        if (! in_array($section, ['regulasi', 'sni', 'skkni'], true)) {
            abort(404);
        }

        $meta = K3DocumentCatalog::meta($section);
        $modelClass = $meta['model'];

        $q = trim((string) $request->string('q'));
        $categorySlug = trim((string) $request->string('category'));
        $year = $request->integer('year');
        $legalStatus = trim((string) $request->string('legal_status'));
        $access = trim((string) $request->string('access'));
        $tagSlug = trim((string) $request->string('tag'));
        $sort = trim((string) $request->string('sort', 'terbaru'));

        $authUser = $request->user();
        $viewer = $authUser instanceof User ? $authUser : null;

        $query = $modelClass::query()
            ->published()
            ->visibleTo($viewer)
            ->with(['category:id,parent_id,name,slug', 'tags:id,name,slug']);

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('title', "%{$q}%")
                    ->orWhereLike('document_number', "%{$q}%")
                    ->orWhereLike('abstract', "%{$q}%");
            });
        }

        $categoryIds = Category::familyIdsBySlug($categorySlug);
        if ($categoryIds !== null) {
            $query->whereIn('category_id', $categoryIds);
        }

        if ($year > 0) {
            $query->where('year', $year);
        }

        if ($legalStatus !== '') {
            $query->where('legal_status', $legalStatus);
        }

        if ($access === 'public') {
            $query->where('is_internal_only', false);
        } elseif ($access === 'internal') {
            $query->where('is_internal_only', true);
        }

        if ($tagSlug !== '') {
            $query->whereHas('tags', fn (Builder $builder) => $builder->where('slug', $tagSlug));
        }

        match ($sort) {
            'populer' => $query->orderByRaw('(view_count + download_count) desc'),
            'terlama' => $query->orderBy('year')->orderBy('published_at'),
            default => $query->latest('published_at'),
        };

        $documents = $query->paginate(12)->withQueryString()->through(static fn (BaseK3Document $doc): array => [
            'id' => $doc->id,
            'catalog_key' => $doc::catalogKey(),
            'title' => $doc->title,
            'slug' => $doc->slug,
            'detail_url' => $doc->publicShowUrl(),
            'document_number' => $doc->document_number,
            'type_label' => $doc::catalogShortLabel(),
            'year' => $doc->year,
            'legal_status' => $doc->legal_status->value,
            'legal_status_label' => $doc->legal_status->label(),
            'is_internal_only' => $doc->is_internal_only,
            'is_external' => $doc->isExternal(),
            'abstract' => RichTextSanitizer::toPlainText($doc->abstract) ?: null,
            'view_count' => $doc->view_count,
            'download_count' => $doc->download_count,
            'category' => [
                'name' => $doc->category->name,
                'slug' => $doc->category->slug,
            ],
            'tags' => $doc->tags->map(static fn (Tag $t): array => ['name' => $t->name, 'slug' => $t->slug])->all(),
            'published_at' => $doc->published_at?->translatedFormat('d M Y'),
        ]);

        $categories = Category::query()
            ->parentsOnly()
            ->with('children:id,parent_id,name,slug')
            ->get()
            ->map(static fn (Category $cat): array => [
                'id' => $cat->id,
                'name' => $cat->name,
                'slug' => $cat->slug,
                'children' => $cat->children->map(static fn (Category $child): array => [
                    'id' => $child->id,
                    'name' => $child->name,
                    'slug' => $child->slug,
                ])->all(),
            ]);

        $years = $modelClass::query()
            ->published()
            ->visibleTo($viewer)
            ->whereNotNull('year')
            ->distinct()
            ->orderByDesc('year')
            ->pluck('year')
            ->values();

        return Inertia::render('dokumen-k3/index', [
            'catalog' => [
                'key' => $meta['key'],
                'title' => $meta['title'],
                'short_label' => $meta['short_label'],
                'eyebrow' => $meta['eyebrow'],
                'subtitle' => $meta['subtitle'],
                'index_url' => route($meta['public_index_route']),
            ],
            'documents' => $documents,
            'categories' => $categories,
            'years' => $years,
            'tags' => Tag::query()->orderBy('name')->get(['id', 'name', 'slug']),
            'legalStatuses' => DocumentLegalStatus::options(),
            'canViewInternal' => $viewer instanceof User && $viewer->isApproved(),
            'filters' => [
                'q' => $q,
                'category' => $categorySlug,
                'year' => $year > 0 ? (string) $year : '',
                'legal_status' => $legalStatus,
                'access' => $access,
                'tag' => $tagSlug,
                'sort' => $sort,
            ],
        ]);
    }

    public function show(Request $request, string $slug): Response|RedirectResponse
    {
        $section = (string) $request->route('section', '');
        $meta = K3DocumentCatalog::meta($section);
        $modelClass = $meta['model'];

        /** @var BaseK3Document $document */
        $document = $modelClass::query()->where('slug', $slug)->firstOrFail();

        $user = $request->user();
        $viewer = $user instanceof User ? $user : null;

        $gateRedirect = $this->authorizeDocumentAccess(
            document: $document,
            viewer: $viewer,
            guestMessage: 'Dokumen internal hanya dapat dilihat oleh pegawai terverifikasi. Silakan masuk terlebih dahulu.',
        );
        if ($gateRedirect instanceof RedirectResponse) {
            return $gateRedirect;
        }

        $viewedKey = 'k3hub.viewed_documents';
        $documentToken = $meta['key'].':'.$document->id;
        /** @var list<string> $viewedDocuments */
        $viewedDocuments = array_values(array_map('strval', (array) $request->session()->get($viewedKey, [])));
        if (! in_array($documentToken, $viewedDocuments, true)) {
            $document->increment('view_count');
            $viewedDocuments[] = $documentToken;
            $request->session()->put($viewedKey, array_slice($viewedDocuments, -100));
        }

        $document->load([
            'category.parent:id,name,slug',
            'tags:id,name,slug',
            'replacedBy:id,title,slug,document_number',
            'replacements:id,replaced_by_id,title,slug,document_number',
        ]);

        $isFavorited = $viewer instanceof User && $viewer->isApproved()
            ? UserFavorite::query()
                ->where('user_id', $viewer->id)
                ->where('favoritable_type', $document->getMorphClass())
                ->where('favoritable_id', $document->id)
                ->exists()
            : false;

        $relatedDocuments = $modelClass::query()
            ->published()
            ->visibleTo($viewer)
            ->with('category:id,name,slug')
            ->where('category_id', $document->category_id)
            ->where('id', '!=', $document->id)
            ->latest('published_at')
            ->limit(4)
            ->get()
            ->map(static fn (BaseK3Document $doc): array => [
                'id' => $doc->id,
                'title' => $doc->title,
                'slug' => $doc->slug,
                'detail_url' => $doc->publicShowUrl(),
                'document_number' => $doc->document_number,
                'type_label' => $doc::catalogShortLabel(),
                'year' => $doc->year,
                'legal_status' => $doc->legal_status->value,
                'legal_status_label' => $doc->legal_status->label(),
                'is_internal_only' => $doc->is_internal_only,
            ]);

        /** @var BaseK3Document|null $replacedBy */
        $replacedBy = $document->getRelation('replacedBy');
        /** @var iterable<int, BaseK3Document> $replacements */
        $replacements = $document->getRelation('replacements');

        $replacementsList = [];
        foreach ($replacements as $prev) {
            $replacementsList[] = [
                'title' => $prev->title,
                'slug' => $prev->slug,
                'detail_url' => $prev->publicShowUrl(),
                'document_number' => $prev->document_number,
            ];
        }

        return Inertia::render('dokumen-k3/show', [
            'catalog' => [
                'key' => $meta['key'],
                'title' => $meta['title'],
                'short_label' => $meta['short_label'],
                'back_label' => $meta['back_label'],
                'index_url' => route($meta['public_index_route']),
            ],
            'document' => [
                'id' => $document->id,
                'catalog_key' => $document::catalogKey(),
                'title' => $document->title,
                'slug' => $document->slug,
                'stream_url' => $document->publicStreamUrl(),
                'type_label' => $document::catalogLabel(),
                'short_label' => $document::catalogShortLabel(),
                'document_number' => $document->document_number,
                'year' => $document->year,
                'legal_status' => $document->legal_status->value,
                'legal_status_label' => $document->legal_status->label(),
                'legal_note' => $document->legal_note,
                'abstract' => $document->abstract,
                'has_file' => $document->hasStoredFile(),
                'file_size_label' => $document->hasStoredFile() && $document->file_size !== null ? number_format($document->file_size / 1024, 0).' KB' : null,
                'external_url' => $document->external_url,
                'is_external' => $document->isExternal(),
                'is_internal_only' => $document->is_internal_only,
                'can_access_file' => $document->isAccessibleBy($viewer),
                'view_count' => $document->view_count,
                'download_count' => $document->download_count,
                'published_at' => $document->published_at?->translatedFormat('d F Y'),
                'meta_title' => $document->meta_title ?: $document->title,
                'meta_description' => $document->meta_description ?: Str::limit(RichTextSanitizer::toPlainText($document->abstract), 155),
                'category' => [
                    'name' => $document->category->name,
                    'slug' => $document->category->slug,
                    'parent' => $document->category->parent ? [
                        'name' => $document->category->parent->name,
                        'slug' => $document->category->parent->slug,
                    ] : null,
                ],
                'tags' => $document->tags->map(static fn (Tag $t): array => ['name' => $t->name, 'slug' => $t->slug])->all(),
                'replaced_by' => $replacedBy instanceof BaseK3Document ? [
                    'title' => $replacedBy->title,
                    'slug' => $replacedBy->slug,
                    'detail_url' => $replacedBy->publicShowUrl(),
                    'document_number' => $replacedBy->document_number,
                ] : null,
                'replacements' => $replacementsList,
            ],
            'isFavorited' => $isFavorited,
            'relatedDocuments' => $relatedDocuments,
        ]);
    }

    public function streamFile(Request $request, string $slug): StreamedResponse|RedirectResponse
    {
        $section = (string) $request->route('section', '');
        $meta = K3DocumentCatalog::meta($section);
        $modelClass = $meta['model'];

        /** @var BaseK3Document $document */
        $document = $modelClass::query()->where('slug', $slug)->firstOrFail();

        $user = $request->user();
        $viewer = $user instanceof User ? $user : null;

        $gateRedirect = $this->authorizeDocumentAccess(
            document: $document,
            viewer: $viewer,
            guestMessage: 'Silakan masuk menggunakan akun pegawai terverifikasi untuk mengakses dokumen internal.',
        );
        if ($gateRedirect instanceof RedirectResponse) {
            return $gateRedirect;
        }

        if (! $document->hasStoredFile() || $document->file_path === null) {
            abort(404, 'Berkas PDF tidak tersedia untuk dokumen ini.');
        }

        $downloadedKey = 'k3hub.downloaded_documents';
        $documentToken = $meta['key'].':'.$document->id;
        /** @var list<string> $downloadedDocuments */
        $downloadedDocuments = array_values(array_map('strval', (array) $request->session()->get($downloadedKey, [])));
        if (! in_array($documentToken, $downloadedDocuments, true)) {
            $document->increment('download_count');
            $downloadedDocuments[] = $documentToken;
            $request->session()->put($downloadedKey, array_slice($downloadedDocuments, -100));
        }

        if ($document->is_internal_only && $viewer instanceof User) {
            AuditLog::record(
                action: 'document.internal_accessed',
                auditable: $document,
                details: ['title' => $document->title, 'document_number' => $document->document_number, 'catalog' => $meta['key']],
                actor: $viewer,
            );
        }

        $filename = Str::slug($document->document_number ?: $document->title).'.pdf';

        // Penyimpanan cloud: alihkan ke tautan sementara agar tidak melewati batas ukuran respons serverless.
        if (config('filesystems.disks.local.driver') === 's3') {
            return redirect()->away(Storage::disk('local')->temporaryUrl(
                $document->file_path,
                now()->addMinutes(5),
                [
                    'ResponseContentType' => 'application/pdf',
                    'ResponseContentDisposition' => 'inline; filename="'.$filename.'"',
                ],
            ));
        }

        return Storage::disk('local')->response($document->file_path, $filename, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="'.$filename.'"',
        ]);
    }

    public function legacyIndex(Request $request): RedirectResponse
    {
        $type = trim((string) $request->string('type'));
        $targetRoute = match ($type) {
            'sni' => 'sni.index',
            'skkni' => 'skkni.index',
            'edukasi' => 'edukasi.index',
            default => 'regulasi.index',
        };

        $query = $request->except('type');

        return to_route($targetRoute, $query, 301);
    }

    public function legacyShow(string $slug): RedirectResponse
    {
        $found = K3DocumentCatalog::findBySlugAcrossAll($slug);
        if (! $found instanceof BaseK3Document) {
            abort(404);
        }

        return redirect()->to($found->publicShowUrl(), 301);
    }

    public function legacyStream(string $slug): RedirectResponse
    {
        $found = K3DocumentCatalog::findBySlugAcrossAll($slug);
        if (! $found instanceof BaseK3Document) {
            abort(404);
        }

        return redirect()->to($found->publicStreamUrl(), 301);
    }

    private function authorizeDocumentAccess(
        BaseK3Document $document,
        ?User $viewer,
        string $guestMessage,
    ): ?RedirectResponse {
        $isApprovedAdmin = $viewer instanceof User && $viewer->isApproved() && $viewer->isAdmin();

        if (! $document->isPublished() && ! $isApprovedAdmin) {
            abort(404);
        }

        if ($document->is_internal_only) {
            if (! $viewer instanceof User) {
                Inertia::flash('toast', [
                    'type' => 'warning',
                    'message' => $guestMessage,
                ]);

                return redirect()->route('login');
            }

            if (! $viewer->isApproved()) {
                return to_route('account.status');
            }
        }

        return null;
    }
}
