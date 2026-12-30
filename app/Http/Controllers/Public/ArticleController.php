<?php

namespace App\Http\Controllers\Public;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Category;
use App\Models\Tag;
use App\Models\User;
use App\Services\RichTextSanitizer;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    public function index(Request $request): Response
    {
        $q = trim((string) $request->string('q'));
        $type = trim((string) $request->string('type'));
        $categorySlug = trim((string) $request->string('category'));

        $query = Article::query()
            ->published()
            ->with(['category:id,name,slug', 'creator:id,name', 'tags:id,name,slug']);

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('title', "%{$q}%")
                    ->orWhereLike('excerpt', "%{$q}%")
                    ->orWhereLike('content', "%{$q}%");
            });
        }

        if ($type !== '') {
            $query->where('type', $type);
        }

        if ($categorySlug !== '') {
            $category = Category::query()->where('slug', $categorySlug)->with('children:id,parent_id')->first();
            if ($category !== null) {
                $ids = collect([$category->id])->merge($category->children->pluck('id'))->all();
                $query->whereIn('category_id', $ids);
            }
        }

        $articles = $query->latest('published_at')->paginate(12)->withQueryString()->through(
            fn (Article $article): array => $this->serializeArticleCard($article)
        );

        $popularArticles = Article::query()
            ->published()
            ->with(['category:id,name,slug', 'creator:id,name'])
            ->orderByDesc('view_count')
            ->latest('published_at')
            ->limit(5)
            ->get()
            ->map(fn (Article $article): array => $this->serializeArticleCard($article))
            ->values();

        $upcomingAgendas = Article::query()
            ->published()
            ->where('type', ArticleType::Agenda->value)
            ->with(['category:id,name,slug', 'creator:id,name'])
            ->orderByRaw('CASE WHEN event_date >= ? THEN 0 ELSE 1 END, event_date ASC', [now()->toDateString()])
            ->limit(4)
            ->get()
            ->map(fn (Article $article): array => $this->serializeArticleCard($article))
            ->values();

        $spotlightLessons = Article::query()
            ->published()
            ->where('type', ArticleType::LessonLearned->value)
            ->with(['category:id,name,slug', 'creator:id,name'])
            ->latest('published_at')
            ->limit(3)
            ->get()
            ->map(fn (Article $article): array => $this->serializeArticleCard($article))
            ->values();

        $countsByType = Article::query()
            ->published()
            ->selectRaw('type, COUNT(*) as aggregate')
            ->groupBy('type')
            ->pluck('aggregate', 'type');

        return Inertia::render('artikel/index', [
            'articles' => $articles,
            'popularArticles' => $popularArticles,
            'upcomingAgendas' => $upcomingAgendas,
            'spotlightLessons' => $spotlightLessons,
            'stats' => [
                'total' => (int) $countsByType->sum(),
                'news' => (int) ($countsByType[ArticleType::News->value] ?? 0),
                'lesson_learned' => (int) ($countsByType[ArticleType::LessonLearned->value] ?? 0),
                'agenda' => (int) ($countsByType[ArticleType::Agenda->value] ?? 0),
            ],
            'articleTypes' => ArticleType::options(),
            'categories' => Category::query()->parentsOnly()->get(['id', 'name', 'slug']),
            'filters' => [
                'q' => $q,
                'type' => $type,
                'category' => $categorySlug,
            ],
        ]);
    }

    public function show(Request $request, Article $article): Response
    {
        $user = $request->user();
        $canPreviewUnpublished = $user instanceof User
            && $user->isApproved()
            && (
                $user->isAdmin()
                || $user->isReviewer()
                || ($user->isWriter() && $article->created_by === $user->id)
            );

        if ($article->status !== ContentStatus::Published && ! $canPreviewUnpublished) {
            abort(404);
        }

        $viewedKey = 'k3hub.viewed_articles';
        /** @var list<int> $viewedArticles */
        $viewedArticles = array_values(array_map('intval', (array) $request->session()->get($viewedKey, [])));
        if (! in_array($article->id, $viewedArticles, true)) {
            $article->increment('view_count');
            $viewedArticles[] = $article->id;
            $request->session()->put($viewedKey, array_slice($viewedArticles, -100));
        }

        $article->load(['category:id,name,slug', 'creator:id,name', 'tags:id,name,slug']);

        $relatedArticles = Article::query()
            ->published()
            ->where('id', '!=', $article->id)
            ->where('type', $article->type->value)
            ->latest('published_at')
            ->limit(4)
            ->get()
            ->map(static fn (Article $item): array => [
                'id' => $item->id,
                'title' => $item->title,
                'slug' => $item->slug,
                'type' => $item->type->value,
                'type_label' => $item->type->label(),
                'excerpt' => $item->excerpt ?: Str::limit(RichTextSanitizer::toPlainText($item->content), 110),
                'cover_image_url' => $item->cover_image ? Storage::disk('public')->url($item->cover_image) : null,
                'published_at' => $item->published_at?->translatedFormat('d M Y'),
                'event_date' => $item->event_date?->translatedFormat('d M Y'),
            ]);

        $popularArticles = Article::query()
            ->published()
            ->where('id', '!=', $article->id)
            ->orderByDesc('view_count')
            ->latest('published_at')
            ->limit(4)
            ->get()
            ->map(static fn (Article $item): array => [
                'id' => $item->id,
                'title' => $item->title,
                'slug' => $item->slug,
                'type_label' => $item->type->label(),
                'published_at' => $item->published_at?->translatedFormat('d M Y'),
                'view_count' => $item->view_count,
            ]);

        return Inertia::render('artikel/show', [
            'article' => [
                'id' => $article->id,
                'title' => $article->title,
                'slug' => $article->slug,
                'type' => $article->type->value,
                'type_label' => $article->type->label(),
                'content' => $article->content,
                'excerpt' => $article->excerpt,
                'cover_image_url' => $article->cover_image ? Storage::disk('public')->url($article->cover_image) : null,
                'event_date' => $article->event_date?->translatedFormat('d F Y'),
                'location' => $article->location,
                'author' => $article->creator->name ?? 'Direktorat Pengujian Promosi dan Pengendalian K3',
                'published_at' => $article->published_at?->translatedFormat('d F Y'),
                'view_count' => $article->view_count,
                'reading_minutes' => $this->estimateReadingMinutes($article->content),
                'meta_title' => $article->meta_title ?: $article->title,
                'meta_description' => $article->meta_description ?: Str::limit($article->excerpt ?: RichTextSanitizer::toPlainText($article->content), 155),
                'category' => $article->category ? [
                    'name' => $article->category->name,
                    'slug' => $article->category->slug,
                ] : null,
                'tags' => $article->tags->map(static fn (Tag $t): array => ['name' => $t->name, 'slug' => $t->slug])->all(),
            ],
            'relatedArticles' => $relatedArticles,
            'popularArticles' => $popularArticles,
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function serializeArticleCard(Article $article): array
    {
        return [
            'id' => $article->id,
            'title' => $article->title,
            'slug' => $article->slug,
            'type' => $article->type->value,
            'type_label' => $article->type->label(),
            'excerpt' => $article->excerpt ?: Str::limit(RichTextSanitizer::toPlainText($article->content), 165),
            'cover_image_url' => $article->cover_image ? Storage::disk('public')->url($article->cover_image) : null,
            'event_date' => $article->event_date?->translatedFormat('d M Y'),
            'event_day' => $article->event_date?->format('d'),
            'event_month' => $article->event_date?->translatedFormat('M'),
            'location' => $article->location,
            'category' => $article->category ? [
                'name' => $article->category->name,
                'slug' => $article->category->slug,
            ] : null,
            'author' => $article->creator->name ?? 'Direktorat Pengujian Promosi dan Pengendalian K3',
            'published_at' => $article->published_at?->translatedFormat('d M Y'),
            'view_count' => $article->view_count,
            'reading_minutes' => $this->estimateReadingMinutes($article->content),
        ];
    }

    private function estimateReadingMinutes(string $content): int
    {
        $words = str_word_count(RichTextSanitizer::toPlainText($content));

        return max(1, (int) ceil($words / 200));
    }
}
