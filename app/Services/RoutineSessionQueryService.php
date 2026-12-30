<?php

namespace App\Services;

use App\Enums\ContentStatus;
use App\Enums\RecordingType;
use App\Models\EducationMaterial;
use App\Models\RoutineProgram;
use App\Models\RoutineSession;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

class RoutineSessionQueryService
{
    /**
     * @return Collection<int, array{
     *     id: int,
     *     name: string,
     *     slug: string,
     *     description: string|null,
     *     schedule_summary: string,
     *     default_location: string|null,
     *     default_meeting_url: string|null,
     *     sessions_count: int
     * }>
     */
    public function activePrograms(): Collection
    {
        return RoutineProgram::query()
            ->active()
            ->withCount([
                'sessions as published_sessions_count' => static function (Builder $query): void {
                    $query->where('status', ContentStatus::Published->value);
                },
            ])
            ->get()
            ->map(static fn (RoutineProgram $program): array => [
                'id' => $program->id,
                'name' => $program->name,
                'slug' => $program->slug,
                'description' => $program->description,
                'schedule_summary' => $program->scheduleSummary(),
                'default_location' => $program->default_location,
                'default_meeting_url' => $program->default_meeting_url,
                'sessions_count' => (int) ($program->published_sessions_count ?? 0),
            ]);
    }

    /**
     * @return array{now_label: string, date_label: string, timezone: string}
     */
    public function timeContext(): array
    {
        $now = now();

        return [
            'now_label' => $now->translatedFormat('l, d F Y • H:i').' WIB',
            'date_label' => $now->translatedFormat('l, d F Y'),
            'timezone' => 'WIB (Asia/Jakarta)',
        ];
    }

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function upcomingSessions(
        bool $canViewInternal,
        bool $includeDetailUrl = false,
        string $materialsCountKey = 'documents_count',
    ): Collection {
        $now = now();
        $today = $now->toDateString();

        return RoutineSession::query()
            ->published()
            ->where('session_date', '>=', $today)
            ->with([
                'program:id,name,slug',
                'category:id,name,slug',
                'educationMaterials:id,status,is_internal_only,file_path',
            ])
            ->orderBy('session_date')
            ->orderBy('start_time')
            ->limit(10)
            ->get()
            ->filter(static fn (RoutineSession $session): bool => $session->isUpcomingOrOngoing($now))
            ->take(4)
            ->values()
            ->map(fn (RoutineSession $session): array => $this->serializeSessionCard(
                session: $session,
                canViewInternal: $canViewInternal,
                includeDetailUrl: $includeDetailUrl,
                materialsCountKey: $materialsCountKey,
            ));
    }

