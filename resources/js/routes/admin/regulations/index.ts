import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\RegulationController::index
* @see app/Http/Controllers/Admin/RegulationController.php:33
* @route '/admin/regulasi-k3'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/regulasi-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RegulationController::index
* @see app/Http/Controllers/Admin/RegulationController.php:33
* @route '/admin/regulasi-k3'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RegulationController::index
* @see app/Http/Controllers/Admin/RegulationController.php:33
* @route '/admin/regulasi-k3'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::index
* @see app/Http/Controllers/Admin/RegulationController.php:33
* @route '/admin/regulasi-k3'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::index
* @see app/Http/Controllers/Admin/RegulationController.php:33
* @route '/admin/regulasi-k3'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::index
* @see app/Http/Controllers/Admin/RegulationController.php:33
* @route '/admin/regulasi-k3'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::index
* @see app/Http/Controllers/Admin/RegulationController.php:33
* @route '/admin/regulasi-k3'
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
* @see \App\Http\Controllers\Admin\RegulationController::create
* @see app/Http/Controllers/Admin/RegulationController.php:38
* @route '/admin/regulasi-k3/tambah'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/regulasi-k3/tambah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RegulationController::create
* @see app/Http/Controllers/Admin/RegulationController.php:38
* @route '/admin/regulasi-k3/tambah'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RegulationController::create
* @see app/Http/Controllers/Admin/RegulationController.php:38
* @route '/admin/regulasi-k3/tambah'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::create
* @see app/Http/Controllers/Admin/RegulationController.php:38
* @route '/admin/regulasi-k3/tambah'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::create
* @see app/Http/Controllers/Admin/RegulationController.php:38
* @route '/admin/regulasi-k3/tambah'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::create
* @see app/Http/Controllers/Admin/RegulationController.php:38
* @route '/admin/regulasi-k3/tambah'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::create
* @see app/Http/Controllers/Admin/RegulationController.php:38
* @route '/admin/regulasi-k3/tambah'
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
* @see \App\Http\Controllers\Admin\RegulationController::store
* @see app/Http/Controllers/Admin/RegulationController.php:43
* @route '/admin/regulasi-k3'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/regulasi-k3',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RegulationController::store
* @see app/Http/Controllers/Admin/RegulationController.php:43
* @route '/admin/regulasi-k3'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RegulationController::store
* @see app/Http/Controllers/Admin/RegulationController.php:43
* @route '/admin/regulasi-k3'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::store
* @see app/Http/Controllers/Admin/RegulationController.php:43
* @route '/admin/regulasi-k3'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::store
* @see app/Http/Controllers/Admin/RegulationController.php:43
* @route '/admin/regulasi-k3'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\RegulationController::edit
* @see app/Http/Controllers/Admin/RegulationController.php:48
* @route '/admin/regulasi-k3/{regulation}/ubah'
*/
export const edit = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/regulasi-k3/{regulation}/ubah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RegulationController::edit
* @see app/Http/Controllers/Admin/RegulationController.php:48
* @route '/admin/regulasi-k3/{regulation}/ubah'
*/
edit.url = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { regulation: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { regulation: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            regulation: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        regulation: typeof args.regulation === 'object'
        ? args.regulation.id
        : args.regulation,
    }

    return edit.definition.url
            .replace('{regulation}', parsedArgs.regulation.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RegulationController::edit
* @see app/Http/Controllers/Admin/RegulationController.php:48
* @route '/admin/regulasi-k3/{regulation}/ubah'
*/
edit.get = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::edit
* @see app/Http/Controllers/Admin/RegulationController.php:48
* @route '/admin/regulasi-k3/{regulation}/ubah'
*/
edit.head = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::edit
* @see app/Http/Controllers/Admin/RegulationController.php:48
* @route '/admin/regulasi-k3/{regulation}/ubah'
*/
const editForm = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::edit
* @see app/Http/Controllers/Admin/RegulationController.php:48
* @route '/admin/regulasi-k3/{regulation}/ubah'
*/
editForm.get = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::edit
* @see app/Http/Controllers/Admin/RegulationController.php:48
* @route '/admin/regulasi-k3/{regulation}/ubah'
*/
editForm.head = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Admin\RegulationController::update
* @see app/Http/Controllers/Admin/RegulationController.php:53
* @route '/admin/regulasi-k3/{regulation}'
*/
export const update = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/regulasi-k3/{regulation}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\RegulationController::update
* @see app/Http/Controllers/Admin/RegulationController.php:53
* @route '/admin/regulasi-k3/{regulation}'
*/
update.url = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { regulation: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { regulation: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            regulation: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        regulation: typeof args.regulation === 'object'
        ? args.regulation.id
        : args.regulation,
    }

    return update.definition.url
            .replace('{regulation}', parsedArgs.regulation.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RegulationController::update
* @see app/Http/Controllers/Admin/RegulationController.php:53
* @route '/admin/regulasi-k3/{regulation}'
*/
update.put = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::update
* @see app/Http/Controllers/Admin/RegulationController.php:53
* @route '/admin/regulasi-k3/{regulation}'
*/
const updateForm = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::update
* @see app/Http/Controllers/Admin/RegulationController.php:53
* @route '/admin/regulasi-k3/{regulation}'
*/
updateForm.put = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\RegulationController::destroy
* @see app/Http/Controllers/Admin/RegulationController.php:58
* @route '/admin/regulasi-k3/{regulation}'
*/
export const destroy = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/regulasi-k3/{regulation}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\RegulationController::destroy
* @see app/Http/Controllers/Admin/RegulationController.php:58
* @route '/admin/regulasi-k3/{regulation}'
*/
destroy.url = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { regulation: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { regulation: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            regulation: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        regulation: typeof args.regulation === 'object'
        ? args.regulation.id
        : args.regulation,
    }

    return destroy.definition.url
            .replace('{regulation}', parsedArgs.regulation.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RegulationController::destroy
* @see app/Http/Controllers/Admin/RegulationController.php:58
* @route '/admin/regulasi-k3/{regulation}'
*/
destroy.delete = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::destroy
* @see app/Http/Controllers/Admin/RegulationController.php:58
* @route '/admin/regulasi-k3/{regulation}'
*/
const destroyForm = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RegulationController::destroy
* @see app/Http/Controllers/Admin/RegulationController.php:58
* @route '/admin/regulasi-k3/{regulation}'
*/
destroyForm.delete = (args: { regulation: string | number | { id: string | number } } | [regulation: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const regulations = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default regulations