import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::index
* @see app/Http/Controllers/Admin/SkkniStandardController.php:33
* @route '/admin/skkni-k3'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/skkni-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::index
* @see app/Http/Controllers/Admin/SkkniStandardController.php:33
* @route '/admin/skkni-k3'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::index
* @see app/Http/Controllers/Admin/SkkniStandardController.php:33
* @route '/admin/skkni-k3'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::index
* @see app/Http/Controllers/Admin/SkkniStandardController.php:33
* @route '/admin/skkni-k3'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::index
* @see app/Http/Controllers/Admin/SkkniStandardController.php:33
* @route '/admin/skkni-k3'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::index
* @see app/Http/Controllers/Admin/SkkniStandardController.php:33
* @route '/admin/skkni-k3'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::index
* @see app/Http/Controllers/Admin/SkkniStandardController.php:33
* @route '/admin/skkni-k3'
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
* @see \App\Http\Controllers\Admin\SkkniStandardController::create
* @see app/Http/Controllers/Admin/SkkniStandardController.php:38
* @route '/admin/skkni-k3/tambah'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/skkni-k3/tambah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::create
* @see app/Http/Controllers/Admin/SkkniStandardController.php:38
* @route '/admin/skkni-k3/tambah'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::create
* @see app/Http/Controllers/Admin/SkkniStandardController.php:38
* @route '/admin/skkni-k3/tambah'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::create
* @see app/Http/Controllers/Admin/SkkniStandardController.php:38
* @route '/admin/skkni-k3/tambah'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::create
* @see app/Http/Controllers/Admin/SkkniStandardController.php:38
* @route '/admin/skkni-k3/tambah'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::create
* @see app/Http/Controllers/Admin/SkkniStandardController.php:38
* @route '/admin/skkni-k3/tambah'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::create
* @see app/Http/Controllers/Admin/SkkniStandardController.php:38
* @route '/admin/skkni-k3/tambah'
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
* @see \App\Http\Controllers\Admin\SkkniStandardController::store
* @see app/Http/Controllers/Admin/SkkniStandardController.php:43
* @route '/admin/skkni-k3'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/skkni-k3',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::store
* @see app/Http/Controllers/Admin/SkkniStandardController.php:43
* @route '/admin/skkni-k3'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::store
* @see app/Http/Controllers/Admin/SkkniStandardController.php:43
* @route '/admin/skkni-k3'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::store
* @see app/Http/Controllers/Admin/SkkniStandardController.php:43
* @route '/admin/skkni-k3'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::store
* @see app/Http/Controllers/Admin/SkkniStandardController.php:43
* @route '/admin/skkni-k3'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::edit
* @see app/Http/Controllers/Admin/SkkniStandardController.php:48
* @route '/admin/skkni-k3/{skkniStandard}/ubah'
*/
export const edit = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/skkni-k3/{skkniStandard}/ubah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::edit
* @see app/Http/Controllers/Admin/SkkniStandardController.php:48
* @route '/admin/skkni-k3/{skkniStandard}/ubah'
*/
edit.url = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { skkniStandard: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { skkniStandard: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            skkniStandard: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        skkniStandard: typeof args.skkniStandard === 'object'
        ? args.skkniStandard.id
        : args.skkniStandard,
    }

    return edit.definition.url
            .replace('{skkniStandard}', parsedArgs.skkniStandard.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::edit
* @see app/Http/Controllers/Admin/SkkniStandardController.php:48
* @route '/admin/skkni-k3/{skkniStandard}/ubah'
*/
edit.get = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::edit
* @see app/Http/Controllers/Admin/SkkniStandardController.php:48
* @route '/admin/skkni-k3/{skkniStandard}/ubah'
*/
edit.head = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::edit
* @see app/Http/Controllers/Admin/SkkniStandardController.php:48
* @route '/admin/skkni-k3/{skkniStandard}/ubah'
*/
const editForm = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::edit
* @see app/Http/Controllers/Admin/SkkniStandardController.php:48
* @route '/admin/skkni-k3/{skkniStandard}/ubah'
*/
editForm.get = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::edit
* @see app/Http/Controllers/Admin/SkkniStandardController.php:48
* @route '/admin/skkni-k3/{skkniStandard}/ubah'
*/
editForm.head = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Admin\SkkniStandardController::update
* @see app/Http/Controllers/Admin/SkkniStandardController.php:53
* @route '/admin/skkni-k3/{skkniStandard}'
*/
export const update = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/skkni-k3/{skkniStandard}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::update
* @see app/Http/Controllers/Admin/SkkniStandardController.php:53
* @route '/admin/skkni-k3/{skkniStandard}'
*/
update.url = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { skkniStandard: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { skkniStandard: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            skkniStandard: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        skkniStandard: typeof args.skkniStandard === 'object'
        ? args.skkniStandard.id
        : args.skkniStandard,
    }

    return update.definition.url
            .replace('{skkniStandard}', parsedArgs.skkniStandard.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::update
* @see app/Http/Controllers/Admin/SkkniStandardController.php:53
* @route '/admin/skkni-k3/{skkniStandard}'
*/
update.put = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::update
* @see app/Http/Controllers/Admin/SkkniStandardController.php:53
* @route '/admin/skkni-k3/{skkniStandard}'
*/
const updateForm = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::update
* @see app/Http/Controllers/Admin/SkkniStandardController.php:53
* @route '/admin/skkni-k3/{skkniStandard}'
*/
updateForm.put = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\SkkniStandardController::destroy
* @see app/Http/Controllers/Admin/SkkniStandardController.php:58
* @route '/admin/skkni-k3/{skkniStandard}'
*/
export const destroy = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/skkni-k3/{skkniStandard}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::destroy
* @see app/Http/Controllers/Admin/SkkniStandardController.php:58
* @route '/admin/skkni-k3/{skkniStandard}'
*/
destroy.url = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { skkniStandard: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { skkniStandard: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            skkniStandard: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        skkniStandard: typeof args.skkniStandard === 'object'
        ? args.skkniStandard.id
        : args.skkniStandard,
    }

    return destroy.definition.url
            .replace('{skkniStandard}', parsedArgs.skkniStandard.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::destroy
* @see app/Http/Controllers/Admin/SkkniStandardController.php:58
* @route '/admin/skkni-k3/{skkniStandard}'
*/
destroy.delete = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::destroy
* @see app/Http/Controllers/Admin/SkkniStandardController.php:58
* @route '/admin/skkni-k3/{skkniStandard}'
*/
const destroyForm = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\SkkniStandardController::destroy
* @see app/Http/Controllers/Admin/SkkniStandardController.php:58
* @route '/admin/skkni-k3/{skkniStandard}'
*/
destroyForm.delete = (args: { skkniStandard: string | number | { id: string | number } } | [skkniStandard: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const skkniStandards = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default skkniStandards