import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Member\AccountStatusController::show
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/status-akun',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Member\AccountStatusController::show
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Member\AccountStatusController::show
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\AccountStatusController::show
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Member\AccountStatusController::show
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
const showForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\AccountStatusController::show
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
showForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\AccountStatusController::show
* @see app/Http/Controllers/Member/AccountStatusController.php:14
* @route '/status-akun'
*/
showForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

const AccountStatusController = { show }

export default AccountStatusController