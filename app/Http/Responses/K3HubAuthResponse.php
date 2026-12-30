<?php

namespace App\Http\Responses;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Laravel\Fortify\Contracts\LoginResponse;
use Laravel\Fortify\Contracts\RegisterResponse;
use Symfony\Component\HttpFoundation\Response;

class K3HubAuthResponse implements LoginResponse, RegisterResponse
{
    public function toResponse($request): Response
    {
        /** @var Request $request */
        $user = $request->user();

        if ($request->wantsJson()) {
            return new JsonResponse(['two_factor' => false], 200);
        }

        if ($user instanceof User && ! $user->isApproved()) {
            return redirect()->route('account.status');
        }

        return redirect()->intended(route('dashboard'));
    }
}
