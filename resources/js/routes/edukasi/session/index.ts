import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::show
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
export const show = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/edukasi-k3/sesi/{routineSession}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::show
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
show.url = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{routineSession}', parsedArgs.routineSession.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::show
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
show.get = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::show
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
show.head = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::show
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
const showForm = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::show
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
showForm.get = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::show
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:84
* @route '/edukasi-k3/sesi/{routineSession}'
*/
showForm.head = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

const session = {
    show: Object.assign(show, show),
}

export default session