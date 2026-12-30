<?php

namespace App\Http\Controllers\Member;

use App\Enums\RecordingType;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\RoutineSession;
use App\Models\User;
use App\Services\RoutineSessionQueryService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class RoutineEventController extends Controller
{
    public function __construct(
        private RoutineSessionQueryService $sessionQueries,
    ) {}

    public function index(Request $request): Response
    {
        $q = trim((string) $request->string('q'));
        $programSlug = trim((string) $request->string('program'));
        $categorySlug = trim((string) $request->string('category'));
        $year = $request->integer('year');
        $media = trim((string) $request->string('media'));

        $programs = $this->sessionQueries->activePrograms();
        $upcomingSessions = $this->sessionQueries->upcomingSessions(
            canViewInternal: true,
        );

        $categoryIds = Category::familyIdsBySlug($categorySlug);

        $sessions = $this->sessionQueries
            ->filteredSessionsQuery(
                q: $q,
                programSlug: $programSlug,
                categoryIds: $categoryIds,
                year: $year,
                media: $media,
                canViewInternal: true,
            )
            ->orderByDesc('session_date')
            ->orderByDesc('edition_number')
            ->orderByDesc('id')
            ->paginate(9)
            ->withQueryString()
            ->through(fn (RoutineSession $session): array => $this->sessionQueries->serializeSessionCard(
                session: $session,
                canViewInternal: true,
            ));

        $categories = Category::query()
            ->parentsOnly()
            ->get(['id', 'name', 'slug']);

        $years = $this->sessionQueries->availableYears();

        return Inertia::render('member/routine-events/index', [
            'programs' => $programs,
            'upcomingSessions' => $upcomingSessions,
            'sessions' => $sessions,
            'categories' => $categories,
            'years' => $years,
            'timeContext' => $this->sessionQueries->timeContext(),
            'filters' => [
                'q' => $q,
                'program' => $programSlug,
                'category' => $categorySlug,
                'year' => $year > 0 ? (string) $year : '',
                'media' => $media,
            ],
        ]);
    }

    public function show(Request $request, RoutineSession $routineSession): Response
    {
        $user = $request->user();
        $isAdmin = $user instanceof User && $user->isAdmin() && $user->isApproved();

        if (! $routineSession->isPublished() && ! $isAdmin) {
            abort(404);
        }

        $routineSession->load([
            'program:id,name,slug,schedule_day,schedule_time,recurrence,default_location,default_meeting_url',
            'category.parent:id,name,slug',
            'article:id,title,slug,status',
            'educationMaterials' => fn ($query) => $query->with('category:id,name,slug'),
        ]);

        $relatedSessions = $this->sessionQueries->relatedSessions(
            routineSession: $routineSession,
            canViewInternal: true,
        );

        $hasLocalVideo = $this->sessionQueries->hasLocalVideo($routineSession);

        return Inertia::render('member/routine-events/show', [
            'session' => [
                'id' => $routineSession->id,
                'slug' => $routineSession->slug,
                'title' => $routineSession->title,
                'edition_number' => $routineSession->edition_number,
                'display_label' => $routineSession->displayLabel(),
                'speaker_name' => $routineSession->speaker_name,
                'speaker_title' => $routineSession->speaker_title,
                'summary' => $routineSession->summary,
                'cover_image_url' => $routineSession->coverImageUrl(),
                'session_date' => $routineSession->session_date->translatedFormat('l, d F Y'),
                'is_upcoming' => $routineSession->isUpcomingOrOngoing(),
                'start_time' => $routineSession->start_time,
                'end_time' => $routineSession->end_time,
                'location' => $routineSession->location,
                'meeting_url' => $routineSession->meeting_url,
                'status' => $routineSession->status->value,
                'status_label' => $routineSession->status->label(),
                'recording_type' => $routineSession->recording_type->value,
                'recording_type_label' => $routineSession->recording_type->label(),
                'recording_youtube_url' => $routineSession->recording_youtube_url,
                'youtube_embed_url' => $routineSession->youtubeEmbedUrl(),
                'recording_stream_url' => $hasLocalVideo
                    ? route('member.routine-events.recording', $routineSession->slug)
                    : null,
                'recording_file_name' => $routineSession->recording_file_name,
                'recording_file_size_label' => $routineSession->formattedRecordingSize(),
                'program' => [
                    'id' => $routineSession->program->id,
                    'name' => $routineSession->program->name,
                    'slug' => $routineSession->program->slug,
                    'schedule_summary' => $routineSession->program->scheduleSummary(),
                ],
                'category' => $routineSession->category ? [
                    'name' => $routineSession->category->name,
                    'slug' => $routineSession->category->slug,
                ] : null,
                'article' => $routineSession->article ? [
                    'title' => $routineSession->article->title,
                    'slug' => $routineSession->article->slug,
                ] : null,
                'documents' => $this->sessionQueries->serializeSessionMaterials(
                    routineSession: $routineSession,
                    isAdmin: $isAdmin,
                    includeTypeLabel: true,
                ),
            ],
            'relatedSessions' => $relatedSessions,
        ]);
    }

    public function streamRecording(Request $request, RoutineSession $routineSession): StreamedResponse
    {
        $user = $request->user();
        $isAdmin = $user instanceof User && $user->isAdmin() && $user->isApproved();

        if (! $routineSession->isPublished() && ! $isAdmin) {
            abort(404);
        }

        $path = $routineSession->recording_file_path;
        if ($routineSession->recording_type !== RecordingType::File || $path === null) {
            abort(404, 'Rekaman video tidak tersedia.');
        }

        $disk = Storage::disk('local');
        if (! $disk->exists($path)) {
            abort(404, 'Berkas rekaman tidak ditemukan di penyimpanan.');
        }

        $absolutePath = $disk->path($path);
        $fileSize = (int) filesize($absolutePath);
        $mime = $routineSession->recording_file_mime ?: 'video/mp4';

        $start = 0;
        $end = max(0, $fileSize - 1);
        $statusCode = 200;

        $headers = [
            'Content-Type' => $mime,
            'Accept-Ranges' => 'bytes',
            'Cache-Control' => 'private, max-age=3600',
        ];

        $rangeHeader = $request->header('Range');
        if (is_string($rangeHeader) && preg_match('/bytes=(\d*)-(\d*)/i', $rangeHeader, $matches) === 1) {
            $rangeStart = $matches[1];
            $rangeEnd = $matches[2];

            if ($rangeStart === '' && $rangeEnd !== '') {
                $suffixLength = (int) $rangeEnd;
                $start = max(0, $fileSize - $suffixLength);
                $end = max(0, $fileSize - 1);
            } else {
                $start = (int) $rangeStart;
                $end = $rangeEnd !== '' ? min((int) $rangeEnd, $fileSize - 1) : max(0, $fileSize - 1);
            }

            if ($fileSize === 0 || $start > $end || $start >= $fileSize) {
                return response()->stream(
                    static function (): void {},
                    416,
                    ['Content-Range' => "bytes */{$fileSize}"],
                );
            }

            $statusCode = 206;
            $headers['Content-Range'] = "bytes {$start}-{$end}/{$fileSize}";
        }

        $length = $fileSize > 0 ? ($end - $start + 1) : 0;
        $headers['Content-Length'] = (string) $length;

        return response()->stream(function () use ($absolutePath, $start, $length): void {
            if ($length <= 0) {
                return;
            }

            $handle = fopen($absolutePath, 'rb');
            if ($handle === false) {
                return;
            }

            try {
                if ($start > 0) {
                    fseek($handle, $start);
                }

                $remaining = $length;
                $chunkSize = 1048576; // 1 MB per read

                while ($remaining > 0 && ! feof($handle)) {
                    $readLength = min($chunkSize, $remaining);
                    $buffer = fread($handle, $readLength);
                    if ($buffer === false || $buffer === '') {
                        break;
                    }

                    echo $buffer;
                    flush();
                    $remaining -= strlen($buffer);
                }
            } finally {
                fclose($handle);
            }
        }, $statusCode, $headers);
    }
}
