import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/regulasi-k3'
*/
const index348890156bb5a90c29888455c2bc6b6d = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index348890156bb5a90c29888455c2bc6b6d.url(options),
    method: 'get',
})

index348890156bb5a90c29888455c2bc6b6d.definition = {
    methods: ["get","head"],
    url: '/regulasi-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/regulasi-k3'
*/
index348890156bb5a90c29888455c2bc6b6d.url = (options?: RouteQueryOptions) => {
    return index348890156bb5a90c29888455c2bc6b6d.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/regulasi-k3'
*/
index348890156bb5a90c29888455c2bc6b6d.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index348890156bb5a90c29888455c2bc6b6d.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/regulasi-k3'
*/
index348890156bb5a90c29888455c2bc6b6d.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index348890156bb5a90c29888455c2bc6b6d.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/regulasi-k3'
*/
const index348890156bb5a90c29888455c2bc6b6dForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index348890156bb5a90c29888455c2bc6b6d.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/regulasi-k3'
*/
index348890156bb5a90c29888455c2bc6b6dForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index348890156bb5a90c29888455c2bc6b6d.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/regulasi-k3'
*/
index348890156bb5a90c29888455c2bc6b6dForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index348890156bb5a90c29888455c2bc6b6d.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index348890156bb5a90c29888455c2bc6b6d.form = index348890156bb5a90c29888455c2bc6b6dForm
/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/sni-k3'
*/
const index3a55e66dc2b196aa6baedca550b7914a = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index3a55e66dc2b196aa6baedca550b7914a.url(options),
    method: 'get',
})

index3a55e66dc2b196aa6baedca550b7914a.definition = {
    methods: ["get","head"],
    url: '/sni-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/sni-k3'
*/
index3a55e66dc2b196aa6baedca550b7914a.url = (options?: RouteQueryOptions) => {
    return index3a55e66dc2b196aa6baedca550b7914a.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/sni-k3'
*/
index3a55e66dc2b196aa6baedca550b7914a.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index3a55e66dc2b196aa6baedca550b7914a.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/sni-k3'
*/
index3a55e66dc2b196aa6baedca550b7914a.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index3a55e66dc2b196aa6baedca550b7914a.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/sni-k3'
*/
const index3a55e66dc2b196aa6baedca550b7914aForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index3a55e66dc2b196aa6baedca550b7914a.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/sni-k3'
*/
index3a55e66dc2b196aa6baedca550b7914aForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index3a55e66dc2b196aa6baedca550b7914a.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/sni-k3'
*/
index3a55e66dc2b196aa6baedca550b7914aForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index3a55e66dc2b196aa6baedca550b7914a.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index3a55e66dc2b196aa6baedca550b7914a.form = index3a55e66dc2b196aa6baedca550b7914aForm
/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/skkni-k3'
*/
const index85e9ed66a4c1b6ba99663a60ee790f60 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index85e9ed66a4c1b6ba99663a60ee790f60.url(options),
    method: 'get',
})

index85e9ed66a4c1b6ba99663a60ee790f60.definition = {
    methods: ["get","head"],
    url: '/skkni-k3',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/skkni-k3'
*/
index85e9ed66a4c1b6ba99663a60ee790f60.url = (options?: RouteQueryOptions) => {
    return index85e9ed66a4c1b6ba99663a60ee790f60.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/skkni-k3'
*/
index85e9ed66a4c1b6ba99663a60ee790f60.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index85e9ed66a4c1b6ba99663a60ee790f60.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/skkni-k3'
*/
index85e9ed66a4c1b6ba99663a60ee790f60.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index85e9ed66a4c1b6ba99663a60ee790f60.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/skkni-k3'
*/
const index85e9ed66a4c1b6ba99663a60ee790f60Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index85e9ed66a4c1b6ba99663a60ee790f60.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/skkni-k3'
*/
index85e9ed66a4c1b6ba99663a60ee790f60Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index85e9ed66a4c1b6ba99663a60ee790f60.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::index
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:26
* @route '/skkni-k3'
*/
index85e9ed66a4c1b6ba99663a60ee790f60Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index85e9ed66a4c1b6ba99663a60ee790f60.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index85e9ed66a4c1b6ba99663a60ee790f60.form = index85e9ed66a4c1b6ba99663a60ee790f60Form

/**
* Multiple routes resolve to \App\Http\Controllers\Public\K3DocumentCatalogController::index, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `index['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const index = {
    '/regulasi-k3': index348890156bb5a90c29888455c2bc6b6d,
    '/sni-k3': index3a55e66dc2b196aa6baedca550b7914a,
    '/skkni-k3': index85e9ed66a4c1b6ba99663a60ee790f60,
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/regulasi-k3/{slug}'
*/
const show53c083a2d50ef9a659f10635d1a631cd = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show53c083a2d50ef9a659f10635d1a631cd.url(args, options),
    method: 'get',
})

