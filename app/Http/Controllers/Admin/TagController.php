<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class TagController extends Controller
{
    public function index(): Response
    {
        $tags = Tag::query()
            ->withCount(['regulations', 'sniStandards', 'skkniStandards', 'educationMaterials', 'articles'])
            ->orderBy('name')
            ->get()
            ->map(static fn (Tag $tag): array => [
                'id' => $tag->id,
                'name' => $tag->name,
                'slug' => $tag->slug,
                'documents_count' => (int) ($tag->regulations_count ?? 0)
                    + (int) ($tag->sni_standards_count ?? 0)
                    + (int) ($tag->skkni_standards_count ?? 0)
                    + (int) ($tag->education_materials_count ?? 0),
                'articles_count' => $tag->articles_count,
            ]);

        return Inertia::render('admin/tags/index', [
            'tags' => $tags,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        /** @var array{name: string} $validated */
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:80', Rule::unique(Tag::class, 'name')],
        ]);

        $slug = Str::slug($validated['name']);
        $counter = 1;
        $base = $slug;
        while (Tag::query()->where('slug', $slug)->exists()) {
            $slug = $base.'-'.$counter++;
        }

        $tag = Tag::query()->create([
            'name' => $validated['name'],
            'slug' => $slug,
        ]);

        /** @var User $admin */
        $admin = $request->user();
        AuditLog::record('tag.created', $tag, ['name' => $tag->name], $admin);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Topik / Tag berhasil ditambahkan.']);

        return back();
    }

    public function update(Request $request, Tag $tag): RedirectResponse
    {
        /** @var array{name: string} $validated */
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:80', Rule::unique(Tag::class, 'name')->ignore($tag->id)],
        ]);

        $tag->update([
            'name' => $validated['name'],
        ]);

        /** @var User $admin */
        $admin = $request->user();
        AuditLog::record('tag.updated', $tag, ['name' => $tag->name], $admin);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Topik / Tag berhasil diperbarui.']);

        return back();
    }

    public function destroy(Request $request, Tag $tag): RedirectResponse
    {
        $name = $tag->name;
        /** @var User $admin */
        $admin = $request->user();
        AuditLog::record('tag.deleted', $tag, ['name' => $name], $admin);

        $tag->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => "Topik '{$name}' dihapus."]);

        return back();
    }
}
