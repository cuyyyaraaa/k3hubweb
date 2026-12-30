import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
export const show = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/edukasi-k3/materi/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
show.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return show.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
show.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
show.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
const showForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
showForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
showForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::berkas
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
export const berkas = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: berkas.url(args, options),
    method: 'get',
})

berkas.definition = {
    methods: ["get","head"],
    url: '/edukasi-k3/materi/{slug}/berkas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::berkas
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
berkas.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return berkas.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::berkas
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
berkas.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: berkas.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::berkas
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
berkas.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: berkas.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::berkas
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
const berkasForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: berkas.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::berkas
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
berkasForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: berkas.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::berkas
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
berkasForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: berkas.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

berkas.form = berkasForm

const material = {
    show: Object.assign(show, show),
    berkas: Object.assign(berkas, berkas),
}

export default material