show53c083a2d50ef9a659f10635d1a631cd.definition = {
    methods: ["get","head"],
    url: '/regulasi-k3/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/regulasi-k3/{slug}'
*/
show53c083a2d50ef9a659f10635d1a631cd.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return show53c083a2d50ef9a659f10635d1a631cd.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/regulasi-k3/{slug}'
*/
show53c083a2d50ef9a659f10635d1a631cd.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show53c083a2d50ef9a659f10635d1a631cd.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/regulasi-k3/{slug}'
*/
show53c083a2d50ef9a659f10635d1a631cd.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show53c083a2d50ef9a659f10635d1a631cd.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/regulasi-k3/{slug}'
*/
const show53c083a2d50ef9a659f10635d1a631cdForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show53c083a2d50ef9a659f10635d1a631cd.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/regulasi-k3/{slug}'
*/
show53c083a2d50ef9a659f10635d1a631cdForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show53c083a2d50ef9a659f10635d1a631cd.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/regulasi-k3/{slug}'
*/
show53c083a2d50ef9a659f10635d1a631cdForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show53c083a2d50ef9a659f10635d1a631cd.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show53c083a2d50ef9a659f10635d1a631cd.form = show53c083a2d50ef9a659f10635d1a631cdForm
/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/sni-k3/{slug}'
*/
const show9646250e02820faf0e656306286e00ef = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show9646250e02820faf0e656306286e00ef.url(args, options),
    method: 'get',
})

show9646250e02820faf0e656306286e00ef.definition = {
    methods: ["get","head"],
    url: '/sni-k3/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/sni-k3/{slug}'
*/
show9646250e02820faf0e656306286e00ef.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return show9646250e02820faf0e656306286e00ef.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/sni-k3/{slug}'
*/
show9646250e02820faf0e656306286e00ef.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show9646250e02820faf0e656306286e00ef.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/sni-k3/{slug}'
*/
show9646250e02820faf0e656306286e00ef.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show9646250e02820faf0e656306286e00ef.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/sni-k3/{slug}'
*/
const show9646250e02820faf0e656306286e00efForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show9646250e02820faf0e656306286e00ef.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/sni-k3/{slug}'
*/
show9646250e02820faf0e656306286e00efForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show9646250e02820faf0e656306286e00ef.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/sni-k3/{slug}'
*/
show9646250e02820faf0e656306286e00efForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show9646250e02820faf0e656306286e00ef.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show9646250e02820faf0e656306286e00ef.form = show9646250e02820faf0e656306286e00efForm
/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/skkni-k3/{slug}'
*/
const show2ae8893c43f2ee061ad31494eae7e7c1 = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show2ae8893c43f2ee061ad31494eae7e7c1.url(args, options),
    method: 'get',
})

