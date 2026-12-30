import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Member\AccountStatusController::status
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
export const status = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: status.url(options),
    method: 'get',
})

status.definition = {
    methods: ["get","head"],
    url: '/status-akun',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Member\AccountStatusController::status
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
status.url = (options?: RouteQueryOptions) => {
    return status.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Member\AccountStatusController::status
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
status.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: status.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\AccountStatusController::status
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
status.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: status.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Member\AccountStatusController::status
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
const statusForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: status.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\AccountStatusController::status
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
statusForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: status.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\AccountStatusController::status
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
statusForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: status.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

status.form = statusForm

const account = {
    status: Object.assign(status, status),
}

export default account