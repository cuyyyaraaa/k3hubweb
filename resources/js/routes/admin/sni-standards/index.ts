import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\SniStandardController::index
* @see app/Http/Controllers/Admin/SniStandardController.php:33
* @route '/admin/sni-k3'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/sni-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SniStandardController::index
* @see app/Http/Controllers/Admin/SniStandardController.php:33
* @route '/admin/sni-k3'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SniStandardController::index
* @see app/Http/Controllers/Admin/SniStandardController.php:33
* @route '/admin/sni-k3'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::index
* @see app/Http/Controllers/Admin/SniStandardController.php:33
* @route '/admin/sni-k3'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::index
* @see app/Http/Controllers/Admin/SniStandardController.php:33
* @route '/admin/sni-k3'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::index
* @see app/Http/Controllers/Admin/SniStandardController.php:33
* @route '/admin/sni-k3'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::index
* @see app/Http/Controllers/Admin/SniStandardController.php:33
* @route '/admin/sni-k3'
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
* @see \App\Http\Controllers\Admin\SniStandardController::create
* @see app/Http/Controllers/Admin/SniStandardController.php:38
* @route '/admin/sni-k3/tambah'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/sni-k3/tambah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SniStandardController::create
* @see app/Http/Controllers/Admin/SniStandardController.php:38
* @route '/admin/sni-k3/tambah'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SniStandardController::create
* @see app/Http/Controllers/Admin/SniStandardController.php:38
* @route '/admin/sni-k3/tambah'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::create
* @see app/Http/Controllers/Admin/SniStandardController.php:38
* @route '/admin/sni-k3/tambah'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::create
* @see app/Http/Controllers/Admin/SniStandardController.php:38
* @route '/admin/sni-k3/tambah'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::create
* @see app/Http/Controllers/Admin/SniStandardController.php:38
* @route '/admin/sni-k3/tambah'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::create
* @see app/Http/Controllers/Admin/SniStandardController.php:38
* @route '/admin/sni-k3/tambah'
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
* @see \App\Http\Controllers\Admin\SniStandardController::store
* @see app/Http/Controllers/Admin/SniStandardController.php:43
* @route '/admin/sni-k3'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/sni-k3',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SniStandardController::store
* @see app/Http/Controllers/Admin/SniStandardController.php:43
* @route '/admin/sni-k3'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SniStandardController::store
* @see app/Http/Controllers/Admin/SniStandardController.php:43
* @route '/admin/sni-k3'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::store
* @see app/Http/Controllers/Admin/SniStandardController.php:43
* @route '/admin/sni-k3'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::store
* @see app/Http/Controllers/Admin/SniStandardController.php:43
* @route '/admin/sni-k3'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\SniStandardController::edit
* @see app/Http/Controllers/Admin/SniStandardController.php:48
* @route '/admin/sni-k3/{sniStandard}/ubah'
*/
export const edit = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/sni-k3/{sniStandard}/ubah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SniStandardController::edit
* @see app/Http/Controllers/Admin/SniStandardController.php:48
* @route '/admin/sni-k3/{sniStandard}/ubah'
*/
edit.url = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sniStandard: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { sniStandard: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            sniStandard: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        sniStandard: typeof args.sniStandard === 'object'
        ? args.sniStandard.id
        : args.sniStandard,
    }

    return edit.definition.url
            .replace('{sniStandard}', parsedArgs.sniStandard.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SniStandardController::edit
* @see app/Http/Controllers/Admin/SniStandardController.php:48
* @route '/admin/sni-k3/{sniStandard}/ubah'
*/
edit.get = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::edit
* @see app/Http/Controllers/Admin/SniStandardController.php:48
* @route '/admin/sni-k3/{sniStandard}/ubah'
*/
edit.head = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::edit
* @see app/Http/Controllers/Admin/SniStandardController.php:48
* @route '/admin/sni-k3/{sniStandard}/ubah'
*/
const editForm = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::edit
* @see app/Http/Controllers/Admin/SniStandardController.php:48
* @route '/admin/sni-k3/{sniStandard}/ubah'
*/
editForm.get = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::edit
* @see app/Http/Controllers/Admin/SniStandardController.php:48
* @route '/admin/sni-k3/{sniStandard}/ubah'
*/
editForm.head = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Admin\SniStandardController::update
* @see app/Http/Controllers/Admin/SniStandardController.php:53
* @route '/admin/sni-k3/{sniStandard}'
*/
export const update = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/sni-k3/{sniStandard}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\SniStandardController::update
* @see app/Http/Controllers/Admin/SniStandardController.php:53
* @route '/admin/sni-k3/{sniStandard}'
*/
update.url = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sniStandard: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { sniStandard: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            sniStandard: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        sniStandard: typeof args.sniStandard === 'object'
        ? args.sniStandard.id
        : args.sniStandard,
    }

    return update.definition.url
            .replace('{sniStandard}', parsedArgs.sniStandard.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SniStandardController::update
* @see app/Http/Controllers/Admin/SniStandardController.php:53
* @route '/admin/sni-k3/{sniStandard}'
*/
update.put = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::update
* @see app/Http/Controllers/Admin/SniStandardController.php:53
* @route '/admin/sni-k3/{sniStandard}'
*/
const updateForm = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::update
* @see app/Http/Controllers/Admin/SniStandardController.php:53
* @route '/admin/sni-k3/{sniStandard}'
*/
updateForm.put = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\SniStandardController::destroy
* @see app/Http/Controllers/Admin/SniStandardController.php:58
* @route '/admin/sni-k3/{sniStandard}'
*/
export const destroy = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/sni-k3/{sniStandard}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SniStandardController::destroy
* @see app/Http/Controllers/Admin/SniStandardController.php:58
* @route '/admin/sni-k3/{sniStandard}'
*/
destroy.url = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sniStandard: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { sniStandard: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            sniStandard: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        sniStandard: typeof args.sniStandard === 'object'
        ? args.sniStandard.id
        : args.sniStandard,
    }

    return destroy.definition.url
            .replace('{sniStandard}', parsedArgs.sniStandard.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SniStandardController::destroy
* @see app/Http/Controllers/Admin/SniStandardController.php:58
* @route '/admin/sni-k3/{sniStandard}'
*/
destroy.delete = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::destroy
* @see app/Http/Controllers/Admin/SniStandardController.php:58
* @route '/admin/sni-k3/{sniStandard}'
*/
const destroyForm = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SniStandardController::destroy
* @see app/Http/Controllers/Admin/SniStandardController.php:58
* @route '/admin/sni-k3/{sniStandard}'
*/
destroyForm.delete = (args: { sniStandard: string | number | { id: string | number } } | [sniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const sniStandards = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default sniStandards