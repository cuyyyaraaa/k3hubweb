import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::index
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/struktur-organisasi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::index
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::index
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::index
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::index
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::index
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::index
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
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

const OrganizationStructureController = { index }

export default OrganizationStructureController