import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::store
* @see app/Http/Controllers/Admin/RoutineProgramController.php:24
* @route '/admin/acara-rutin/program'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/acara-rutin/program',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::store
* @see app/Http/Controllers/Admin/RoutineProgramController.php:24
* @route '/admin/acara-rutin/program'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::store
* @see app/Http/Controllers/Admin/RoutineProgramController.php:24
* @route '/admin/acara-rutin/program'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::store
* @see app/Http/Controllers/Admin/RoutineProgramController.php:24
* @route '/admin/acara-rutin/program'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::store
* @see app/Http/Controllers/Admin/RoutineProgramController.php:24
* @route '/admin/acara-rutin/program'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::update
* @see app/Http/Controllers/Admin/RoutineProgramController.php:56
* @route '/admin/acara-rutin/program/{routineProgram}'
*/
export const update = (args: { routineProgram: number | { id: number } } | [routineProgram: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/acara-rutin/program/{routineProgram}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::update
* @see app/Http/Controllers/Admin/RoutineProgramController.php:56
* @route '/admin/acara-rutin/program/{routineProgram}'
*/
update.url = (args: { routineProgram: number | { id: number } } | [routineProgram: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { routineProgram: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { routineProgram: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            routineProgram: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        routineProgram: typeof args.routineProgram === 'object'
        ? args.routineProgram.id
        : args.routineProgram,
    }

    return update.definition.url
            .replace('{routineProgram}', parsedArgs.routineProgram.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::update
* @see app/Http/Controllers/Admin/RoutineProgramController.php:56
* @route '/admin/acara-rutin/program/{routineProgram}'
*/
update.put = (args: { routineProgram: number | { id: number } } | [routineProgram: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::update
* @see app/Http/Controllers/Admin/RoutineProgramController.php:56
* @route '/admin/acara-rutin/program/{routineProgram}'
*/
const updateForm = (args: { routineProgram: number | { id: number } } | [routineProgram: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::update
* @see app/Http/Controllers/Admin/RoutineProgramController.php:56
* @route '/admin/acara-rutin/program/{routineProgram}'
*/
updateForm.put = (args: { routineProgram: number | { id: number } } | [routineProgram: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::destroy
* @see app/Http/Controllers/Admin/RoutineProgramController.php:87
* @route '/admin/acara-rutin/program/{routineProgram}'
*/
export const destroy = (args: { routineProgram: number | { id: number } } | [routineProgram: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/acara-rutin/program/{routineProgram}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::destroy
* @see app/Http/Controllers/Admin/RoutineProgramController.php:87
* @route '/admin/acara-rutin/program/{routineProgram}'
*/
destroy.url = (args: { routineProgram: number | { id: number } } | [routineProgram: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { routineProgram: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { routineProgram: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            routineProgram: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        routineProgram: typeof args.routineProgram === 'object'
        ? args.routineProgram.id
        : args.routineProgram,
    }

    return destroy.definition.url
            .replace('{routineProgram}', parsedArgs.routineProgram.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::destroy
* @see app/Http/Controllers/Admin/RoutineProgramController.php:87
* @route '/admin/acara-rutin/program/{routineProgram}'
*/
destroy.delete = (args: { routineProgram: number | { id: number } } | [routineProgram: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::destroy
* @see app/Http/Controllers/Admin/RoutineProgramController.php:87
* @route '/admin/acara-rutin/program/{routineProgram}'
*/
const destroyForm = (args: { routineProgram: number | { id: number } } | [routineProgram: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineProgramController::destroy
* @see app/Http/Controllers/Admin/RoutineProgramController.php:87
* @route '/admin/acara-rutin/program/{routineProgram}'
*/
destroyForm.delete = (args: { routineProgram: number | { id: number } } | [routineProgram: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const routinePrograms = {
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default routinePrograms