import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Public\K3ServiceController::index
* @see app/Http/Controllers/Public/K3ServiceController.php:12
* @route '/layanan-k3'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/layanan-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3ServiceController::index
* @see app/Http/Controllers/Public/K3ServiceController.php:12
* @route '/layanan-k3'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3ServiceController::index
* @see app/Http/Controllers/Public/K3ServiceController.php:12
* @route '/layanan-k3'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::index
* @see app/Http/Controllers/Public/K3ServiceController.php:12
* @route '/layanan-k3'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::index
* @see app/Http/Controllers/Public/K3ServiceController.php:12
* @route '/layanan-k3'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::index
* @see app/Http/Controllers/Public/K3ServiceController.php:12
* @route '/layanan-k3'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::index
* @see app/Http/Controllers/Public/K3ServiceController.php:12
* @route '/layanan-k3'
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
* @see \App\Http\Controllers\Public\K3ServiceController::show
* @see app/Http/Controllers/Public/K3ServiceController.php:19
* @route '/layanan-k3/{slug}'
*/
export const show = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/layanan-k3/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3ServiceController::show
* @see app/Http/Controllers/Public/K3ServiceController.php:19
* @route '/layanan-k3/{slug}'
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
* @see \App\Http\Controllers\Public\K3ServiceController::show
* @see app/Http/Controllers/Public/K3ServiceController.php:19
* @route '/layanan-k3/{slug}'
*/
show.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::show
* @see app/Http/Controllers/Public/K3ServiceController.php:19
* @route '/layanan-k3/{slug}'
*/
show.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::show
* @see app/Http/Controllers/Public/K3ServiceController.php:19
* @route '/layanan-k3/{slug}'
*/
const showForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::show
* @see app/Http/Controllers/Public/K3ServiceController.php:19
* @route '/layanan-k3/{slug}'
*/
showForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::show
* @see app/Http/Controllers/Public/K3ServiceController.php:19
* @route '/layanan-k3/{slug}'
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
* @see \App\Http\Controllers\Public\K3ServiceController::testResults
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
export const testResults = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: testResults.url(options),
    method: 'get',
})

testResults.definition = {
    methods: ["get","head"],
    url: '/data-hasil-pengujian',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3ServiceController::testResults
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
testResults.url = (options?: RouteQueryOptions) => {
    return testResults.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3ServiceController::testResults
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
testResults.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: testResults.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::testResults
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
testResults.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: testResults.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::testResults
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
const testResultsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: testResults.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::testResults
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
testResultsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: testResults.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::testResults
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
testResultsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: testResults.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

testResults.form = testResultsForm

const K3ServiceController = { index, show, testResults }

export default K3ServiceController