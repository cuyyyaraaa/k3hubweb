import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\HelpGuideController::index
* @see app/Http/Controllers/Admin/HelpGuideController.php:20
* @route '/admin/bantuan'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/bantuan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::index
* @see app/Http/Controllers/Admin/HelpGuideController.php:20
* @route '/admin/bantuan'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::index
* @see app/Http/Controllers/Admin/HelpGuideController.php:20
* @route '/admin/bantuan'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::index
* @see app/Http/Controllers/Admin/HelpGuideController.php:20
* @route '/admin/bantuan'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::index
* @see app/Http/Controllers/Admin/HelpGuideController.php:20
* @route '/admin/bantuan'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::index
* @see app/Http/Controllers/Admin/HelpGuideController.php:20
* @route '/admin/bantuan'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::index
* @see app/Http/Controllers/Admin/HelpGuideController.php:20
* @route '/admin/bantuan'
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
* @see \App\Http\Controllers\Admin\HelpGuideController::store
* @see app/Http/Controllers/Admin/HelpGuideController.php:91
* @route '/admin/bantuan'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/bantuan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::store
* @see app/Http/Controllers/Admin/HelpGuideController.php:91
* @route '/admin/bantuan'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::store
* @see app/Http/Controllers/Admin/HelpGuideController.php:91
* @route '/admin/bantuan'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::store
* @see app/Http/Controllers/Admin/HelpGuideController.php:91
* @route '/admin/bantuan'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::store
* @see app/Http/Controllers/Admin/HelpGuideController.php:91
* @route '/admin/bantuan'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::update
* @see app/Http/Controllers/Admin/HelpGuideController.php:125
* @route '/admin/bantuan/{helpGuide}'
*/
export const update = (args: { helpGuide: number | { id: number } } | [helpGuide: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/bantuan/{helpGuide}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::update
* @see app/Http/Controllers/Admin/HelpGuideController.php:125
* @route '/admin/bantuan/{helpGuide}'
*/
update.url = (args: { helpGuide: number | { id: number } } | [helpGuide: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { helpGuide: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { helpGuide: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            helpGuide: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        helpGuide: typeof args.helpGuide === 'object'
        ? args.helpGuide.id
        : args.helpGuide,
    }

    return update.definition.url
            .replace('{helpGuide}', parsedArgs.helpGuide.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::update
* @see app/Http/Controllers/Admin/HelpGuideController.php:125
* @route '/admin/bantuan/{helpGuide}'
*/
update.put = (args: { helpGuide: number | { id: number } } | [helpGuide: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::update
* @see app/Http/Controllers/Admin/HelpGuideController.php:125
* @route '/admin/bantuan/{helpGuide}'
*/
const updateForm = (args: { helpGuide: number | { id: number } } | [helpGuide: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::update
* @see app/Http/Controllers/Admin/HelpGuideController.php:125
* @route '/admin/bantuan/{helpGuide}'
*/
updateForm.put = (args: { helpGuide: number | { id: number } } | [helpGuide: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\HelpGuideController::destroy
* @see app/Http/Controllers/Admin/HelpGuideController.php:155
* @route '/admin/bantuan/{helpGuide}'
*/
export const destroy = (args: { helpGuide: number | { id: number } } | [helpGuide: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/bantuan/{helpGuide}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::destroy
* @see app/Http/Controllers/Admin/HelpGuideController.php:155
* @route '/admin/bantuan/{helpGuide}'
*/
destroy.url = (args: { helpGuide: number | { id: number } } | [helpGuide: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { helpGuide: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { helpGuide: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            helpGuide: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        helpGuide: typeof args.helpGuide === 'object'
        ? args.helpGuide.id
        : args.helpGuide,
    }

    return destroy.definition.url
            .replace('{helpGuide}', parsedArgs.helpGuide.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::destroy
* @see app/Http/Controllers/Admin/HelpGuideController.php:155
* @route '/admin/bantuan/{helpGuide}'
*/
destroy.delete = (args: { helpGuide: number | { id: number } } | [helpGuide: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::destroy
* @see app/Http/Controllers/Admin/HelpGuideController.php:155
* @route '/admin/bantuan/{helpGuide}'
*/
const destroyForm = (args: { helpGuide: number | { id: number } } | [helpGuide: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\HelpGuideController::destroy
* @see app/Http/Controllers/Admin/HelpGuideController.php:155
* @route '/admin/bantuan/{helpGuide}'
*/
destroyForm.delete = (args: { helpGuide: number | { id: number } } | [helpGuide: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const helpGuides = {
    index: Object.assign(index, index),
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default helpGuides