show2ae8893c43f2ee061ad31494eae7e7c1.definition = {
    methods: ["get","head"],
    url: '/skkni-k3/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/skkni-k3/{slug}'
*/
show2ae8893c43f2ee061ad31494eae7e7c1.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return show2ae8893c43f2ee061ad31494eae7e7c1.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/skkni-k3/{slug}'
*/
show2ae8893c43f2ee061ad31494eae7e7c1.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show2ae8893c43f2ee061ad31494eae7e7c1.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/skkni-k3/{slug}'
*/
show2ae8893c43f2ee061ad31494eae7e7c1.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show2ae8893c43f2ee061ad31494eae7e7c1.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/skkni-k3/{slug}'
*/
const show2ae8893c43f2ee061ad31494eae7e7c1Form = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show2ae8893c43f2ee061ad31494eae7e7c1.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/skkni-k3/{slug}'
*/
show2ae8893c43f2ee061ad31494eae7e7c1Form.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show2ae8893c43f2ee061ad31494eae7e7c1.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/skkni-k3/{slug}'
*/
show2ae8893c43f2ee061ad31494eae7e7c1Form.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show2ae8893c43f2ee061ad31494eae7e7c1.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show2ae8893c43f2ee061ad31494eae7e7c1.form = show2ae8893c43f2ee061ad31494eae7e7c1Form
/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
const show74b08293fa1a5aecd284ee299a121a10 = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show74b08293fa1a5aecd284ee299a121a10.url(args, options),
    method: 'get',
})

show74b08293fa1a5aecd284ee299a121a10.definition = {
    methods: ["get","head"],
    url: '/edukasi-k3/materi/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
show74b08293fa1a5aecd284ee299a121a10.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return show74b08293fa1a5aecd284ee299a121a10.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
show74b08293fa1a5aecd284ee299a121a10.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show74b08293fa1a5aecd284ee299a121a10.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
show74b08293fa1a5aecd284ee299a121a10.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show74b08293fa1a5aecd284ee299a121a10.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
const show74b08293fa1a5aecd284ee299a121a10Form = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show74b08293fa1a5aecd284ee299a121a10.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
show74b08293fa1a5aecd284ee299a121a10Form.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show74b08293fa1a5aecd284ee299a121a10.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::show
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:163
* @route '/edukasi-k3/materi/{slug}'
*/
show74b08293fa1a5aecd284ee299a121a10Form.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show74b08293fa1a5aecd284ee299a121a10.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show74b08293fa1a5aecd284ee299a121a10.form = show74b08293fa1a5aecd284ee299a121a10Form

/**
* Multiple routes resolve to \App\Http\Controllers\Public\K3DocumentCatalogController::show, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `show['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const show = {
    '/regulasi-k3/{slug}': show53c083a2d50ef9a659f10635d1a631cd,
    '/sni-k3/{slug}': show9646250e02820faf0e656306286e00ef,
    '/skkni-k3/{slug}': show2ae8893c43f2ee061ad31494eae7e7c1,
    '/edukasi-k3/materi/{slug}': show74b08293fa1a5aecd284ee299a121a10,
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/regulasi-k3/{slug}/berkas'
*/
const streamFilef1274386485c2be68f963c3a2c6c7bff = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: streamFilef1274386485c2be68f963c3a2c6c7bff.url(args, options),
    method: 'get',
})

streamFilef1274386485c2be68f963c3a2c6c7bff.definition = {
    methods: ["get","head"],
    url: '/regulasi-k3/{slug}/berkas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/regulasi-k3/{slug}/berkas'
*/
streamFilef1274386485c2be68f963c3a2c6c7bff.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return streamFilef1274386485c2be68f963c3a2c6c7bff.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/regulasi-k3/{slug}/berkas'
*/
streamFilef1274386485c2be68f963c3a2c6c7bff.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: streamFilef1274386485c2be68f963c3a2c6c7bff.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/regulasi-k3/{slug}/berkas'
*/
streamFilef1274386485c2be68f963c3a2c6c7bff.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: streamFilef1274386485c2be68f963c3a2c6c7bff.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/regulasi-k3/{slug}/berkas'
*/
const streamFilef1274386485c2be68f963c3a2c6c7bffForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFilef1274386485c2be68f963c3a2c6c7bff.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/regulasi-k3/{slug}/berkas'
*/
streamFilef1274386485c2be68f963c3a2c6c7bffForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFilef1274386485c2be68f963c3a2c6c7bff.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/regulasi-k3/{slug}/berkas'
*/
streamFilef1274386485c2be68f963c3a2c6c7bffForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFilef1274386485c2be68f963c3a2c6c7bff.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

streamFilef1274386485c2be68f963c3a2c6c7bff.form = streamFilef1274386485c2be68f963c3a2c6c7bffForm
/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/sni-k3/{slug}/berkas'
*/
const streamFile6027bbbff5cc37563a280e87b689391e = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: streamFile6027bbbff5cc37563a280e87b689391e.url(args, options),
    method: 'get',
})

