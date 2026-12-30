<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserCanAccessEditorial
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (! $user instanceof User || ! $user->isApproved() || ! $user->canAccessEditorialPanel()) {
            abort(403, 'Akses khusus tim redaksi artikel dan agenda.');
        }

        return $next($request);
    }
}
