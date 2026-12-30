import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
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

const hubungiKami = {
    store: Object.assign(store, store),
}

export default hubungiKami