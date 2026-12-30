import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Public\ContactController::index
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/hubungi-kami',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\ContactController::index
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\ContactController::index
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\ContactController::index
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\ContactController::index
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\ContactController::index
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\ContactController::index
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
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
* @see \App\Http\Controllers\Public\ContactController::store
* @see app/Http/Controllers/Public/ContactController.php:29
* @route '/hubungi-kami'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/hubungi-kami',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Public\ContactController::store
* @see app/Http/Controllers/Public/ContactController.php:29
* @route '/hubungi-kami'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\ContactController::store
* @see app/Http/Controllers/Public/ContactController.php:29
* @route '/hubungi-kami'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Public\ContactController::store
* @see app/Http/Controllers/Public/ContactController.php:29
* @route '/hubungi-kami'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Public\ContactController::store
* @see app/Http/Controllers/Public/ContactController.php:29
* @route '/hubungi-kami'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

const ContactController = { index, store }

export default ContactController