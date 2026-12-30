import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\ArticleController::index
* @see app/Http/Controllers/Admin/ArticleController.php:34
* @route '/admin/artikel'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/artikel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ArticleController::index
* @see app/Http/Controllers/Admin/ArticleController.php:34
* @route '/admin/artikel'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ArticleController::index
* @see app/Http/Controllers/Admin/ArticleController.php:34
* @route '/admin/artikel'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::index
* @see app/Http/Controllers/Admin/ArticleController.php:34
* @route '/admin/artikel'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::index
* @see app/Http/Controllers/Admin/ArticleController.php:34
* @route '/admin/artikel'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::index
* @see app/Http/Controllers/Admin/ArticleController.php:34
* @route '/admin/artikel'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::index
* @see app/Http/Controllers/Admin/ArticleController.php:34
* @route '/admin/artikel'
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
* @see \App\Http\Controllers\Admin\ArticleController::create
* @see app/Http/Controllers/Admin/ArticleController.php:138
* @route '/admin/artikel/tambah'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/admin/artikel/tambah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ArticleController::create
* @see app/Http/Controllers/Admin/ArticleController.php:138
* @route '/admin/artikel/tambah'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ArticleController::create
* @see app/Http/Controllers/Admin/ArticleController.php:138
* @route '/admin/artikel/tambah'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::create
* @see app/Http/Controllers/Admin/ArticleController.php:138
* @route '/admin/artikel/tambah'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::create
* @see app/Http/Controllers/Admin/ArticleController.php:138
* @route '/admin/artikel/tambah'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::create
* @see app/Http/Controllers/Admin/ArticleController.php:138
* @route '/admin/artikel/tambah'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::create
* @see app/Http/Controllers/Admin/ArticleController.php:138
* @route '/admin/artikel/tambah'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\Admin\ArticleController::store
* @see app/Http/Controllers/Admin/ArticleController.php:151
* @route '/admin/artikel'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/artikel',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ArticleController::store
* @see app/Http/Controllers/Admin/ArticleController.php:151
* @route '/admin/artikel'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ArticleController::store
* @see app/Http/Controllers/Admin/ArticleController.php:151
* @route '/admin/artikel'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::store
* @see app/Http/Controllers/Admin/ArticleController.php:151
* @route '/admin/artikel'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::store
* @see app/Http/Controllers/Admin/ArticleController.php:151
* @route '/admin/artikel'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Admin\ArticleController::edit
* @see app/Http/Controllers/Admin/ArticleController.php:213
* @route '/admin/artikel/{article}/ubah'
*/
export const edit = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/admin/artikel/{article}/ubah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ArticleController::edit
* @see app/Http/Controllers/Admin/ArticleController.php:213
* @route '/admin/artikel/{article}/ubah'
*/
edit.url = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { article: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { article: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            article: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        article: typeof args.article === 'object'
        ? args.article.id
        : args.article,
    }

    return edit.definition.url
            .replace('{article}', parsedArgs.article.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ArticleController::edit
* @see app/Http/Controllers/Admin/ArticleController.php:213
* @route '/admin/artikel/{article}/ubah'
*/
edit.get = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::edit
* @see app/Http/Controllers/Admin/ArticleController.php:213
* @route '/admin/artikel/{article}/ubah'
*/
edit.head = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::edit
* @see app/Http/Controllers/Admin/ArticleController.php:213
* @route '/admin/artikel/{article}/ubah'
*/
const editForm = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::edit
* @see app/Http/Controllers/Admin/ArticleController.php:213
* @route '/admin/artikel/{article}/ubah'
*/
editForm.get = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::edit
* @see app/Http/Controllers/Admin/ArticleController.php:213
* @route '/admin/artikel/{article}/ubah'
*/
editForm.head = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \App\Http\Controllers\Admin\ArticleController::update
* @see app/Http/Controllers/Admin/ArticleController.php:251
* @route '/admin/artikel/{article}'
*/
export const update = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/artikel/{article}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\ArticleController::update
* @see app/Http/Controllers/Admin/ArticleController.php:251
* @route '/admin/artikel/{article}'
*/
update.url = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { article: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { article: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            article: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        article: typeof args.article === 'object'
        ? args.article.id
        : args.article,
    }

    return update.definition.url
            .replace('{article}', parsedArgs.article.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ArticleController::update
* @see app/Http/Controllers/Admin/ArticleController.php:251
* @route '/admin/artikel/{article}'
*/
update.put = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::update
* @see app/Http/Controllers/Admin/ArticleController.php:251
* @route '/admin/artikel/{article}'
*/
const updateForm = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::update
* @see app/Http/Controllers/Admin/ArticleController.php:251
* @route '/admin/artikel/{article}'
*/
updateForm.put = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\Admin\ArticleController::destroy
* @see app/Http/Controllers/Admin/ArticleController.php:352
* @route '/admin/artikel/{article}'
*/
export const destroy = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/artikel/{article}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\ArticleController::destroy
* @see app/Http/Controllers/Admin/ArticleController.php:352
* @route '/admin/artikel/{article}'
*/
destroy.url = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { article: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { article: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            article: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        article: typeof args.article === 'object'
        ? args.article.id
        : args.article,
    }

    return destroy.definition.url
            .replace('{article}', parsedArgs.article.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ArticleController::destroy
* @see app/Http/Controllers/Admin/ArticleController.php:352
* @route '/admin/artikel/{article}'
*/
destroy.delete = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::destroy
* @see app/Http/Controllers/Admin/ArticleController.php:352
* @route '/admin/artikel/{article}'
*/
const destroyForm = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::destroy
* @see app/Http/Controllers/Admin/ArticleController.php:352
* @route '/admin/artikel/{article}'
*/
destroyForm.delete = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

/**
* @see \App\Http\Controllers\Admin\ArticleController::review
* @see app/Http/Controllers/Admin/ArticleController.php:381
* @route '/admin/artikel/{article}/tinjau'
*/
export const review = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: review.url(args, options),
    method: 'get',
})

review.definition = {
    methods: ["get","head"],
    url: '/admin/artikel/{article}/tinjau',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\ArticleController::review
* @see app/Http/Controllers/Admin/ArticleController.php:381
* @route '/admin/artikel/{article}/tinjau'
*/
review.url = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { article: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { article: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            article: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        article: typeof args.article === 'object'
        ? args.article.id
        : args.article,
    }

    return review.definition.url
            .replace('{article}', parsedArgs.article.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ArticleController::review
* @see app/Http/Controllers/Admin/ArticleController.php:381
* @route '/admin/artikel/{article}/tinjau'
*/
review.get = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: review.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::review
* @see app/Http/Controllers/Admin/ArticleController.php:381
* @route '/admin/artikel/{article}/tinjau'
*/
review.head = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: review.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::review
* @see app/Http/Controllers/Admin/ArticleController.php:381
* @route '/admin/artikel/{article}/tinjau'
*/
const reviewForm = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: review.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::review
* @see app/Http/Controllers/Admin/ArticleController.php:381
* @route '/admin/artikel/{article}/tinjau'
*/
reviewForm.get = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: review.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::review
* @see app/Http/Controllers/Admin/ArticleController.php:381
* @route '/admin/artikel/{article}/tinjau'
*/
reviewForm.head = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: review.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

review.form = reviewForm

/**
* @see \App\Http\Controllers\Admin\ArticleController::submitReview
* @see app/Http/Controllers/Admin/ArticleController.php:422
* @route '/admin/artikel/{article}/ajukan-review'
*/
export const submitReview = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitReview.url(args, options),
    method: 'post',
})

submitReview.definition = {
    methods: ["post"],
    url: '/admin/artikel/{article}/ajukan-review',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ArticleController::submitReview
* @see app/Http/Controllers/Admin/ArticleController.php:422
* @route '/admin/artikel/{article}/ajukan-review'
*/
submitReview.url = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { article: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { article: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            article: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        article: typeof args.article === 'object'
        ? args.article.id
        : args.article,
    }

    return submitReview.definition.url
            .replace('{article}', parsedArgs.article.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ArticleController::submitReview
* @see app/Http/Controllers/Admin/ArticleController.php:422
* @route '/admin/artikel/{article}/ajukan-review'
*/
submitReview.post = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitReview.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::submitReview
* @see app/Http/Controllers/Admin/ArticleController.php:422
* @route '/admin/artikel/{article}/ajukan-review'
*/
const submitReviewForm = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: submitReview.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::submitReview
* @see app/Http/Controllers/Admin/ArticleController.php:422
* @route '/admin/artikel/{article}/ajukan-review'
*/
submitReviewForm.post = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: submitReview.url(args, options),
    method: 'post',
})

submitReview.form = submitReviewForm

/**
* @see \App\Http\Controllers\Admin\ArticleController::approve
* @see app/Http/Controllers/Admin/ArticleController.php:449
* @route '/admin/artikel/{article}/terbitkan'
*/
export const approve = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

approve.definition = {
    methods: ["post"],
    url: '/admin/artikel/{article}/terbitkan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ArticleController::approve
* @see app/Http/Controllers/Admin/ArticleController.php:449
* @route '/admin/artikel/{article}/terbitkan'
*/
approve.url = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { article: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { article: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            article: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        article: typeof args.article === 'object'
        ? args.article.id
        : args.article,
    }

    return approve.definition.url
            .replace('{article}', parsedArgs.article.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ArticleController::approve
* @see app/Http/Controllers/Admin/ArticleController.php:449
* @route '/admin/artikel/{article}/terbitkan'
*/
approve.post = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::approve
* @see app/Http/Controllers/Admin/ArticleController.php:449
* @route '/admin/artikel/{article}/terbitkan'
*/
const approveForm = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approve.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::approve
* @see app/Http/Controllers/Admin/ArticleController.php:449
* @route '/admin/artikel/{article}/terbitkan'
*/
approveForm.post = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approve.url(args, options),
    method: 'post',
})

approve.form = approveForm

/**
* @see \App\Http\Controllers\Admin\ArticleController::requestRevision
* @see app/Http/Controllers/Admin/ArticleController.php:491
* @route '/admin/artikel/{article}/minta-revisi'
*/
export const requestRevision = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: requestRevision.url(args, options),
    method: 'post',
})

requestRevision.definition = {
    methods: ["post"],
    url: '/admin/artikel/{article}/minta-revisi',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\ArticleController::requestRevision
* @see app/Http/Controllers/Admin/ArticleController.php:491
* @route '/admin/artikel/{article}/minta-revisi'
*/
requestRevision.url = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { article: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { article: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            article: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        article: typeof args.article === 'object'
        ? args.article.id
        : args.article,
    }

    return requestRevision.definition.url
            .replace('{article}', parsedArgs.article.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\ArticleController::requestRevision
* @see app/Http/Controllers/Admin/ArticleController.php:491
* @route '/admin/artikel/{article}/minta-revisi'
*/
requestRevision.post = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: requestRevision.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::requestRevision
* @see app/Http/Controllers/Admin/ArticleController.php:491
* @route '/admin/artikel/{article}/minta-revisi'
*/
const requestRevisionForm = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: requestRevision.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\ArticleController::requestRevision
* @see app/Http/Controllers/Admin/ArticleController.php:491
* @route '/admin/artikel/{article}/minta-revisi'
*/
requestRevisionForm.post = (args: { article: number | { id: number } } | [article: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: requestRevision.url(args, options),
    method: 'post',
})

requestRevision.form = requestRevisionForm

const articles = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    review: Object.assign(review, review),
    submitReview: Object.assign(submitReview, submitReview),
    approve: Object.assign(approve, approve),
    requestRevision: Object.assign(requestRevision, requestRevision),
}

export default articles