streamFile6027bbbff5cc37563a280e87b689391e.definition = {
    methods: ["get","head"],
    url: '/sni-k3/{slug}/berkas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/sni-k3/{slug}/berkas'
*/
streamFile6027bbbff5cc37563a280e87b689391e.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return streamFile6027bbbff5cc37563a280e87b689391e.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/sni-k3/{slug}/berkas'
*/
streamFile6027bbbff5cc37563a280e87b689391e.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: streamFile6027bbbff5cc37563a280e87b689391e.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/sni-k3/{slug}/berkas'
*/
streamFile6027bbbff5cc37563a280e87b689391e.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: streamFile6027bbbff5cc37563a280e87b689391e.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/sni-k3/{slug}/berkas'
*/
const streamFile6027bbbff5cc37563a280e87b689391eForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFile6027bbbff5cc37563a280e87b689391e.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/sni-k3/{slug}/berkas'
*/
streamFile6027bbbff5cc37563a280e87b689391eForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFile6027bbbff5cc37563a280e87b689391e.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/sni-k3/{slug}/berkas'
*/
streamFile6027bbbff5cc37563a280e87b689391eForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFile6027bbbff5cc37563a280e87b689391e.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

streamFile6027bbbff5cc37563a280e87b689391e.form = streamFile6027bbbff5cc37563a280e87b689391eForm
/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/skkni-k3/{slug}/berkas'
*/
const streamFile6dfca6a2361168f6b2ae714cabd6c999 = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: streamFile6dfca6a2361168f6b2ae714cabd6c999.url(args, options),
    method: 'get',
})

streamFile6dfca6a2361168f6b2ae714cabd6c999.definition = {
    methods: ["get","head"],
    url: '/skkni-k3/{slug}/berkas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/skkni-k3/{slug}/berkas'
*/
streamFile6dfca6a2361168f6b2ae714cabd6c999.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return streamFile6dfca6a2361168f6b2ae714cabd6c999.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/skkni-k3/{slug}/berkas'
*/
streamFile6dfca6a2361168f6b2ae714cabd6c999.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: streamFile6dfca6a2361168f6b2ae714cabd6c999.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/skkni-k3/{slug}/berkas'
*/
streamFile6dfca6a2361168f6b2ae714cabd6c999.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: streamFile6dfca6a2361168f6b2ae714cabd6c999.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/skkni-k3/{slug}/berkas'
*/
const streamFile6dfca6a2361168f6b2ae714cabd6c999Form = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFile6dfca6a2361168f6b2ae714cabd6c999.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/skkni-k3/{slug}/berkas'
*/
streamFile6dfca6a2361168f6b2ae714cabd6c999Form.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFile6dfca6a2361168f6b2ae714cabd6c999.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/skkni-k3/{slug}/berkas'
*/
streamFile6dfca6a2361168f6b2ae714cabd6c999Form.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFile6dfca6a2361168f6b2ae714cabd6c999.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

streamFile6dfca6a2361168f6b2ae714cabd6c999.form = streamFile6dfca6a2361168f6b2ae714cabd6c999Form
/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
const streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84 = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.url(args, options),
    method: 'get',
})

streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.definition = {
    methods: ["get","head"],
    url: '/edukasi-k3/materi/{slug}/berkas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
const streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84Form = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84Form.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:301
* @route '/edukasi-k3/materi/{slug}/berkas'
*/
streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84Form.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84.form = streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84Form

/**
* Multiple routes resolve to \App\Http\Controllers\Public\K3DocumentCatalogController::streamFile, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `streamFile['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const streamFile = {
    '/regulasi-k3/{slug}/berkas': streamFilef1274386485c2be68f963c3a2c6c7bff,
    '/sni-k3/{slug}/berkas': streamFile6027bbbff5cc37563a280e87b689391e,
    '/skkni-k3/{slug}/berkas': streamFile6dfca6a2361168f6b2ae714cabd6c999,
    '/edukasi-k3/materi/{slug}/berkas': streamFilecab0e8eca1e9fdf0ffbfa3d36d71fa84,
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyIndex
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:365
* @route '/dokumen'
*/
export const legacyIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: legacyIndex.url(options),
    method: 'get',
})

legacyIndex.definition = {
    methods: ["get","head"],
    url: '/dokumen',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyIndex
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:365
* @route '/dokumen'
*/
legacyIndex.url = (options?: RouteQueryOptions) => {
    return legacyIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyIndex
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:365
* @route '/dokumen'
*/
legacyIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: legacyIndex.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyIndex
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:365
* @route '/dokumen'
*/
legacyIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: legacyIndex.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyIndex
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:365
* @route '/dokumen'
*/
const legacyIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: legacyIndex.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyIndex
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:365
* @route '/dokumen'
*/
legacyIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: legacyIndex.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyIndex
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:365
* @route '/dokumen'
*/
legacyIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: legacyIndex.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

legacyIndex.form = legacyIndexForm

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyShow
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:380
* @route '/dokumen/{slug}'
*/
export const legacyShow = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: legacyShow.url(args, options),
    method: 'get',
})

legacyShow.definition = {
    methods: ["get","head"],
    url: '/dokumen/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyShow
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:380
* @route '/dokumen/{slug}'
*/
legacyShow.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return legacyShow.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyShow
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:380
* @route '/dokumen/{slug}'
*/
legacyShow.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: legacyShow.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyShow
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:380
* @route '/dokumen/{slug}'
*/
legacyShow.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: legacyShow.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyShow
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:380
* @route '/dokumen/{slug}'
*/
const legacyShowForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: legacyShow.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyShow
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:380
* @route '/dokumen/{slug}'
*/
legacyShowForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: legacyShow.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyShow
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:380
* @route '/dokumen/{slug}'
*/
legacyShowForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: legacyShow.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

legacyShow.form = legacyShowForm

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyStream
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:390
* @route '/dokumen/{slug}/berkas'
*/
export const legacyStream = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: legacyStream.url(args, options),
    method: 'get',
})

legacyStream.definition = {
    methods: ["get","head"],
    url: '/dokumen/{slug}/berkas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyStream
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:390
* @route '/dokumen/{slug}/berkas'
*/
legacyStream.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return legacyStream.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyStream
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:390
* @route '/dokumen/{slug}/berkas'
*/
legacyStream.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: legacyStream.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyStream
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:390
* @route '/dokumen/{slug}/berkas'
*/
legacyStream.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: legacyStream.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyStream
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:390
* @route '/dokumen/{slug}/berkas'
*/
const legacyStreamForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: legacyStream.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyStream
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:390
* @route '/dokumen/{slug}/berkas'
*/
legacyStreamForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: legacyStream.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Public\K3DocumentCatalogController::legacyStream
* @see app/Http/Controllers/Public/K3DocumentCatalogController.php:390
* @route '/dokumen/{slug}/berkas'
*/
legacyStreamForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: legacyStream.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

legacyStream.form = legacyStreamForm

const K3DocumentCatalogController = { index, show, streamFile, legacyIndex, legacyShow, legacyStream }

export default K3DocumentCatalogController