<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\BaseK3Document;
use App\Models\User;
use App\Models\UserFavorite;
use App\Support\K3DocumentCatalog;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FavoriteController extends Controller
{
    public function toggle(Request $request, string $type, string $slug): RedirectResponse
    {
        $modelClass = K3DocumentCatalog::resolveModelClass($type);
        if ($modelClass === null) {
            abort(404);
        }

        /** @var BaseK3Document $document */
        $document = $modelClass::query()->where('slug', $slug)->firstOrFail();

        /** @var User $user */
        $user = $request->user();

        $existing = UserFavorite::query()
            ->where('user_id', $user->id)
            ->where('favoritable_type', $document->getMorphClass())
            ->where('favoritable_id', $document->id)
            ->first();

        if ($existing instanceof UserFavorite) {
            $existing->delete();
            Inertia::flash('toast', ['type' => 'info', 'message' => 'Dokumen dihapus dari daftar favorit Anda.']);
        } else {
            UserFavorite::query()->create([
                'user_id' => $user->id,
                'favoritable_type' => $document->getMorphClass(),
                'favoritable_id' => $document->id,
                'created_at' => now(),
            ]);
            Inertia::flash('toast', ['type' => 'success', 'message' => 'Dokumen disimpan ke daftar favorit Anda.']);
        }

        return back();
    }
}
