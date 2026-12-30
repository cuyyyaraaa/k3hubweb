import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/edukasi-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::showSession
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
export const showSession = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showSession.url(args, options),
    method: 'get',
})

showSession.definition = {
    methods: ["get","head"],
    url: '/edukasi-k3/sesi/{routineSession}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::showSession
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
showSession.url = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { routineSession: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'slug' in args) {
        args = { routineSession: args.slug }
    }

    if (Array.isArray(args)) {
        args = {
            routineSession: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        routineSession: typeof args.routineSession === 'object'
        ? args.routineSession.slug
        : args.routineSession,
    }

    return showSession.definition.url
            .replace('{routineSession}', parsedArgs.routineSession.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::showSession
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
showSession.get = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showSession.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::showSession
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
showSession.head = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showSession.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::showSession
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
const showSessionForm = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: showSession.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::showSession
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
showSessionForm.get = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: showSession.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::showSession
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
showSessionForm.head = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: showSession.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

showSession.form = showSessionForm

const EdukasiK3Controller = { index, showSession }

export default EdukasiK3Controller