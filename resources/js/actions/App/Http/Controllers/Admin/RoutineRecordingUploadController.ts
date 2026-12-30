import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::uploadChunk
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:17
* @route '/admin/acara-rutin/unggah-rekaman/chunk'
*/
export const uploadChunk = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: uploadChunk.url(options),
    method: 'post',
})

uploadChunk.definition = {
    methods: ["post"],
    url: '/admin/acara-rutin/unggah-rekaman/chunk',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::uploadChunk
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:17
* @route '/admin/acara-rutin/unggah-rekaman/chunk'
*/
uploadChunk.url = (options?: RouteQueryOptions) => {
    return uploadChunk.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::uploadChunk
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:17
* @route '/admin/acara-rutin/unggah-rekaman/chunk'
*/
uploadChunk.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: uploadChunk.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::uploadChunk
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:17
* @route '/admin/acara-rutin/unggah-rekaman/chunk'
*/
const uploadChunkForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: uploadChunk.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::uploadChunk
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:17
* @route '/admin/acara-rutin/unggah-rekaman/chunk'
*/
uploadChunkForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: uploadChunk.url(options),
    method: 'post',
})

uploadChunk.form = uploadChunkForm

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::completeUpload
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:42
* @route '/admin/acara-rutin/unggah-rekaman/selesai'
*/
export const completeUpload = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: completeUpload.url(options),
    method: 'post',
})

completeUpload.definition = {
    methods: ["post"],
    url: '/admin/acara-rutin/unggah-rekaman/selesai',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::completeUpload
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:42
* @route '/admin/acara-rutin/unggah-rekaman/selesai'
*/
completeUpload.url = (options?: RouteQueryOptions) => {
    return completeUpload.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::completeUpload
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:42
* @route '/admin/acara-rutin/unggah-rekaman/selesai'
*/
completeUpload.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: completeUpload.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::completeUpload
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:42
* @route '/admin/acara-rutin/unggah-rekaman/selesai'
*/
const completeUploadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: completeUpload.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::completeUpload
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:42
* @route '/admin/acara-rutin/unggah-rekaman/selesai'
*/
completeUploadForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: completeUpload.url(options),
    method: 'post',
})

completeUpload.form = completeUploadForm

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::abortUpload
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:65
* @route '/admin/acara-rutin/unggah-rekaman/batal'
*/
export const abortUpload = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: abortUpload.url(options),
    method: 'delete',
})

abortUpload.definition = {
    methods: ["delete"],
    url: '/admin/acara-rutin/unggah-rekaman/batal',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::abortUpload
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:65
* @route '/admin/acara-rutin/unggah-rekaman/batal'
*/
abortUpload.url = (options?: RouteQueryOptions) => {
    return abortUpload.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::abortUpload
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:65
* @route '/admin/acara-rutin/unggah-rekaman/batal'
*/
abortUpload.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: abortUpload.url(options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::abortUpload
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:65
* @route '/admin/acara-rutin/unggah-rekaman/batal'
*/
const abortUploadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: abortUpload.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\RoutineRecordingUploadController::abortUpload
* @see app/Http/Controllers/Admin/RoutineRecordingUploadController.php:65
* @route '/admin/acara-rutin/unggah-rekaman/batal'
*/
abortUploadForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: abortUpload.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

abortUpload.form = abortUploadForm

const RoutineRecordingUploadController = { uploadChunk, completeUpload, abortUpload }

export default RoutineRecordingUploadController