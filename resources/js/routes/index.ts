import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../wayfinder'
/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
login.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
login.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(options),
    method: 'head',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
loginForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::login
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:47
* @route '/login'
*/
loginForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

login.form = loginForm

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
export const logout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

logout.definition = {
    methods: ["post"],
    url: '/logout',
} satisfies RouteDefinition<["post"]>

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
logout.url = (options?: RouteQueryOptions) => {
    return logout.definition.url + queryParams(options)
}

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
logout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: logout.url(options),
    method: 'post',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
const logoutForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: logout.url(options),
    method: 'post',
})

/**
* @see \Laravel\Fortify\Http\Controllers\AuthenticatedSessionController::logout
* @see vendor/laravel/fortify/src/Http/Controllers/AuthenticatedSessionController.php:100
* @route '/logout'
*/
logoutForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: logout.url(options),
    method: 'post',
})

logout.form = logoutForm

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
export const register = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(options),
    method: 'get',
})

register.definition = {
    methods: ["get","head"],
    url: '/register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
register.url = (options?: RouteQueryOptions) => {
    return register.definition.url + queryParams(options)
}

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
register.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
register.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: register.url(options),
    method: 'head',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
const registerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
registerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url(options),
    method: 'get',
})

/**
* @see \Laravel\Fortify\Http\Controllers\RegisteredUserController::register
* @see vendor/laravel/fortify/src/Http/Controllers/RegisteredUserController.php:41
* @route '/register'
*/
registerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

register.form = registerForm

/**
* @see \App\Http\Controllers\Public\HomeController::home
* @see app/Http/Controllers/Public/HomeController.php:26
* @route '/'
*/
export const home = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

home.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\HomeController::home
* @see app/Http/Controllers/Public/HomeController.php:26
* @route '/'
*/
home.url = (options?: RouteQueryOptions) => {
    return home.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\HomeController::home
* @see app/Http/Controllers/Public/HomeController.php:26
* @route '/'
*/
home.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\HomeController::home
* @see app/Http/Controllers/Public/HomeController.php:26
* @route '/'
*/
home.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: home.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\HomeController::home
* @see app/Http/Controllers/Public/HomeController.php:26
* @route '/'
*/
const homeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\HomeController::home
* @see app/Http/Controllers/Public/HomeController.php:26
* @route '/'
*/
homeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\HomeController::home
* @see app/Http/Controllers/Public/HomeController.php:26
* @route '/'
*/
homeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

home.form = homeForm

/**
* @see \App\Http\Controllers\Public\K3ServiceController::dataHasilPengujian
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
export const dataHasilPengujian = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dataHasilPengujian.url(options),
    method: 'get',
})

dataHasilPengujian.definition = {
    methods: ["get","head"],
    url: '/data-hasil-pengujian',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3ServiceController::dataHasilPengujian
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
dataHasilPengujian.url = (options?: RouteQueryOptions) => {
    return dataHasilPengujian.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3ServiceController::dataHasilPengujian
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
dataHasilPengujian.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dataHasilPengujian.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::dataHasilPengujian
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
dataHasilPengujian.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dataHasilPengujian.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::dataHasilPengujian
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
const dataHasilPengujianForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dataHasilPengujian.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::dataHasilPengujian
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
dataHasilPengujianForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dataHasilPengujian.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3ServiceController::dataHasilPengujian
* @see app/Http/Controllers/Public/K3ServiceController.php:27
* @route '/data-hasil-pengujian'
*/
dataHasilPengujianForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dataHasilPengujian.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

dataHasilPengujian.form = dataHasilPengujianForm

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
* @see \App\Http\Controllers\Public\OrganizationStructureController::strukturOrganisasi
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
export const strukturOrganisasi = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: strukturOrganisasi.url(options),
    method: 'get',
})

strukturOrganisasi.definition = {
    methods: ["get","head"],
    url: '/struktur-organisasi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::strukturOrganisasi
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
strukturOrganisasi.url = (options?: RouteQueryOptions) => {
    return strukturOrganisasi.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::strukturOrganisasi
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
strukturOrganisasi.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: strukturOrganisasi.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::strukturOrganisasi
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
strukturOrganisasi.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: strukturOrganisasi.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::strukturOrganisasi
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
const strukturOrganisasiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: strukturOrganisasi.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::strukturOrganisasi
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
strukturOrganisasiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: strukturOrganisasi.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\OrganizationStructureController::strukturOrganisasi
* @see app/Http/Controllers/Public/OrganizationStructureController.php:11
* @route '/struktur-organisasi'
*/
strukturOrganisasiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: strukturOrganisasi.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

strukturOrganisasi.form = strukturOrganisasiForm

/**
* @see \App\Http\Controllers\Public\AboutController::tentang
* @see app/Http/Controllers/Public/AboutController.php:12
* @route '/tentang'
*/
export const tentang = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tentang.url(options),
    method: 'get',
})

