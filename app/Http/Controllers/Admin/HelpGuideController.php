<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveHelpGuideRequest;
use App\Models\AuditLog;
use App\Models\HelpGuide;
use App\Models\User;
use App\Services\RichTextSanitizer;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class HelpGuideController extends Controller
{
    public function index(Request $request): Response
    {
        $q = trim((string) $request->string('q'));
        $category = trim((string) $request->string('category'));
        $status = trim((string) $request->string('status'));

        $query = HelpGuide::query()->orderBy('sort_order')->orderBy('id');

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('title', "%{$q}%")
                    ->orWhereLike('summary', "%{$q}%")
                    ->orWhereLike('content', "%{$q}%");
            });
        }

        if ($category !== '') {
            $query->where('category', $category);
        }

        if ($status === 'published') {
            $query->where('is_published', true);
        } elseif ($status === 'draft') {
            $query->where('is_published', false);
        }

        $guides = $query
            ->get()
            ->map(static fn (HelpGuide $guide): array => [
                'id' => $guide->id,
                'category' => $guide->category,
                'title' => $guide->title,
                'slug' => $guide->slug,
                'summary' => $guide->summary,
                'content' => $guide->content,
                'steps' => $guide->steps ?? [],
                'estimated_minutes' => $guide->estimated_minutes,
                'sort_order' => $guide->sort_order,
                'is_published' => $guide->is_published,
                'helpful_yes' => $guide->helpful_yes,
                'helpful_no' => $guide->helpful_no,
                'updated_at' => $guide->updated_at?->translatedFormat('d M Y'),
            ])
            ->values();

        $configured = config('k3hub.help_categories', []);
        /** @var list<string> $configuredCategories */
        $configuredCategories = is_array($configured) ? array_values(array_filter($configured, 'is_string')) : [];
        /** @var list<string> $existingCategories */
        $existingCategories = HelpGuide::query()
            ->distinct()
            ->pluck('category')
            ->filter(static fn (mixed $val): bool => is_string($val))
            ->values()
            ->all();
        $categoryOptions = array_values(array_unique(array_filter(
            array_merge($configuredCategories, $existingCategories),
            static fn (string $val): bool => trim($val) !== '',
        )));

        return Inertia::render('admin/help-guides/index', [
            'guides' => $guides,
            'categoryOptions' => $categoryOptions,
            'filters' => [
                'q' => $q,
                'category' => $category,
                'status' => $status,
            ],
        ]);
    }

    public function store(SaveHelpGuideRequest $request): RedirectResponse
    {
        /** @var array{category: string, title: string, summary?: string|null, content: string, steps?: array<int, array{title: string, description: string}>|null, estimated_minutes?: int|null, sort_order?: int|null, is_published?: bool} $validated */
        $validated = $request->validated();
        /** @var User $admin */
        $admin = $request->user();

        $title = trim($validated['title']);
        $slug = $this->uniqueSlug($title);
        $sanitizedContent = RichTextSanitizer::sanitize($validated['content']) ?? e(trim($validated['content']));

        $guide = HelpGuide::query()->create([
            'category' => trim($validated['category']),
            'title' => $title,
            'slug' => $slug,
            'summary' => isset($validated['summary']) && trim($validated['summary']) !== '' ? trim($validated['summary']) : null,
            'content' => $sanitizedContent,
            'steps' => $this->normalizeSteps($validated['steps'] ?? []),
            'estimated_minutes' => (int) ($validated['estimated_minutes'] ?? 3),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
            'is_published' => (bool) ($validated['is_published'] ?? true),
            'created_by' => $admin->id,
        ]);

        AuditLog::record('help_guide.created', $guide, [
            'category' => $guide->category,
            'title' => $guide->title,
        ], $admin);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Panduan bantuan berhasil ditambahkan.']);

        return back();
    }

    public function update(SaveHelpGuideRequest $request, HelpGuide $helpGuide): RedirectResponse
    {
        /** @var array{category: string, title: string, summary?: string|null, content: string, steps?: array<int, array{title: string, description: string}>|null, estimated_minutes?: int|null, sort_order?: int|null, is_published?: bool} $validated */
        $validated = $request->validated();
        /** @var User $admin */
        $admin = $request->user();

        $sanitizedContent = RichTextSanitizer::sanitize($validated['content']) ?? e(trim($validated['content']));

        $helpGuide->update([
            'category' => trim($validated['category']),
            'title' => trim($validated['title']),
            'summary' => isset($validated['summary']) && trim($validated['summary']) !== '' ? trim($validated['summary']) : null,
            'content' => $sanitizedContent,
            'steps' => $this->normalizeSteps($validated['steps'] ?? []),
            'estimated_minutes' => (int) ($validated['estimated_minutes'] ?? 3),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
            'is_published' => (bool) ($validated['is_published'] ?? true),
        ]);

        AuditLog::record('help_guide.updated', $helpGuide, [
            'category' => $helpGuide->category,
            'title' => $helpGuide->title,
        ], $admin);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Panduan bantuan berhasil diperbarui.']);

        return back();
    }

    public function destroy(Request $request, HelpGuide $helpGuide): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();

        AuditLog::record('help_guide.deleted', $helpGuide, [
            'title' => $helpGuide->title,
        ], $admin);

        $helpGuide->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Panduan bantuan berhasil dihapus.']);

        return back();
    }

    /**
     * @param  array<int, array{title: string, description: string}>  $steps
     * @return list<array{title: string, description: string}>
     */
    private function normalizeSteps(array $steps): array
    {
        $normalized = [];
        foreach ($steps as $step) {
            $stepTitle = trim($step['title']);
            $stepDescription = trim($step['description']);
            if ($stepTitle === '' && $stepDescription === '') {
                continue;
            }
            $normalized[] = [
                'title' => $stepTitle,
                'description' => $stepDescription,
            ];
        }

        return $normalized;
    }

    private function uniqueSlug(string $title): string
    {
        $base = Str::slug($title);
        if ($base === '') {
            $base = 'panduan-k3hub';
        }

        $slug = $base;
        $counter = 1;
        while (HelpGuide::query()->where('slug', $slug)->exists()) {
            $slug = $base.'-'.$counter++;
        }

        return $slug;
    }
}
