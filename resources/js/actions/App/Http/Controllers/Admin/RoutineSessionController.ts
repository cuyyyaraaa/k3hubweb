import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::index
* @see app/Http/Controllers/Admin/RoutineSessionController.php:37
* @route '/admin/acara-rutin'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/acara-rutin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::index
* @see app/Http/Controllers/Admin/RoutineSessionController.php:37
* @route '/admin/acara-rutin'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::index
* @see app/Http/Controllers/Admin/RoutineSessionController.php:37
* @route '/admin/acara-rutin'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::index
* @see app/Http/Controllers/Admin/RoutineSessionController.php:37
* @route '/admin/acara-rutin'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::index
* @see app/Http/Controllers/Admin/RoutineSessionController.php:37
* @route '/admin/acara-rutin'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::index
* @see app/Http/Controllers/Admin/RoutineSessionController.php:37
* @route '/admin/acara-rutin'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::index
* @see app/Http/Controllers/Admin/RoutineSessionController.php:37
* @route '/admin/acara-rutin'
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
* @see \App\Http\Controllers\Admin\RoutineSessionController::create
* @see app/Http/Controllers/Admin/RoutineSessionController.php:133
* @route '/admin/acara-rutin/tambah'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/acara-rutin/tambah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::create
* @see app/Http/Controllers/Admin/RoutineSessionController.php:133
* @route '/admin/acara-rutin/tambah'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::create
* @see app/Http/Controllers/Admin/RoutineSessionController.php:133
* @route '/admin/acara-rutin/tambah'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::create
* @see app/Http/Controllers/Admin/RoutineSessionController.php:133
* @route '/admin/acara-rutin/tambah'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::create
* @see app/Http/Controllers/Admin/RoutineSessionController.php:133
* @route '/admin/acara-rutin/tambah'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::create
* @see app/Http/Controllers/Admin/RoutineSessionController.php:133
* @route '/admin/acara-rutin/tambah'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::create
* @see app/Http/Controllers/Admin/RoutineSessionController.php:133
* @route '/admin/acara-rutin/tambah'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::store
* @see app/Http/Controllers/Admin/RoutineSessionController.php:141
* @route '/admin/acara-rutin'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/acara-rutin',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::store
* @see app/Http/Controllers/Admin/RoutineSessionController.php:141
* @route '/admin/acara-rutin'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::store
* @see app/Http/Controllers/Admin/RoutineSessionController.php:141
* @route '/admin/acara-rutin'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::store
* @see app/Http/Controllers/Admin/RoutineSessionController.php:141
* @route '/admin/acara-rutin'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::store
* @see app/Http/Controllers/Admin/RoutineSessionController.php:141
* @route '/admin/acara-rutin'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::edit
* @see app/Http/Controllers/Admin/RoutineSessionController.php:228
* @route '/admin/acara-rutin/{routineSession}/ubah'
*/
export const edit = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/acara-rutin/{routineSession}/ubah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::edit
* @see app/Http/Controllers/Admin/RoutineSessionController.php:228
* @route '/admin/acara-rutin/{routineSession}/ubah'
*/
edit.url = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { routineSession: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { routineSession: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            routineSession: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        routineSession: typeof args.routineSession === 'object'
        ? args.routineSession.id
        : args.routineSession,
    }

    return edit.definition.url
            .replace('{routineSession}', parsedArgs.routineSession.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::edit
* @see app/Http/Controllers/Admin/RoutineSessionController.php:228
* @route '/admin/acara-rutin/{routineSession}/ubah'
*/
edit.get = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::edit
* @see app/Http/Controllers/Admin/RoutineSessionController.php:228
* @route '/admin/acara-rutin/{routineSession}/ubah'
*/
edit.head = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::edit
* @see app/Http/Controllers/Admin/RoutineSessionController.php:228
* @route '/admin/acara-rutin/{routineSession}/ubah'
*/
const editForm = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::edit
* @see app/Http/Controllers/Admin/RoutineSessionController.php:228
* @route '/admin/acara-rutin/{routineSession}/ubah'
*/
editForm.get = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::edit
* @see app/Http/Controllers/Admin/RoutineSessionController.php:228
* @route '/admin/acara-rutin/{routineSession}/ubah'
*/
editForm.head = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::update
* @see app/Http/Controllers/Admin/RoutineSessionController.php:271
* @route '/admin/acara-rutin/{routineSession}'
*/
export const update = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/acara-rutin/{routineSession}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::update
* @see app/Http/Controllers/Admin/RoutineSessionController.php:271
* @route '/admin/acara-rutin/{routineSession}'
*/
update.url = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { routineSession: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { routineSession: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            routineSession: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        routineSession: typeof args.routineSession === 'object'
        ? args.routineSession.id
        : args.routineSession,
    }

    return update.definition.url
            .replace('{routineSession}', parsedArgs.routineSession.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::update
* @see app/Http/Controllers/Admin/RoutineSessionController.php:271
* @route '/admin/acara-rutin/{routineSession}'
*/
update.put = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::update
* @see app/Http/Controllers/Admin/RoutineSessionController.php:271
* @route '/admin/acara-rutin/{routineSession}'
*/
const updateForm = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::update
* @see app/Http/Controllers/Admin/RoutineSessionController.php:271
* @route '/admin/acara-rutin/{routineSession}'
*/
updateForm.put = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\RoutineSessionController::destroy
* @see app/Http/Controllers/Admin/RoutineSessionController.php:376
* @route '/admin/acara-rutin/{routineSession}'
*/
export const destroy = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/acara-rutin/{routineSession}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::destroy
* @see app/Http/Controllers/Admin/RoutineSessionController.php:376
* @route '/admin/acara-rutin/{routineSession}'
*/
destroy.url = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { routineSession: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { routineSession: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            routineSession: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        routineSession: typeof args.routineSession === 'object'
        ? args.routineSession.id
        : args.routineSession,
    }

    return destroy.definition.url
            .replace('{routineSession}', parsedArgs.routineSession.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::destroy
* @see app/Http/Controllers/Admin/RoutineSessionController.php:376
* @route '/admin/acara-rutin/{routineSession}'
*/
destroy.delete = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::destroy
* @see app/Http/Controllers/Admin/RoutineSessionController.php:376
* @route '/admin/acara-rutin/{routineSession}'
*/
const destroyForm = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineSessionController::destroy
* @see app/Http/Controllers/Admin/RoutineSessionController.php:376
* @route '/admin/acara-rutin/{routineSession}'
*/
destroyForm.delete = (args: { routineSession: number | { id: number } } | [routineSession: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const RoutineSessionController = { index, create, store, edit, update, destroy }

export default RoutineSessionController