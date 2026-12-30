import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Member\RoutineEventController::index
* @see app/Http/Controllers/Member/RoutineEventController.php:23
* @route '/acara-rutin'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/acara-rutin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Member\RoutineEventController::index
* @see app/Http/Controllers/Member/RoutineEventController.php:23
* @route '/acara-rutin'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Member\RoutineEventController::index
* @see app/Http/Controllers/Member/RoutineEventController.php:23
* @route '/acara-rutin'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::index
* @see app/Http/Controllers/Member/RoutineEventController.php:23
* @route '/acara-rutin'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::index
* @see app/Http/Controllers/Member/RoutineEventController.php:23
* @route '/acara-rutin'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::index
* @see app/Http/Controllers/Member/RoutineEventController.php:23
* @route '/acara-rutin'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::index
* @see app/Http/Controllers/Member/RoutineEventController.php:23
* @route '/acara-rutin'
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
* @see \App\Http\Controllers\Member\RoutineEventController::show
* @see app/Http/Controllers/Member/RoutineEventController.php:80
* @route '/acara-rutin/{routineSession}'
*/
export const show = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/acara-rutin/{routineSession}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Member\RoutineEventController::show
* @see app/Http/Controllers/Member/RoutineEventController.php:80
* @route '/acara-rutin/{routineSession}'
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
* @see \App\Http\Controllers\Member\RoutineEventController::show
* @see app/Http/Controllers/Member/RoutineEventController.php:80
* @route '/acara-rutin/{routineSession}'
*/
show.get = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::show
* @see app/Http/Controllers/Member/RoutineEventController.php:80
* @route '/acara-rutin/{routineSession}'
*/
show.head = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::show
* @see app/Http/Controllers/Member/RoutineEventController.php:80
* @route '/acara-rutin/{routineSession}'
*/
const showForm = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::show
* @see app/Http/Controllers/Member/RoutineEventController.php:80
* @route '/acara-rutin/{routineSession}'
*/
showForm.get = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::show
* @see app/Http/Controllers/Member/RoutineEventController.php:80
* @route '/acara-rutin/{routineSession}'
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

/**
* @see \App\Http\Controllers\Member\RoutineEventController::streamRecording
* @see app/Http/Controllers/Member/RoutineEventController.php:155
* @route '/acara-rutin/{routineSession}/rekaman'
*/
export const streamRecording = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: streamRecording.url(args, options),
    method: 'get',
})

streamRecording.definition = {
    methods: ["get","head"],
    url: '/acara-rutin/{routineSession}/rekaman',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Member\RoutineEventController::streamRecording
* @see app/Http/Controllers/Member/RoutineEventController.php:155
* @route '/acara-rutin/{routineSession}/rekaman'
*/
streamRecording.url = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions) => {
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

    return streamRecording.definition.url
            .replace('{routineSession}', parsedArgs.routineSession.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Member\RoutineEventController::streamRecording
* @see app/Http/Controllers/Member/RoutineEventController.php:155
* @route '/acara-rutin/{routineSession}/rekaman'
*/
streamRecording.get = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: streamRecording.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::streamRecording
* @see app/Http/Controllers/Member/RoutineEventController.php:155
* @route '/acara-rutin/{routineSession}/rekaman'
*/
streamRecording.head = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: streamRecording.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::streamRecording
* @see app/Http/Controllers/Member/RoutineEventController.php:155
* @route '/acara-rutin/{routineSession}/rekaman'
*/
const streamRecordingForm = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamRecording.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::streamRecording
* @see app/Http/Controllers/Member/RoutineEventController.php:155
* @route '/acara-rutin/{routineSession}/rekaman'
*/
streamRecordingForm.get = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamRecording.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\RoutineEventController::streamRecording
* @see app/Http/Controllers/Member/RoutineEventController.php:155
* @route '/acara-rutin/{routineSession}/rekaman'
*/
streamRecordingForm.head = (args: { routineSession: string | { slug: string } } | [routineSession: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamRecording.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

streamRecording.form = streamRecordingForm

const RoutineEventController = { index, show, streamRecording }

export default RoutineEventController