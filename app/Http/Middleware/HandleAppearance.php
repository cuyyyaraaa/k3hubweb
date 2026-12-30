<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class HandleAppearance
{
    /** @var list<string> */
    private const ALLOWED_APPEARANCES = ['light', 'dark', 'system'];

    /**
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $rawAppearance = $request->cookie('appearance');
        $appearance = is_string($rawAppearance) && in_array($rawAppearance, self::ALLOWED_APPEARANCES, true)
            ? $rawAppearance
            : 'light';

        View::share('appearance', $appearance);

        return $next($request);
    }
}
