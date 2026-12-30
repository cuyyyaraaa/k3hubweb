<?php

namespace App\Http\Controllers\Public;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\BaseK3Document;
use App\Models\Category;
use App\Models\EducationMaterial;
use App\Models\Regulation;
use App\Models\SkkniStandard;
use App\Models\SniStandard;
use App\Models\User;
use App\Services\RichTextSanitizer;
use App\Support\K3DocumentCatalog;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(Request $request): Response
    {
        $authUser = $request->user();
        $viewer = $authUser instanceof User ? $authUser : null;

        $bidangCategories = Category::query()
            ->parentsOnly()
            ->with('children:id,parent_id')
            ->get()
            ->map(function (Category $category) use ($viewer): array {
                /** @var Collection<int, int> $categoryIds */
                $categoryIds = collect([$category->id])
                    ->merge($category->children->pluck('id'));

                $docCount = 0;
                foreach (K3DocumentCatalog::repositoryModelClasses() as $modelClass) {
                    $docCount += $modelClass::query()
                        ->published()
                        ->visibleTo($viewer)
                        ->whereIn('category_id', $categoryIds)
                        ->count();
                }

                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                    'description' => $category->description,
                    'documents_count' => $docCount,
                ];
            })
            ->values();

        $serializeDoc = static fn (BaseK3Document $doc): array => [
            'id' => $doc->id,
            'catalog_key' => $doc::catalogKey(),
            'title' => $doc->title,
            'slug' => $doc->slug,
            'detail_url' => $doc->publicShowUrl(),
            'document_number' => $doc->document_number,
            'type' => $doc::catalogKey(),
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
            'published_at' => $doc->published_at?->translatedFormat('d M Y'),
        ];

        /** @var Collection<int, BaseK3Document> $latestPool */
        $latestPool = collect();
        /** @var Collection<int, BaseK3Document> $popularPool */
        $popularPool = collect();

        foreach (K3DocumentCatalog::repositoryModelClasses() as $modelClass) {
            $latestPool = $latestPool->merge(
                $modelClass::query()
                    ->published()
                    ->visibleTo($viewer)
                    ->with('category:id,name,slug')
                    ->latest('published_at')
                    ->limit(6)
                    ->get(),
            );

            $popularPool = $popularPool->merge(
                $modelClass::query()
                    ->published()
                    ->visibleTo($viewer)
                    ->with('category:id,name,slug')
                    ->orderByRaw('(view_count + download_count) desc')
                    ->limit(6)
                    ->get(),
            );
        }

        $latestDocuments = $latestPool
            ->sortByDesc(static fn (BaseK3Document $doc): int => $doc->published_at?->getTimestamp() ?? 0)
            ->take(6)
            ->values()
            ->map($serializeDoc);

        $popularDocuments = $popularPool
            ->sortByDesc(static fn (BaseK3Document $doc): int => $doc->view_count + $doc->download_count)
            ->take(6)
            ->values()
            ->map($serializeDoc);

        $latestArticles = Article::query()
            ->published()
            ->with('category:id,name,slug')
            ->whereIn('type', [ArticleType::News->value, ArticleType::LessonLearned->value])
            ->latest('published_at')
            ->limit(3)
            ->get()
            ->map(static fn (Article $article): array => [
                'id' => $article->id,
                'title' => $article->title,
                'slug' => $article->slug,
                'type' => $article->type->value,
                'type_label' => $article->type->label(),
                'excerpt' => $article->excerpt,
                'cover_image_url' => $article->cover_image ? Storage::disk('public')->url($article->cover_image) : null,
                'category' => $article->category ? [
                    'name' => $article->category->name,
                    'slug' => $article->category->slug,
                ] : null,
                'published_at' => $article->published_at?->translatedFormat('d M Y'),
            ]);

        $upcomingAgendas = Article::query()
            ->published()
            ->where('type', ArticleType::Agenda->value)
            ->orderByRaw('CASE WHEN event_date >= ? THEN 0 ELSE 1 END, event_date ASC', [now()->toDateString()])
            ->limit(4)
            ->get()
            ->map(static fn (Article $agenda): array => [
                'id' => $agenda->id,
                'title' => $agenda->title,
                'slug' => $agenda->slug,
                'excerpt' => $agenda->excerpt,
                'event_date' => $agenda->event_date?->translatedFormat('d M Y'),
                'event_day' => $agenda->event_date?->format('d'),
                'event_month' => $agenda->event_date?->translatedFormat('M'),
                'location' => $agenda->location,
            ]);

        $totalRegulasi = Regulation::query()->published()->visibleTo($viewer)->count();
        $totalSni = SniStandard::query()->published()->visibleTo($viewer)->count();
        $totalSkkni = SkkniStandard::query()->published()->visibleTo($viewer)->count();
        $totalEdukasi = EducationMaterial::query()->published()->visibleTo($viewer)->count();

        $stats = [
            'totalDocuments' => $totalRegulasi + $totalSni + $totalSkkni,
            'totalRegulasi' => $totalRegulasi,
            'totalSni' => $totalSni,
            'totalSkkni' => $totalSkkni,
            'totalEdukasi' => $totalEdukasi,
            'totalArticles' => Article::query()->where('status', ContentStatus::Published->value)->count(),
        ];

        return Inertia::render('home', [
            'bidangList' => $bidangCategories,
            'latestDocuments' => $latestDocuments,
            'popularDocuments' => $popularDocuments,
            'latestArticles' => $latestArticles,
            'upcomingAgendas' => $upcomingAgendas,
            'stats' => $stats,
        ]);
    }
}
