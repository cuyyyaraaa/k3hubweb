<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\HelpGuide;
use App\Services\RichTextSanitizer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HelpGuideController extends Controller
{
    public function index(Request $request): Response
    {
        $guides = HelpGuide::query()
            ->published()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(static fn (HelpGuide $guide): array => [
                'id' => $guide->id,
                'category' => $guide->category,
                'title' => $guide->title,
                'slug' => $guide->slug,
                'summary' => $guide->summary,
                'content' => $guide->content,
                'plain_text' => RichTextSanitizer::toPlainText($guide->content),
                'steps' => $guide->steps ?? [],
                'estimated_minutes' => $guide->estimated_minutes,
                'helpful_yes' => $guide->helpful_yes,
                'helpful_no' => $guide->helpful_no,
            ])
            ->values();

        $configuredOrder = config('k3hub.help_categories', []);
        $categories = $guides
            ->groupBy('category')
            ->map(static fn ($group, string $name): array => [
                'name' => $name,
                'count' => $group->count(),
            ])
            ->sortBy(static function (array $item) use ($configuredOrder): int {
                $index = array_search($item['name'], $configuredOrder, true);

                return $index === false ? 999 : (int) $index;
            })
            ->values()
            ->all();

        return Inertia::render('bantuan', [
            'guides' => $guides,
            'categories' => $categories,
            'initialFilters' => [
                'q' => trim((string) $request->string('q')),
                'category' => trim((string) $request->string('category')),
                'guide' => trim((string) $request->string('guide')),
            ],
        ]);
    }

    public function feedback(Request $request, HelpGuide $helpGuide): RedirectResponse
    {
        if (! $helpGuide->is_published) {
            abort(404);
        }

        /** @var array{helpful: bool} $validated */
        $validated = $request->validate([
            'helpful' => ['required', 'boolean'],
        ]);

        $votedKey = 'k3hub.voted_help_guides';
        /** @var list<int> $votedGuides */
        $votedGuides = array_values(array_map('intval', (array) $request->session()->get($votedKey, [])));

        if (in_array($helpGuide->id, $votedGuides, true)) {
            Inertia::flash('toast', [
                'type' => 'info',
                'message' => 'Masukan Anda untuk panduan ini sudah tercatat sebelumnya.',
            ]);

            return back();
        }

        if ($validated['helpful']) {
            $helpGuide->increment('helpful_yes');
        } else {
            $helpGuide->increment('helpful_no');
        }

        $votedGuides[] = $helpGuide->id;
        $request->session()->put($votedKey, array_slice($votedGuides, -100));

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Terima kasih atas masukan Anda.',
        ]);

        return back();
    }
}
