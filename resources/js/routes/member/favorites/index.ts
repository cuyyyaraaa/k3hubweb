import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Member\FavoriteController::toggle
* @see app/Http/Controllers/Member/FavoriteController.php:16
* @route '/member/favorit/{type}/{slug}'
*/
export const toggle = (args: { type: string | number, slug: string | number } | [type: string | number, slug: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggle.url(args, options),
    method: 'post',
})

toggle.definition = {
    methods: ["post"],
    url: '/member/favorit/{type}/{slug}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Member\FavoriteController::toggle
* @see app/Http/Controllers/Member/FavoriteController.php:16
* @route '/member/favorit/{type}/{slug}'
*/
toggle.url = (args: { type: string | number, slug: string | number } | [type: string | number, slug: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            type: args[0],
            slug: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        type: args.type,
        slug: args.slug,
    }

    return toggle.definition.url
            .replace('{type}', parsedArgs.type.toString())
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Member\FavoriteController::toggle
* @see app/Http/Controllers/Member/FavoriteController.php:16
* @route '/member/favorit/{type}/{slug}'
*/
toggle.post = (args: { type: string | number, slug: string | number } | [type: string | number, slug: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggle.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Member\FavoriteController::toggle
* @see app/Http/Controllers/Member/FavoriteController.php:16
* @route '/member/favorit/{type}/{slug}'
*/
const toggleForm = (args: { type: string | number, slug: string | number } | [type: string | number, slug: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: toggle.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Member\FavoriteController::toggle
* @see app/Http/Controllers/Member/FavoriteController.php:16
* @route '/member/favorit/{type}/{slug}'
*/
toggleForm.post = (args: { type: string | number, slug: string | number } | [type: string | number, slug: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: toggle.url(args, options),
    method: 'post',
})

toggle.form = toggleForm

const favorites = {
    toggle: Object.assign(toggle, toggle),
}

export default favorites