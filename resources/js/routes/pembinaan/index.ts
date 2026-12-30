import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Public\StaticInformationController::p2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
export const p2hivaids = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: p2hivaids.url(options),
    method: 'get',
})

p2hivaids.definition = {
    methods: ["get","head"],
    url: '/pembinaan/p2hivaids',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\StaticInformationController::p2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
p2hivaids.url = (options?: RouteQueryOptions) => {
    return p2hivaids.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\StaticInformationController::p2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
p2hivaids.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: p2hivaids.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::p2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
p2hivaids.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: p2hivaids.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::p2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
const p2hivaidsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: p2hivaids.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::p2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
p2hivaidsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: p2hivaids.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::p2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
p2hivaidsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: p2hivaids.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

p2hivaids.form = p2hivaidsForm

/**
* @see \App\Http\Controllers\Public\StaticInformationController::kieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
export const kieK3 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kieK3.url(options),
    method: 'get',
})

kieK3.definition = {
    methods: ["get","head"],
    url: '/pembinaan/kie-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\StaticInformationController::kieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
kieK3.url = (options?: RouteQueryOptions) => {
    return kieK3.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\StaticInformationController::kieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
kieK3.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kieK3.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::kieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
kieK3.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kieK3.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::kieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
const kieK3Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kieK3.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::kieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
kieK3Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kieK3.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::kieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
kieK3Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kieK3.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

kieK3.form = kieK3Form

const pembinaan = {
    p2hivaids: Object.assign(p2hivaids, p2hivaids),
    kieK3: Object.assign(kieK3, kieK3),
}

export default pembinaan