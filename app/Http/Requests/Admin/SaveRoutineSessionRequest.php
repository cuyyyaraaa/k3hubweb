<?php

namespace App\Http\Requests\Admin;

use App\Enums\ContentStatus;
use App\Enums\RecordingType;
use App\Models\RoutineSession;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class SaveRoutineSessionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $maxPdfKb = (int) config('k3hub.uploads.pdf_max_kb', 61440);
        $maxImageKb = (int) config('k3hub.uploads.image_max_kb', 5120);
        $maxVideoBytes = (int) config('k3hub.uploads.video_max_kb', 409600) * 1024;

        return [
            'routine_program_id' => ['required', 'integer', 'exists:routine_programs,id'],
            'category_id' => ['nullable', 'integer', 'exists:categories,id'],
            'edition_number' => ['nullable', 'integer', 'min:1', 'max:99999'],
            'title' => ['required', 'string', 'max:255'],
            'speaker_name' => ['nullable', 'string', 'max:255'],
            'speaker_title' => ['nullable', 'string', 'max:255'],
            'summary' => ['nullable', 'string', 'max:20000'],
            'cover_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:'.$maxImageKb],
            'remove_cover' => ['boolean'],
            'session_date' => ['required', 'date'],
            'start_time' => ['nullable', 'string', 'max:10'],
            'end_time' => ['nullable', 'string', 'max:10'],
            'location' => ['nullable', 'string', 'max:255'],
            'meeting_url' => ['nullable', 'url:http,https', 'max:500'],
            'recording_type' => ['required', Rule::enum(RecordingType::class)],
            'recording_youtube_url' => ['nullable', 'url:http,https', 'max:500'],
            'uploaded_recording_path' => ['nullable', 'string', 'max:255'],
            'uploaded_recording_name' => ['nullable', 'string', 'max:255'],
            'uploaded_recording_mime' => ['nullable', 'string', 'max:100'],
            'uploaded_recording_size' => ['nullable', 'integer', 'min:1', 'max:'.$maxVideoBytes],
            'remove_recording_file' => ['boolean'],
            'status' => ['required', Rule::in([ContentStatus::Draft->value, ContentStatus::Published->value])],
            'presentation_files' => ['nullable', 'array', 'max:10'],
            'presentation_files.*' => ['file', 'mimes:pdf', 'max:'.$maxPdfKb],
            'presentation_titles' => ['nullable', 'array'],
            'presentation_titles.*' => ['nullable', 'string', 'max:255'],
            'presentation_is_internal_only' => ['boolean'],
            'attached_document_ids' => ['nullable', 'array'],
            'attached_document_ids.*' => ['integer', 'exists:education_materials,id'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $recordingType = (string) $this->input('recording_type');

            if ($recordingType === RecordingType::Youtube->value) {
                $youtubeUrl = trim((string) $this->input('recording_youtube_url'));
                if ($youtubeUrl === '') {
                    $validator->errors()->add('recording_youtube_url', 'Tautan YouTube wajib diisi ketika memilih Link YouTube.');
                } elseif (RoutineSession::extractYoutubeId($youtubeUrl) === null) {
                    $validator->errors()->add('recording_youtube_url', 'Tautan YouTube tidak valid. Gunakan URL youtube.com atau youtu.be yang benar.');
                }
            }

            if ($recordingType === RecordingType::File->value) {
                /** @var RoutineSession|null $existingSession */
                $existingSession = $this->route('routineSession');
                $uploadedPath = trim((string) $this->input('uploaded_recording_path'));
                $removeExisting = $this->boolean('remove_recording_file');

                $hasNewFile = $uploadedPath !== ''
                    && str_starts_with($uploadedPath, 'recordings/')
                    && ! str_contains($uploadedPath, '..')
                    && Storage::disk('local')->exists($uploadedPath);

                $keepsExistingFile = $existingSession instanceof RoutineSession
                    && ! $removeExisting
                    && $existingSession->recording_file_path !== null
                    && Storage::disk('local')->exists($existingSession->recording_file_path);

                if ($uploadedPath !== '' && ! $hasNewFile) {
                    $validator->errors()->add('uploaded_recording_path', 'Berkas rekaman yang diunggah tidak ditemukan. Silakan unggah ulang.');
                } elseif (! $hasNewFile && ! $keepsExistingFile) {
                    $validator->errors()->add('uploaded_recording_path', 'Silakan unggah file video terlebih dahulu atau gunakan Link YouTube.');
                }
            }
        });
    }
}
