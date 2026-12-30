import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ContactMessageController::index
* @see app/Http/Controllers/Admin/ContactMessageController.php:19
* @route '/admin/pesan-kontak'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/pesan-kontak',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::index
* @see app/Http/Controllers/Admin/ContactMessageController.php:19
* @route '/admin/pesan-kontak'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::index
* @see app/Http/Controllers/Admin/ContactMessageController.php:19
* @route '/admin/pesan-kontak'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::index
* @see app/Http/Controllers/Admin/ContactMessageController.php:19
* @route '/admin/pesan-kontak'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::index
* @see app/Http/Controllers/Admin/ContactMessageController.php:19
* @route '/admin/pesan-kontak'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::index
* @see app/Http/Controllers/Admin/ContactMessageController.php:19
* @route '/admin/pesan-kontak'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::index
* @see app/Http/Controllers/Admin/ContactMessageController.php:19
* @route '/admin/pesan-kontak'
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
* @see \App\Http\Controllers\Admin\ContactMessageController::update
* @see app/Http/Controllers/Admin/ContactMessageController.php:103
* @route '/admin/pesan-kontak/{contactMessage}'
*/
export const update = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/pesan-kontak/{contactMessage}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::update
* @see app/Http/Controllers/Admin/ContactMessageController.php:103
* @route '/admin/pesan-kontak/{contactMessage}'
*/
update.url = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contactMessage: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { contactMessage: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            contactMessage: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        contactMessage: typeof args.contactMessage === 'object'
        ? args.contactMessage.id
        : args.contactMessage,
    }

    return update.definition.url
            .replace('{contactMessage}', parsedArgs.contactMessage.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::update
* @see app/Http/Controllers/Admin/ContactMessageController.php:103
* @route '/admin/pesan-kontak/{contactMessage}'
*/
update.put = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::update
* @see app/Http/Controllers/Admin/ContactMessageController.php:103
* @route '/admin/pesan-kontak/{contactMessage}'
*/
const updateForm = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::update
* @see app/Http/Controllers/Admin/ContactMessageController.php:103
* @route '/admin/pesan-kontak/{contactMessage}'
*/
updateForm.put = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Admin\ContactMessageController::destroy
* @see app/Http/Controllers/Admin/ContactMessageController.php:131
* @route '/admin/pesan-kontak/{contactMessage}'
*/
export const destroy = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/pesan-kontak/{contactMessage}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::destroy
* @see app/Http/Controllers/Admin/ContactMessageController.php:131
* @route '/admin/pesan-kontak/{contactMessage}'
*/
destroy.url = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contactMessage: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { contactMessage: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            contactMessage: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        contactMessage: typeof args.contactMessage === 'object'
        ? args.contactMessage.id
        : args.contactMessage,
    }

    return destroy.definition.url
            .replace('{contactMessage}', parsedArgs.contactMessage.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::destroy
* @see app/Http/Controllers/Admin/ContactMessageController.php:131
* @route '/admin/pesan-kontak/{contactMessage}'
*/
destroy.delete = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::destroy
* @see app/Http/Controllers/Admin/ContactMessageController.php:131
* @route '/admin/pesan-kontak/{contactMessage}'
*/
const destroyForm = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ContactMessageController::destroy
* @see app/Http/Controllers/Admin/ContactMessageController.php:131
* @route '/admin/pesan-kontak/{contactMessage}'
*/
destroyForm.delete = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const contactMessages = {
    index: Object.assign(index, index),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default contactMessages