<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(): Response
    {
        $serializeCategory = static fn (Category $cat): array => [
            'id' => $cat->id,
            'parent_id' => $cat->parent_id,
            'name' => $cat->name,
            'slug' => $cat->slug,
            'description' => $cat->description,
            'sort_order' => $cat->sort_order,
            'documents_count' => (int) ($cat->regulations_count ?? 0)
                + (int) ($cat->sni_standards_count ?? 0)
                + (int) ($cat->skkni_standards_count ?? 0)
                + (int) ($cat->education_materials_count ?? 0),
            'articles_count' => $cat->articles_count,
            'children_count' => $cat->children_count ?? 0,
        ];

        $relations = ['regulations', 'sniStandards', 'skkniStandards', 'educationMaterials', 'articles', 'children'];

        $categoryTree = Category::query()
            ->parentsOnly()
            ->withCount($relations)
            ->with([
                'children' => static function (HasMany $query) use ($relations): void {
                    $query->withCount($relations)
                        ->orderBy('sort_order')
                        ->orderBy('id');
                },
            ])
            ->orderBy('id')
            ->get()
            ->map(static fn (Category $parent): array => [
                ...$serializeCategory($parent),
                'children' => $parent->children->map($serializeCategory)->values()->all(),
            ])
            ->values();

        $parents = Category::query()->parentsOnly()->orderBy('id')->get(['id', 'name']);

        return Inertia::render('admin/categories/index', [
            'categoryTree' => $categoryTree,
            'parentCategories' => $parents,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        /** @var array{parent_id?: int|string|null, name: string, description?: string|null, sort_order?: int|null} $validated */
        $validated = $request->validate([
            'parent_id' => ['nullable', 'integer', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:1000'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:999'],
        ]);

        $baseSlug = Str::slug($validated['name']);
        $slug = $baseSlug;
        $counter = 1;
        while (Category::query()->where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.$counter++;
        }

        $category = Category::query()->create([
            'parent_id' => ($validated['parent_id'] ?? null) ?: null,
            'name' => $validated['name'],
            'slug' => $slug,
            'description' => $validated['description'] ?? null,
            'sort_order' => $validated['sort_order'] ?? 0,
        ]);

        /** @var User $admin */
        $admin = $request->user();
        AuditLog::record('category.created', $category, ['name' => $category->name], $admin);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Kategori berhasil ditambahkan.']);

        return back();
    }

    public function update(Request $request, Category $category): RedirectResponse
    {
        /** @var array{parent_id?: int|string|null, name: string, description?: string|null, sort_order?: int|null} $validated */
        $validated = $request->validate([
            'parent_id' => ['nullable', 'integer', 'exists:categories,id', Rule::notIn([$category->id])],
            'name' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:1000'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:999'],
        ]);

        $category->update([
            'parent_id' => ($validated['parent_id'] ?? null) ?: null,
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'sort_order' => $validated['sort_order'] ?? 0,
        ]);

        /** @var User $admin */
        $admin = $request->user();
        AuditLog::record('category.updated', $category, ['name' => $category->name], $admin);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Kategori berhasil diperbarui.']);

        return back();
    }

    public function destroy(Request $request, Category $category): RedirectResponse
    {
        if ($category->children()->exists() || $category->hasRelatedDocuments() || $category->articles()->exists()) {
            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Kategori tidak dapat dihapus karena masih memiliki sub-kategori, dokumen, atau artikel terkait.',
            ]);

            return back();
        }

        $name = $category->name;
        /** @var User $admin */
        $admin = $request->user();
        AuditLog::record('category.deleted', $category, ['name' => $name], $admin);

        $category->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => "Kategori '{$name}' telah dihapus."]);

        return back();
    }
}