    /**
     * @param  list<int>|null  $categoryIds
     * @return Builder<RoutineSession>
     */
    public function filteredSessionsQuery(
        string $q,
        string $programSlug,
        ?array $categoryIds,
        int $year,
        string $media,
        bool $canViewInternal,
    ): Builder {
        $query = RoutineSession::query()
            ->published()
            ->with([
                'program:id,name,slug',
                'category:id,name,slug',
                'educationMaterials:id,status,is_internal_only,file_path',
            ]);

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('title', "%{$q}%")
                    ->orWhereLike('speaker_name', "%{$q}%")
                    ->orWhereLike('summary', "%{$q}%");
            });
        }

        if ($programSlug !== '') {
            $query->whereHas('program', fn (Builder $builder) => $builder->where('slug', $programSlug));
        }

        if ($categoryIds !== null) {
            $query->whereIn('category_id', $categoryIds);
        }

        if ($year > 0) {
            $query->whereYear('session_date', $year);
        }

        if ($media === 'recording') {
            $query->where(static function (Builder $builder): void {
                $builder->where(static function (Builder $yt): void {
                    $yt->where('recording_type', RecordingType::Youtube->value)
                        ->whereNotNull('recording_youtube_url')
                        ->where('recording_youtube_url', '!=', '');
                })->orWhere(static function (Builder $file): void {
                    $file->where('recording_type', RecordingType::File->value)
                        ->whereNotNull('recording_file_path')
                        ->where('recording_file_path', '!=', '');
                });
            });
        } elseif ($media === 'presentation') {
            $query->whereHas('educationMaterials', static function (Builder $builder) use ($canViewInternal): void {
                $builder->where('status', ContentStatus::Published->value)
                    ->whereNotNull('file_path')
                    ->where('file_path', '!=', '');
                if (! $canViewInternal) {
                    $builder->where('is_internal_only', false);
                }
            });
        }

        return $query;
    }

    /**
     * @return Collection<int, int>
     */
    public function availableYears(): Collection
    {
        return RoutineSession::query()
            ->published()
            ->pluck('session_date')
            ->map(static fn (mixed $date): int => $date instanceof CarbonInterface ? $date->year : Carbon::parse((string) $date)->year)
            ->unique()
            ->sortDesc()
            ->values();
    }

    /**
     * @return Collection<int, array<string, mixed>>
     */
    public function relatedSessions(
        RoutineSession $routineSession,
        bool $canViewInternal,
        bool $includeDetailUrl = false,
        string $materialsCountKey = 'documents_count',
    ): Collection {
        return RoutineSession::query()
            ->published()
            ->where('routine_program_id', $routineSession->routine_program_id)
            ->where('id', '!=', $routineSession->id)
            ->with([
                'program:id,name,slug',
                'category:id,name,slug',
                'educationMaterials:id,status,is_internal_only,file_path',
            ])
            ->orderByDesc('session_date')
            ->limit(4)
            ->get()
            ->map(fn (RoutineSession $session): array => $this->serializeSessionCard(
                session: $session,
                canViewInternal: $canViewInternal,
                includeDetailUrl: $includeDetailUrl,
                materialsCountKey: $materialsCountKey,
            ));
    }

    public function hasLocalVideo(RoutineSession $routineSession): bool
    {
        return $routineSession->hasStoredRecordingFile();
    }

    /**
     * @return array<string, mixed>
     */
    public function serializeSessionCard(
        RoutineSession $session,
        bool $canViewInternal,
        bool $includeDetailUrl = false,
        string $materialsCountKey = 'documents_count',
    ): array {
        $visibleMaterialsCount = $session->educationMaterials
            ->filter(static fn (EducationMaterial $mat): bool => $mat->isPublished()
                && ($canViewInternal || ! $mat->is_internal_only)
                && $mat->hasStoredFile())
            ->count();

        $now = now();

        $payload = [
            'id' => $session->id,
            'slug' => $session->slug,
            'title' => $session->title,
            'edition_number' => $session->edition_number,
            'display_label' => $session->displayLabel(),
            'speaker_name' => $session->speaker_name,
            'speaker_title' => $session->speaker_title,
            'summary' => RichTextSanitizer::toPlainText($session->summary) ?: null,
            'cover_image_url' => $session->coverImageUrl(),
            'session_date' => $session->session_date->translatedFormat('d M Y'),
            'session_full_date' => $session->session_date->translatedFormat('l, d M Y'),
            'session_day' => $session->session_date->format('d'),
            'session_month' => $session->session_date->translatedFormat('M'),
            'is_upcoming' => $session->isUpcomingOrOngoing($now),
            'timing_status' => $session->timingStatus($now),
            'relative_time_label' => $session->relativeTimeLabel($now),
            'start_time' => $session->start_time,
            'end_time' => $session->end_time,
            'location' => $session->location,
            'meeting_url' => $session->meeting_url,
            'recording_type' => $session->recording_type->value,
            'recording_type_label' => $session->recording_type->label(),
            'has_recording' => $session->hasAvailableRecording(),
            $materialsCountKey => $visibleMaterialsCount,
            'program' => [
                'name' => $session->program->name,
                'slug' => $session->program->slug,
            ],
            'category' => $session->category ? [
                'name' => $session->category->name,
                'slug' => $session->category->slug,
            ] : null,
        ];

        if ($includeDetailUrl) {
            $payload['detail_url'] = route('edukasi.session.show', $session->slug);
        }

        return $payload;
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function serializeSessionMaterials(
        RoutineSession $routineSession,
        bool $isAdmin,
        bool $includeTypeLabel = false,
    ): array {
        return array_values(
            $routineSession->educationMaterials
                ->filter(static fn (EducationMaterial $doc): bool => ($doc->isPublished() || $isAdmin) && $doc->hasStoredFile())
                ->map(static function (EducationMaterial $doc) use ($includeTypeLabel): array {
                    $item = [
                        'id' => $doc->id,
                        'title' => $doc->title,
                        'slug' => $doc->slug,
                        'detail_url' => $doc->publicShowUrl(),
                        'stream_url' => $doc->publicStreamUrl(),
                        'document_number' => $doc->document_number,
                        'is_internal_only' => $doc->is_internal_only,
                        'has_file' => true,
                        'file_size_label' => $doc->file_size !== null ? number_format($doc->file_size / 1024, 0).' KB' : null,
                        'category_name' => $doc->category->name ?? '',
                    ];

                    if ($includeTypeLabel) {
                        $item['type_label'] = EducationMaterial::catalogShortLabel();
                    }

                    return $item;
                })
                ->all(),
        );
    }
}
