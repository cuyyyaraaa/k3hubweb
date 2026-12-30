<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ContentStatus;
use App\Enums\RecordingType;
use App\Enums\RoutineRecurrence;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveRoutineSessionRequest;
use App\Models\AuditLog;
use App\Models\Category;
use App\Models\EducationMaterial;
use App\Models\RoutineProgram;
use App\Models\RoutineSession;
use App\Models\User;
use App\Services\RichTextSanitizer;
use App\Services\RoutineRecordingStorage;
use App\Services\RoutineSessionSyncService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class RoutineSessionController extends Controller
{
    public function __construct(
        private RoutineRecordingStorage $recordingStorage,
        private RoutineSessionSyncService $syncService,
    ) {}

    public function index(Request $request): Response
    {
        $q = trim((string) $request->string('q'));
        $programId = $request->integer('program');
        $status = trim((string) $request->string('status'));
        $recordingType = trim((string) $request->string('recording_type'));

        $programs = RoutineProgram::query()
            ->withCount('sessions')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get()
            ->map(static fn (RoutineProgram $program): array => [
                'id' => $program->id,
                'name' => $program->name,
                'slug' => $program->slug,
                'description' => $program->description ?? '',
                'schedule_day' => $program->schedule_day ?? '',
                'schedule_time' => $program->schedule_time ?? '',
                'recurrence' => $program->recurrence->value,
                'recurrence_label' => $program->recurrence->label(),
                'schedule_summary' => $program->scheduleSummary(),
                'default_location' => $program->default_location ?? '',
                'default_meeting_url' => $program->default_meeting_url ?? '',
                'is_active' => $program->is_active,
                'sort_order' => $program->sort_order,
                'sessions_count' => $program->sessions_count,
            ]);

        $query = RoutineSession::query()
            ->with(['program:id,name,slug', 'category:id,name', 'article:id,slug', 'educationMaterials:id,file_path']);

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('title', "%{$q}%")
                    ->orWhereLike('speaker_name', "%{$q}%");
            });
        }

        if ($programId > 0) {
            $query->where('routine_program_id', $programId);
        }

        if ($status !== '') {
            $query->where('status', $status);
        }

        if ($recordingType !== '') {
            $query->where('recording_type', $recordingType);
        }

        $sessions = $query
            ->orderByDesc('session_date')
            ->orderByDesc('edition_number')
            ->orderByDesc('id')
            ->paginate(15)
            ->withQueryString()
            ->through(static fn (RoutineSession $session): array => [
                'id' => $session->id,
                'slug' => $session->slug,
                'title' => $session->title,
                'edition_number' => $session->edition_number,
                'display_label' => $session->displayLabel(),
                'program_name' => $session->program->name ?? '-',
                'category_name' => $session->category->name ?? 'Umum',
                'speaker_name' => $session->speaker_name,
                'session_date' => $session->session_date->translatedFormat('d M Y'),
                'status' => $session->status->value,
                'status_label' => $session->status->label(),
                'recording_type' => $session->recording_type->value,
                'recording_type_label' => $session->recording_type->label(),
                'has_recording_file' => $session->hasStoredRecordingFile(),
                'recording_size_label' => $session->hasStoredRecordingFile() ? $session->formattedRecordingSize() : null,
                'has_agenda' => $session->article_id !== null,
                'article_slug' => $session->article?->slug,
                'documents_count' => $session->educationMaterials
                    ->filter(static fn (EducationMaterial $doc): bool => $doc->hasStoredFile())
                    ->count(),
            ]);

        return Inertia::render('admin/routine-events/index', [
            'programs' => $programs,
            'sessions' => $sessions,
            'storageUsage' => $this->recordingStorage->storageUsageSummary(),
            'recurrenceOptions' => RoutineRecurrence::options(),
            'contentStatuses' => ContentStatus::options(),
            'recordingTypes' => RecordingType::options(),
            'filters' => [
                'q' => $q,
                'program' => $programId > 0 ? (string) $programId : '',
                'status' => $status,
                'recording_type' => $recordingType,
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/routine-events/form', [
            'session' => null,
            ...$this->formOptions(),
        ]);
    }

    public function store(SaveRoutineSessionRequest $request): RedirectResponse
    {
        /** @var array<string, mixed> $validated */
        $validated = $request->validated();
        /** @var User $admin */
        $admin = $request->user();

        $program = RoutineProgram::query()->findOrFail((int) $validated['routine_program_id']);
        $status = ContentStatus::from((string) $validated['status']);
        $recordingAttributes = $this->resolveRecordingAttributes($validated, null);
        $coverPath = $this->handleCoverUpload($request->file('cover_image'));

        try {
            $session = DB::transaction(function () use ($validated, $request, $admin, $program, $status, $recordingAttributes, $coverPath): RoutineSession {
                $slugSeed = trim(($program->slug ?? 'acara').'-'.($validated['edition_number'] ?? '').'-'.$validated['title']);

                $session = RoutineSession::query()->create([
                    'routine_program_id' => $program->id,
                    'category_id' => ($validated['category_id'] ?? null) ?: null,
                    'created_by' => $admin->id,
                    'edition_number' => ($validated['edition_number'] ?? null) ?: null,
                    'title' => $validated['title'],
                    'slug' => $this->generateUniqueSlug($slugSeed),
                    'speaker_name' => $validated['speaker_name'] ?? null,
                    'speaker_title' => $validated['speaker_title'] ?? null,
                    'summary' => RichTextSanitizer::sanitize(isset($validated['summary']) ? (string) $validated['summary'] : null),
                    'cover_image' => $coverPath,
                    'session_date' => $validated['session_date'],
                    'start_time' => $validated['start_time'] ?? null,
                    'end_time' => $validated['end_time'] ?? null,
                    'location' => $validated['location'] ?? null,
                    'meeting_url' => ($validated['meeting_url'] ?? null) ?: null,
                    'status' => $status,
                    'published_at' => $status === ContentStatus::Published ? now() : null,
                    ...$recordingAttributes,
                ]);

                $attachedDocIds = array_values(array_unique(array_map('intval', $validated['attached_document_ids'] ?? [])));
                if ($attachedDocIds !== []) {
                    $syncPayload = [];
                    foreach ($attachedDocIds as $docId) {
                        $syncPayload[$docId] = ['created_at' => now()];
                    }
                    $session->educationMaterials()->sync($syncPayload);
                }

                $rawPresentationFiles = $request->file('presentation_files', []);
                /** @var list<UploadedFile> $presentationFiles */
                $presentationFiles = is_array($rawPresentationFiles) ? array_values($rawPresentationFiles) : [];
                /** @var array<int, string|null> $presentationTitles */
                $presentationTitles = $validated['presentation_titles'] ?? [];

                $this->syncService->attachUploadedPresentations(
                    session: $session,
                    files: $presentationFiles,
                    titles: $presentationTitles,
                    isInternalOnly: (bool) ($validated['presentation_is_internal_only'] ?? false),
                    actor: $admin,
                );

                $this->syncService->syncAgendaArticle(
                    session: $session,
                    actor: $admin,
                );

                return $session;
            });
        } catch (Throwable $exception) {
            if ($coverPath !== null) {
                Storage::disk('public')->delete($coverPath);
            }

            throw $exception;
        }

        AuditLog::record(
            action: 'routine_session.created',
            auditable: $session,
            details: ['title' => $session->title, 'program' => $program->name, 'status' => $session->status->value],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Sesi acara rutin berhasil disimpan.']);

        return to_route('admin.routine-events.index');
    }

    public function edit(RoutineSession $routineSession): Response
    {
        $routineSession->load(['educationMaterials:id,title,document_number,is_internal_only,file_path,file_size,slug', 'article:id,slug']);

        return Inertia::render('admin/routine-events/form', [
            'session' => [
                'id' => $routineSession->id,
                'routine_program_id' => $routineSession->routine_program_id,
                'category_id' => $routineSession->category_id ?? '',
                'edition_number' => $routineSession->edition_number ?? '',
                'title' => $routineSession->title,
                'slug' => $routineSession->slug,
                'speaker_name' => $routineSession->speaker_name ?? '',
                'speaker_title' => $routineSession->speaker_title ?? '',
                'summary' => $routineSession->summary ?? '',
                'cover_image_url' => $routineSession->coverImageUrl(),
                'session_date' => $routineSession->session_date->format('Y-m-d'),
                'start_time' => $routineSession->start_time ?? '',
                'end_time' => $routineSession->end_time ?? '',
                'location' => $routineSession->location ?? '',
                'meeting_url' => $routineSession->meeting_url ?? '',
                'recording_type' => $routineSession->recording_type->value,
                'recording_youtube_url' => $routineSession->recording_youtube_url ?? '',
                'has_recording_file' => $routineSession->hasStoredRecordingFile(),
                'recording_file_name' => $routineSession->recording_file_name,
                'recording_file_size_label' => $routineSession->formattedRecordingSize(),
                'status' => $routineSession->status->value,
                'article_slug' => $routineSession->article?->slug,
                'attached_documents' => $routineSession->educationMaterials->map(static fn (EducationMaterial $doc): array => [
                    'id' => $doc->id,
                    'title' => $doc->title,
                    'document_number' => $doc->document_number,
                    'is_internal_only' => $doc->is_internal_only,
                    'slug' => $doc->slug,
                    'detail_url' => $doc->publicShowUrl(),
                    'has_file' => $doc->hasStoredFile(),
                    'file_size_label' => $doc->hasStoredFile() && $doc->file_size !== null ? number_format($doc->file_size / 1024, 0).' KB' : null,
                ])->all(),
            ],
            ...$this->formOptions(),
        ]);
    }

    public function update(SaveRoutineSessionRequest $request, RoutineSession $routineSession): RedirectResponse
    {
        /** @var array<string, mixed> $validated */
        $validated = $request->validated();
        /** @var User $admin */
        $admin = $request->user();

        $status = ContentStatus::from((string) $validated['status']);
        $publishedAt = $routineSession->published_at;
        if ($status === ContentStatus::Published && $publishedAt === null) {
            $publishedAt = now();
        }

        $oldFilePath = $routineSession->recording_file_path;
        $recordingAttributes = $this->resolveRecordingAttributes($validated, $routineSession);

        $oldCoverPath = $routineSession->cover_image;
        $coverPath = $oldCoverPath;
        $uploadedCoverPath = null;

        if ((bool) ($validated['remove_cover'] ?? false)) {
            $coverPath = null;
        }
        if ($request->hasFile('cover_image')) {
            $uploadedCoverPath = $this->handleCoverUpload($request->file('cover_image'));
            $coverPath = $uploadedCoverPath;
        }

        try {
            DB::transaction(function () use ($validated, $request, $admin, $routineSession, $status, $publishedAt, $recordingAttributes, $coverPath): void {
                $routineSession->update([
                    'routine_program_id' => $validated['routine_program_id'],
                    'category_id' => ($validated['category_id'] ?? null) ?: null,
                    'edition_number' => ($validated['edition_number'] ?? null) ?: null,
                    'title' => $validated['title'],
                    'speaker_name' => $validated['speaker_name'] ?? null,
                    'speaker_title' => $validated['speaker_title'] ?? null,
                    'summary' => RichTextSanitizer::sanitize(isset($validated['summary']) ? (string) $validated['summary'] : null),
                    'cover_image' => $coverPath,
                    'session_date' => $validated['session_date'],
                    'start_time' => $validated['start_time'] ?? null,
                    'end_time' => $validated['end_time'] ?? null,
                    'location' => $validated['location'] ?? null,
                    'meeting_url' => ($validated['meeting_url'] ?? null) ?: null,
                    'status' => $status,
                    'published_at' => $publishedAt,
                    ...$recordingAttributes,
                ]);

                $attachedDocIds = array_values(array_unique(array_map('intval', $validated['attached_document_ids'] ?? [])));
                $syncPayload = [];
                foreach ($attachedDocIds as $docId) {
                    $syncPayload[$docId] = ['created_at' => now()];
                }
                $routineSession->educationMaterials()->sync($syncPayload);

                $rawPresentationFiles = $request->file('presentation_files', []);
                /** @var list<UploadedFile> $presentationFiles */
                $presentationFiles = is_array($rawPresentationFiles) ? array_values($rawPresentationFiles) : [];
                /** @var array<int, string|null> $presentationTitles */
                $presentationTitles = $validated['presentation_titles'] ?? [];

                $this->syncService->attachUploadedPresentations(
                    session: $routineSession,
                    files: $presentationFiles,
                    titles: $presentationTitles,
                    isInternalOnly: (bool) ($validated['presentation_is_internal_only'] ?? false),
                    actor: $admin,
                );

                $this->syncService->syncAgendaArticle(
                    session: $routineSession,
                    actor: $admin,
                );
            });
        } catch (Throwable $exception) {
            if ($uploadedCoverPath !== null) {
                Storage::disk('public')->delete($uploadedCoverPath);
            }

            throw $exception;
        }

        // Clean up replaced or removed media files after transaction succeeds
        $newFilePath = $recordingAttributes['recording_file_path'];
        if ($oldFilePath !== null && $oldFilePath !== $newFilePath) {
            $this->recordingStorage->deleteFile($oldFilePath);
        }

        if ($oldCoverPath !== null && $oldCoverPath !== $coverPath) {
            Storage::disk('public')->delete($oldCoverPath);
        }

        AuditLog::record(
            action: 'routine_session.updated',
            auditable: $routineSession,
            details: ['title' => $routineSession->title, 'recording_type' => $routineSession->recording_type->value],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Perubahan sesi acara rutin berhasil disimpan.']);

        return to_route('admin.routine-events.index');
    }

    public function destroy(Request $request, RoutineSession $routineSession): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();
        $deleteLinkedDocuments = $request->boolean('delete_documents');
        $title = $routineSession->title;

        DB::transaction(function () use ($routineSession, $deleteLinkedDocuments, $admin, $title): void {
            $this->syncService->cleanupBeforeSessionDelete($routineSession, $deleteLinkedDocuments);

            AuditLog::record(
                action: 'routine_session.deleted',
                auditable: $routineSession,
                details: ['title' => $title, 'deleted_documents' => $deleteLinkedDocuments],
                actor: $admin,
            );

            $routineSession->delete();
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => "Sesi '{$title}' telah dihapus."]);

        return back();
    }

    /**
     * @param  array<string, mixed>  $validated
     * @return array{
     *     recording_type: string,
     *     recording_youtube_url: string|null,
     *     recording_file_path: string|null,
     *     recording_file_name: string|null,
     *     recording_file_mime: string|null,
     *     recording_file_size: int|null,
     * }
     */
    private function resolveRecordingAttributes(array $validated, ?RoutineSession $existing): array
    {
        $type = RecordingType::from((string) $validated['recording_type']);

        if ($type === RecordingType::Youtube) {
            return [
                'recording_type' => RecordingType::Youtube->value,
                'recording_youtube_url' => trim((string) ($validated['recording_youtube_url'] ?? '')) ?: null,
                'recording_file_path' => null,
                'recording_file_name' => null,
                'recording_file_mime' => null,
                'recording_file_size' => null,
            ];
        }

        if ($type === RecordingType::File) {
            $uploadedPath = trim((string) ($validated['uploaded_recording_path'] ?? ''));

            if ($uploadedPath !== '') {
                return [
                    'recording_type' => RecordingType::File->value,
                    'recording_youtube_url' => null,
                    'recording_file_path' => $uploadedPath,
                    'recording_file_name' => ($validated['uploaded_recording_name'] ?? null) ?: basename($uploadedPath),
                    'recording_file_mime' => ($validated['uploaded_recording_mime'] ?? null) ?: 'video/mp4',
                    'recording_file_size' => isset($validated['uploaded_recording_size']) ? (int) $validated['uploaded_recording_size'] : null,
                ];
            }

            if ($existing instanceof RoutineSession && ! (bool) ($validated['remove_recording_file'] ?? false)) {
                return [
                    'recording_type' => RecordingType::File->value,
                    'recording_youtube_url' => null,
                    'recording_file_path' => $existing->recording_file_path,
                    'recording_file_name' => $existing->recording_file_name,
                    'recording_file_mime' => $existing->recording_file_mime,
                    'recording_file_size' => $existing->recording_file_size,
                ];
            }
        }

        return [
            'recording_type' => RecordingType::None->value,
            'recording_youtube_url' => null,
            'recording_file_path' => null,
            'recording_file_name' => null,
            'recording_file_mime' => null,
            'recording_file_size' => null,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function formOptions(): array
    {
        $programs = RoutineProgram::query()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get()
            ->map(static fn (RoutineProgram $program): array => [
                'id' => $program->id,
                'name' => $program->name,
                'is_active' => $program->is_active,
                'default_location' => $program->default_location ?? '',
                'default_meeting_url' => $program->default_meeting_url ?? '',
                'schedule_summary' => $program->scheduleSummary(),
            ]);

        $categories = Category::query()
            ->with('parent:id,name')
            ->orderByRaw('COALESCE(parent_id, id), sort_order, id')
            ->get()
            ->map(static fn (Category $cat): array => [
                'id' => $cat->id,
                'name' => $cat->parent ? "{$cat->parent->name} — {$cat->name}" : $cat->name,
            ]);

        $existingDocuments = EducationMaterial::query()
            ->whereNotNull('file_path')
            ->where('file_path', '!=', '')
            ->latest('id')
            ->limit(60)
            ->get(['id', 'title', 'document_number', 'is_internal_only', 'file_path'])
            ->filter(static fn (EducationMaterial $doc): bool => $doc->hasStoredFile())
            ->values()
            ->map(static fn (EducationMaterial $doc): array => [
                'id' => $doc->id,
                'title' => $doc->title,
                'document_number' => $doc->document_number,
                'type_label' => EducationMaterial::catalogShortLabel(),
                'is_internal_only' => $doc->is_internal_only,
                'has_file' => true,
            ]);

        return [
            'programs' => $programs,
            'categories' => $categories,
            'existingDocuments' => $existingDocuments,
            'contentStatuses' => ContentStatus::options(),
            'recordingTypes' => array_values(array_filter(
                RecordingType::options(),
                static fn (array $option): bool => config('k3hub.uploads.video_enabled', true)
                    || $option['value'] !== RecordingType::File->value,
            )),
            'storageUsage' => $this->recordingStorage->storageUsageSummary(),
            'maxPdfMb' => (int) round((int) config('k3hub.uploads.pdf_max_kb', 61440) / 1024),
            'maxImageMb' => (int) round((int) config('k3hub.uploads.image_max_kb', 5120) / 1024),
            'maxVideoMb' => (int) round((int) config('k3hub.uploads.video_max_kb', 409600) / 1024),
            'videoChunkMb' => (int) config('k3hub.uploads.video_chunk_mb', 5),
        ];
    }

    private function handleCoverUpload(?UploadedFile $file): ?string
    {
        if (! $file instanceof UploadedFile) {
            return null;
        }

        $path = $file->store('covers', 'public');

        return is_string($path) ? $path : null;
    }

    private function generateUniqueSlug(string $seed): string
    {
        $base = Str::slug($seed) ?: 'sesi-acara-rutin';
        $slug = Str::limit($base, 180, '');
        $counter = 2;

        while (RoutineSession::query()->where('slug', $slug)->exists()) {
            $slug = Str::limit($base, 170, '')."-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
