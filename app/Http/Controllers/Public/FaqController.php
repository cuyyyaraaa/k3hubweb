<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Services\RichTextSanitizer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FaqController extends Controller
{
    public function index(Request $request): Response
    {
        $faqs = Faq::query()
            ->published()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(static fn (Faq $faq): array => [
                'id' => $faq->id,
                'category' => $faq->category,
                'question' => $faq->question,
                'answer' => $faq->answer,
                'plain_text' => RichTextSanitizer::toPlainText($faq->answer),
                'helpful_yes' => $faq->helpful_yes,
                'helpful_no' => $faq->helpful_no,
            ])
            ->values();

        $configuredOrder = config('k3hub.faq_categories', []);
        $categories = $faqs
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

        return Inertia::render('faq', [
            'faqs' => $faqs,
            'categories' => $categories,
            'initialFilters' => [
                'q' => trim((string) $request->string('q')),
                'category' => trim((string) $request->string('category')),
            ],
        ]);
    }

    public function feedback(Request $request, Faq $faq): RedirectResponse
    {
        if (! $faq->is_published) {
            abort(404);
        }

        /** @var array{helpful: bool} $validated */
        $validated = $request->validate([
            'helpful' => ['required', 'boolean'],
        ]);

        $votedKey = 'k3hub.voted_faqs';
        /** @var list<int> $votedFaqs */
        $votedFaqs = array_values(array_map('intval', (array) $request->session()->get($votedKey, [])));

        if (in_array($faq->id, $votedFaqs, true)) {
            Inertia::flash('toast', [
                'type' => 'info',
                'message' => 'Masukan Anda untuk FAQ ini sudah tercatat sebelumnya.',
            ]);

            return back();
        }

        if ($validated['helpful']) {
            $faq->increment('helpful_yes');
        } else {
            $faq->increment('helpful_no');
        }

        $votedFaqs[] = $faq->id;
        $request->session()->put($votedKey, array_slice($votedFaqs, -100));

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Terima kasih atas masukan Anda.',
        ]);

        return back();
    }
}
