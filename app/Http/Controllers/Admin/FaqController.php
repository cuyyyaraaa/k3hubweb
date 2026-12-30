<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveFaqRequest;
use App\Models\AuditLog;
use App\Models\Faq;
use App\Models\User;
use App\Services\RichTextSanitizer;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FaqController extends Controller
{
    public function index(Request $request): Response
    {
        $q = trim((string) $request->string('q'));
        $category = trim((string) $request->string('category'));
        $status = trim((string) $request->string('status'));

        $query = Faq::query()->orderBy('sort_order')->orderBy('id');

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('question', "%{$q}%")
                    ->orWhereLike('answer', "%{$q}%");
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

        $faqs = $query
            ->get()
            ->map(static fn (Faq $faq): array => [
                'id' => $faq->id,
                'category' => $faq->category,
                'question' => $faq->question,
                'answer' => $faq->answer,
                'answer_preview' => RichTextSanitizer::toPlainText($faq->answer),
                'sort_order' => $faq->sort_order,
                'is_published' => $faq->is_published,
                'helpful_yes' => $faq->helpful_yes,
                'helpful_no' => $faq->helpful_no,
                'updated_at' => $faq->updated_at?->translatedFormat('d M Y'),
            ])
            ->values();

        $configured = config('k3hub.faq_categories', []);
        /** @var list<string> $configuredCategories */
        $configuredCategories = is_array($configured) ? array_values(array_filter($configured, 'is_string')) : [];
        /** @var list<string> $existingCategories */
        $existingCategories = Faq::query()
            ->distinct()
            ->pluck('category')
            ->filter(static fn (mixed $val): bool => is_string($val))
            ->values()
            ->all();
        $categoryOptions = array_values(array_unique(array_filter(
            array_merge($configuredCategories, $existingCategories),
            static fn (string $val): bool => trim($val) !== '',
        )));

        return Inertia::render('admin/faqs/index', [
            'faqs' => $faqs,
            'categoryOptions' => $categoryOptions,
            'filters' => [
                'q' => $q,
                'category' => $category,
                'status' => $status,
            ],
        ]);
    }

    public function store(SaveFaqRequest $request): RedirectResponse
    {
        /** @var array{category: string, question: string, answer: string, sort_order?: int|null, is_published?: bool} $validated */
        $validated = $request->validated();
        /** @var User $admin */
        $admin = $request->user();

        $sanitizedAnswer = RichTextSanitizer::sanitize($validated['answer']) ?? e(trim($validated['answer']));

        $faq = Faq::query()->create([
            'category' => trim($validated['category']),
            'question' => trim($validated['question']),
            'answer' => $sanitizedAnswer,
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
            'is_published' => (bool) ($validated['is_published'] ?? true),
            'created_by' => $admin->id,
        ]);

        AuditLog::record('faq.created', $faq, [
            'category' => $faq->category,
            'question' => $faq->question,
        ], $admin);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'FAQ berhasil ditambahkan.']);

        return back();
    }

    public function update(SaveFaqRequest $request, Faq $faq): RedirectResponse
    {
        /** @var array{category: string, question: string, answer: string, sort_order?: int|null, is_published?: bool} $validated */
        $validated = $request->validated();
        /** @var User $admin */
        $admin = $request->user();

        $sanitizedAnswer = RichTextSanitizer::sanitize($validated['answer']) ?? e(trim($validated['answer']));

        $faq->update([
            'category' => trim($validated['category']),
            'question' => trim($validated['question']),
            'answer' => $sanitizedAnswer,
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
            'is_published' => (bool) ($validated['is_published'] ?? true),
        ]);

        AuditLog::record('faq.updated', $faq, [
            'category' => $faq->category,
            'question' => $faq->question,
        ], $admin);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'FAQ berhasil diperbarui.']);

        return back();
    }

    public function destroy(Request $request, Faq $faq): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();

        AuditLog::record('faq.deleted', $faq, [
            'question' => $faq->question,
        ], $admin);

        $faq->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'FAQ berhasil dihapus.']);

        return back();
    }
}
