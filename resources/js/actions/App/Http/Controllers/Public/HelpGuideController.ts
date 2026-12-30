import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Public\HelpGuideController::index
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/bantuan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\HelpGuideController::index
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\HelpGuideController::index
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\HelpGuideController::index
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\HelpGuideController::index
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\HelpGuideController::index
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\HelpGuideController::index
* @see app/Http/Controllers/Public/HelpGuideController.php:15
* @route '/bantuan'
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
* @see \App\Http\Controllers\Public\HelpGuideController::feedback
* @see app/Http/Controllers/Public/HelpGuideController.php:63
* @route '/bantuan/{helpGuide}/feedback'
*/
export const feedback = (args: { helpGuide: string | { slug: string } } | [helpGuide: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: feedback.url(args, options),
    method: 'post',
})

feedback.definition = {
    methods: ["post"],
    url: '/bantuan/{helpGuide}/feedback',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Public\HelpGuideController::feedback
* @see app/Http/Controllers/Public/HelpGuideController.php:63
* @route '/bantuan/{helpGuide}/feedback'
*/
feedback.url = (args: { helpGuide: string | { slug: string } } | [helpGuide: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { helpGuide: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'slug' in args) {
        args = { helpGuide: args.slug }
    }

    if (Array.isArray(args)) {
        args = {
            helpGuide: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        helpGuide: typeof args.helpGuide === 'object'
        ? args.helpGuide.slug
        : args.helpGuide,
    }

    return feedback.definition.url
            .replace('{helpGuide}', parsedArgs.helpGuide.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\HelpGuideController::feedback
* @see app/Http/Controllers/Public/HelpGuideController.php:63
* @route '/bantuan/{helpGuide}/feedback'
*/
feedback.post = (args: { helpGuide: string | { slug: string } } | [helpGuide: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: feedback.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Public\HelpGuideController::feedback
* @see app/Http/Controllers/Public/HelpGuideController.php:63
* @route '/bantuan/{helpGuide}/feedback'
*/
const feedbackForm = (args: { helpGuide: string | { slug: string } } | [helpGuide: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: feedback.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Public\HelpGuideController::feedback
* @see app/Http/Controllers/Public/HelpGuideController.php:63
* @route '/bantuan/{helpGuide}/feedback'
*/
feedbackForm.post = (args: { helpGuide: string | { slug: string } } | [helpGuide: string | { slug: string } ] | string | { slug: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: feedback.url(args, options),
    method: 'post',
})

feedback.form = feedbackForm

const HelpGuideController = { index, feedback }

export default HelpGuideController