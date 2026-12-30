import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import session from './session'
import material from './material'
/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/edukasi-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\EdukasiK3Controller::index
* @see app/Http/Controllers/Public/EdukasiK3Controller.php:20
* @route '/edukasi-k3'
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

const edukasi = {
    index: Object.assign(index, index),
    session: Object.assign(session, session),
    material: Object.assign(material, material),
}

export default edukasi