tentang.definition = {
    methods: ["get","head"],
    url: '/tentang',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\AboutController::tentang
* @see app/Http/Controllers/Public/AboutController.php:12
* @route '/tentang'
*/
tentang.url = (options?: RouteQueryOptions) => {
    return tentang.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\AboutController::tentang
* @see app/Http/Controllers/Public/AboutController.php:12
* @route '/tentang'
*/
tentang.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tentang.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\AboutController::tentang
* @see app/Http/Controllers/Public/AboutController.php:12
* @route '/tentang'
*/
tentang.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tentang.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\AboutController::tentang
* @see app/Http/Controllers/Public/AboutController.php:12
* @route '/tentang'
*/
const tentangForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: tentang.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\AboutController::tentang
* @see app/Http/Controllers/Public/AboutController.php:12
* @route '/tentang'
*/
tentangForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: tentang.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\AboutController::tentang
* @see app/Http/Controllers/Public/AboutController.php:12
* @route '/tentang'
*/
tentangForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: tentang.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

tentang.form = tentangForm

/**
* @see \App\Http\Controllers\Public\ContactController::hubungiKami
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
export const hubungiKami = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: hubungiKami.url(options),
    method: 'get',
})

hubungiKami.definition = {
    methods: ["get","head"],
    url: '/hubungi-kami',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\ContactController::hubungiKami
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
hubungiKami.url = (options?: RouteQueryOptions) => {
    return hubungiKami.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\ContactController::hubungiKami
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
hubungiKami.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: hubungiKami.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\ContactController::hubungiKami
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
hubungiKami.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: hubungiKami.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\ContactController::hubungiKami
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
const hubungiKamiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: hubungiKami.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\ContactController::hubungiKami
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
hubungiKamiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: hubungiKami.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\ContactController::hubungiKami
* @see app/Http/Controllers/Public/ContactController.php:19
* @route '/hubungi-kami'
*/
hubungiKamiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: hubungiKami.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

hubungiKami.form = hubungiKamiForm

/**
* @see \App\Http\Controllers\Public\HelpGuideController::bantuan
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
export const bantuan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bantuan.url(options),
    method: 'get',
})

bantuan.definition = {
    methods: ["get","head"],
    url: '/bantuan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\HelpGuideController::bantuan
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
bantuan.url = (options?: RouteQueryOptions) => {
    return bantuan.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\HelpGuideController::bantuan
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
bantuan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bantuan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\HelpGuideController::bantuan
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
bantuan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: bantuan.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\HelpGuideController::bantuan
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
const bantuanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: bantuan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\HelpGuideController::bantuan
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
bantuanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: bantuan.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\HelpGuideController::bantuan
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
bantuanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: bantuan.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

bantuan.form = bantuanForm

/**
* @see \App\Http\Controllers\Public\FaqController::faq
* @see app/Http/Controllers/Public/FaqController.php:15
* @route '/faq'
*/
export const faq = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: faq.url(options),
    method: 'get',
})

faq.definition = {
    methods: ["get","head"],
    url: '/faq',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\FaqController::faq
* @see app/Http/Controllers/Public/FaqController.php:15
* @route '/faq'
*/
faq.url = (options?: RouteQueryOptions) => {
    return faq.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\FaqController::faq
* @see app/Http/Controllers/Public/FaqController.php:15
* @route '/faq'
*/
faq.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: faq.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\FaqController::faq
* @see app/Http/Controllers/Public/FaqController.php:15
* @route '/faq'
*/
faq.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: faq.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\FaqController::faq
* @see app/Http/Controllers/Public/FaqController.php:15
* @route '/faq'
*/
const faqForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: faq.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\FaqController::faq
* @see app/Http/Controllers/Public/FaqController.php:15
* @route '/faq'
*/
faqForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: faq.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\FaqController::faq
* @see app/Http/Controllers/Public/FaqController.php:15
* @route '/faq'
*/
faqForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: faq.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

faq.form = faqForm

/**
* @see \App\Http\Controllers\Public\SitemapController::sitemap
* @see app/Http/Controllers/Public/SitemapController.php:15
* @route '/sitemap.xml'
*/
export const sitemap = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sitemap.url(options),
    method: 'get',
})

sitemap.definition = {
    methods: ["get","head"],
    url: '/sitemap.xml',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\SitemapController::sitemap
* @see app/Http/Controllers/Public/SitemapController.php:15
* @route '/sitemap.xml'
*/
sitemap.url = (options?: RouteQueryOptions) => {
    return sitemap.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\SitemapController::sitemap
* @see app/Http/Controllers/Public/SitemapController.php:15
* @route '/sitemap.xml'
*/
sitemap.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sitemap.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\SitemapController::sitemap
* @see app/Http/Controllers/Public/SitemapController.php:15
* @route '/sitemap.xml'
*/
sitemap.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: sitemap.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\SitemapController::sitemap
* @see app/Http/Controllers/Public/SitemapController.php:15
* @route '/sitemap.xml'
*/
const sitemapForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sitemap.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\SitemapController::sitemap
* @see app/Http/Controllers/Public/SitemapController.php:15
* @route '/sitemap.xml'
*/
sitemapForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sitemap.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\SitemapController::sitemap
* @see app/Http/Controllers/Public/SitemapController.php:15
* @route '/sitemap.xml'
*/
sitemapForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sitemap.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

sitemap.form = sitemapForm

/**
* @see \App\Http\Controllers\Member\DashboardController::dashboard
* @see app/Http/Controllers/Member/DashboardController.php:30
* @route '/dashboard'
*/
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/dashboard',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Member\DashboardController::dashboard
* @see app/Http/Controllers/Member/DashboardController.php:30
* @route '/dashboard'
*/
dashboard.url = (options?: RouteQueryOptions) => {
    return dashboard.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Member\DashboardController::dashboard
* @see app/Http/Controllers/Member/DashboardController.php:30
* @route '/dashboard'
*/
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\DashboardController::dashboard
* @see app/Http/Controllers/Member/DashboardController.php:30
* @route '/dashboard'
*/
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Member\DashboardController::dashboard
* @see app/Http/Controllers/Member/DashboardController.php:30
* @route '/dashboard'
*/
const dashboardForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\DashboardController::dashboard
* @see app/Http/Controllers/Member/DashboardController.php:30
* @route '/dashboard'
*/
dashboardForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Member\DashboardController::dashboard
* @see app/Http/Controllers/Member/DashboardController.php:30
* @route '/dashboard'
*/
dashboardForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

dashboard.form = dashboardForm
