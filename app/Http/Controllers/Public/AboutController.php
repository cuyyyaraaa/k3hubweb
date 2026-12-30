<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function show(): Response
    {
        $bidangList = Category::query()
            ->parentsOnly()
            ->with('children:id,parent_id,name,slug')
            ->get()
            ->map(static fn (Category $cat): array => [
                'id' => $cat->id,
                'name' => $cat->name,
                'slug' => $cat->slug,
                'description' => $cat->description,
                'children' => $cat->children->pluck('name')->all(),
            ]);

        return Inertia::render('tentang', [
            'bidangList' => $bidangList,
        ]);
    }
}
