import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Public\StaticInformationController::sopLayanan
* @see app/Http/Controllers/Public/StaticInformationController.php:11
* @route '/sop-layanan'
*/
export const sopLayanan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sopLayanan.url(options),
    method: 'get',
})

sopLayanan.definition = {
    methods: ["get","head"],
    url: '/sop-layanan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\StaticInformationController::sopLayanan
* @see app/Http/Controllers/Public/StaticInformationController.php:11
* @route '/sop-layanan'
*/
sopLayanan.url = (options?: RouteQueryOptions) => {
    return sopLayanan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\StaticInformationController::sopLayanan
* @see app/Http/Controllers/Public/StaticInformationController.php:11
* @route '/sop-layanan'
*/
sopLayanan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sopLayanan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::sopLayanan
* @see app/Http/Controllers/Public/StaticInformationController.php:11
* @route '/sop-layanan'
*/
sopLayanan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: sopLayanan.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::sopLayanan
* @see app/Http/Controllers/Public/StaticInformationController.php:11
* @route '/sop-layanan'
*/
const sopLayananForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sopLayanan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::sopLayanan
* @see app/Http/Controllers/Public/StaticInformationController.php:11
* @route '/sop-layanan'
*/
sopLayananForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sopLayanan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::sopLayanan
* @see app/Http/Controllers/Public/StaticInformationController.php:11
* @route '/sop-layanan'
*/
sopLayananForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sopLayanan.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

sopLayanan.form = sopLayananForm

/**
* @see \App\Http\Controllers\Public\StaticInformationController::jejaringK3
* @see app/Http/Controllers/Public/StaticInformationController.php:16
* @route '/jejaring-k3'
*/
export const jejaringK3 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: jejaringK3.url(options),
    method: 'get',
})

jejaringK3.definition = {
    methods: ["get","head"],
    url: '/jejaring-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\StaticInformationController::jejaringK3
* @see app/Http/Controllers/Public/StaticInformationController.php:16
* @route '/jejaring-k3'
*/
jejaringK3.url = (options?: RouteQueryOptions) => {
    return jejaringK3.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\StaticInformationController::jejaringK3
* @see app/Http/Controllers/Public/StaticInformationController.php:16
* @route '/jejaring-k3'
*/
jejaringK3.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: jejaringK3.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::jejaringK3
* @see app/Http/Controllers/Public/StaticInformationController.php:16
* @route '/jejaring-k3'
*/
jejaringK3.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: jejaringK3.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::jejaringK3
* @see app/Http/Controllers/Public/StaticInformationController.php:16
* @route '/jejaring-k3'
*/
const jejaringK3Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: jejaringK3.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::jejaringK3
* @see app/Http/Controllers/Public/StaticInformationController.php:16
* @route '/jejaring-k3'
*/
jejaringK3Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: jejaringK3.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::jejaringK3
* @see app/Http/Controllers/Public/StaticInformationController.php:16
* @route '/jejaring-k3'
*/
jejaringK3Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: jejaringK3.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

jejaringK3.form = jejaringK3Form

/**
* @see \App\Http\Controllers\Public\StaticInformationController::elearningP2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
export const elearningP2hivaids = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: elearningP2hivaids.url(options),
    method: 'get',
})

elearningP2hivaids.definition = {
    methods: ["get","head"],
    url: '/pembinaan/p2hivaids',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\StaticInformationController::elearningP2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
elearningP2hivaids.url = (options?: RouteQueryOptions) => {
    return elearningP2hivaids.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\StaticInformationController::elearningP2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
elearningP2hivaids.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: elearningP2hivaids.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::elearningP2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
elearningP2hivaids.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: elearningP2hivaids.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::elearningP2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
const elearningP2hivaidsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: elearningP2hivaids.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::elearningP2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
elearningP2hivaidsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: elearningP2hivaids.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::elearningP2hivaids
* @see app/Http/Controllers/Public/StaticInformationController.php:21
* @route '/pembinaan/p2hivaids'
*/
elearningP2hivaidsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: elearningP2hivaids.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

elearningP2hivaids.form = elearningP2hivaidsForm

/**
* @see \App\Http\Controllers\Public\StaticInformationController::materiKieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
export const materiKieK3 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: materiKieK3.url(options),
    method: 'get',
})

materiKieK3.definition = {
    methods: ["get","head"],
    url: '/pembinaan/kie-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\StaticInformationController::materiKieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
materiKieK3.url = (options?: RouteQueryOptions) => {
    return materiKieK3.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\StaticInformationController::materiKieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
materiKieK3.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: materiKieK3.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::materiKieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
materiKieK3.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: materiKieK3.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::materiKieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
const materiKieK3Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: materiKieK3.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::materiKieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
materiKieK3Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: materiKieK3.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\StaticInformationController::materiKieK3
* @see app/Http/Controllers/Public/StaticInformationController.php:26
* @route '/pembinaan/kie-k3'
*/
materiKieK3Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: materiKieK3.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

materiKieK3.form = materiKieK3Form

const StaticInformationController = { sopLayanan, jejaringK3, elearningP2hivaids, materiKieK3 }

export default StaticInformationController