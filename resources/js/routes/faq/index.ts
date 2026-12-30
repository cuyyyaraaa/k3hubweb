import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Public\FaqController::feedback
* @see app/Http/Controllers/Public/FaqController.php:58
* @route '/faq/{faq}/feedback'
*/
export const feedback = (args: { faq: number | { id: number } } | [faq: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: feedback.url(args, options),
    method: 'post',
})

feedback.definition = {
    methods: ["post"],
    url: '/faq/{faq}/feedback',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Public\FaqController::feedback
* @see app/Http/Controllers/Public/FaqController.php:58
* @route '/faq/{faq}/feedback'
*/
feedback.url = (args: { faq: number | { id: number } } | [faq: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { faq: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { faq: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            faq: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        faq: typeof args.faq === 'object'
        ? args.faq.id
        : args.faq,
    }

    return feedback.definition.url
            .replace('{faq}', parsedArgs.faq.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\FaqController::feedback
* @see app/Http/Controllers/Public/FaqController.php:58
* @route '/faq/{faq}/feedback'
*/
feedback.post = (args: { faq: number | { id: number } } | [faq: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: feedback.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Public\FaqController::feedback
* @see app/Http/Controllers/Public/FaqController.php:58
* @route '/faq/{faq}/feedback'
*/
const feedbackForm = (args: { faq: number | { id: number } } | [faq: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: feedback.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Public\FaqController::feedback
* @see app/Http/Controllers/Public/FaqController.php:58
* @route '/faq/{faq}/feedback'
*/
feedbackForm.post = (args: { faq: number | { id: number } } | [faq: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: feedback.url(args, options),
    method: 'post',
})

feedback.form = feedbackForm

const faq = {
    feedback: Object.assign(feedback, feedback),
}

export default faq