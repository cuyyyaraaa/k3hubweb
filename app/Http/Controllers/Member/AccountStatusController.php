<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AccountStatusController extends Controller
{
    public function show(Request $request): Response|RedirectResponse
    {
        $user = $request->user();

        if (! $user instanceof User) {
            return redirect()->route('login');
        }

        if ($user->isApproved()) {
            return redirect()->route('dashboard');
        }

        return Inertia::render('auth/status-akun', [
            'account' => [
                'name' => $user->name,
                'email' => $user->email,
                'identity_number' => $user->identity_number,
                'unit_kerja' => $user->unit_kerja,
                'status' => $user->status->value,
                'status_label' => $user->status->label(),
                'status_reason' => $user->status_reason,
                'registered_at' => $user->created_at?->translatedFormat('d F Y, H:i'),
            ],
        ]);
    }
}
