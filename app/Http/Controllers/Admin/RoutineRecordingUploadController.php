<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\RoutineRecordingStorage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;

class RoutineRecordingUploadController extends Controller
{
    public function __construct(
        private RoutineRecordingStorage $recordingStorage,
    ) {}

    public function uploadChunk(Request $request): JsonResponse
    {
        abort_unless(
            (bool) config('k3hub.uploads.video_enabled', true),
            422,
            'Unggah video dinonaktifkan di server ini. Gunakan tautan YouTube.',
        );

        /** @var array{upload_id: string, chunk_index: int|string, total_chunks: int|string, chunk: UploadedFile} $validated */
        $validated = $request->validate([
            'upload_id' => ['required', 'string', 'regex:/^[a-zA-Z0-9_-]{8,64}$/'],
            'chunk_index' => ['required', 'integer', 'min:0', 'max:499'],
            'total_chunks' => ['required', 'integer', 'min:1', 'max:500'],
            'chunk' => ['required', 'file', 'max:20480'],
        ]);

        $this->recordingStorage->storeChunk(
            uploadId: $validated['upload_id'],
            chunkIndex: (int) $validated['chunk_index'],
            chunk: $validated['chunk'],
        );

        return response()->json(['ok' => true]);
    }

    public function completeUpload(Request $request): JsonResponse
    {
        /** @var array{upload_id: string, total_chunks: int|string, original_name: string, mime_type?: string|null} $validated */
        $validated = $request->validate([
            'upload_id' => ['required', 'string', 'regex:/^[a-zA-Z0-9_-]{8,64}$/'],
            'total_chunks' => ['required', 'integer', 'min:1', 'max:500'],
            'original_name' => ['required', 'string', 'max:255'],
            'mime_type' => ['nullable', 'string', 'max:100'],
        ]);

        $assembled = $this->recordingStorage->assembleChunks(
            uploadId: $validated['upload_id'],
            totalChunks: (int) $validated['total_chunks'],
            originalName: $validated['original_name'],
            reportedMime: (string) ($validated['mime_type'] ?? ''),
        );

        return response()->json([
            ...$assembled,
            'formatted_size' => $this->recordingStorage->formatBytes($assembled['size']),
        ]);
    }

    public function abortUpload(Request $request): JsonResponse
    {
        /** @var array{upload_id: string} $validated */
        $validated = $request->validate([
            'upload_id' => ['required', 'string', 'regex:/^[a-zA-Z0-9_-]{8,64}$/'],
        ]);

        $this->recordingStorage->abortUpload($validated['upload_id']);

        return response()->json(['ok' => true]);
    }
}
