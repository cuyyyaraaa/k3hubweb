<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\RoutineSession;
use App\Models\User;
use App\Services\RoutineSessionQueryService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EdukasiK3Controller extends Controller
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

        $authUser = $request->user();
        $viewer = $authUser instanceof User ? $authUser : null;
        $canViewInternal = $viewer instanceof User && $viewer->isApproved();

        $programs = $this->sessionQueries->activePrograms();
        $upcomingSessions = $this->sessionQueries->upcomingSessions(
            canViewInternal: $canViewInternal,
            includeDetailUrl: true,
            materialsCountKey: 'materials_count',
        );

        $selectedCategoryIds = Category::familyIdsBySlug($categorySlug);

        $sessions = $this->sessionQueries
            ->filteredSessionsQuery(
                q: $q,
                programSlug: $programSlug,
                categoryIds: $selectedCategoryIds,
                year: $year,
                media: $media,
                canViewInternal: $canViewInternal,
            )
            ->orderByDesc('session_date')
            ->orderByDesc('edition_number')
            ->paginate(9, ['*'], 'sesi_page')
            ->withQueryString()
            ->through(fn (RoutineSession $session): array => $this->sessionQueries->serializeSessionCard(
                session: $session,
                canViewInternal: $canViewInternal,
                includeDetailUrl: true,
                materialsCountKey: 'materials_count',
            ));

        $categories = Category::query()
            ->parentsOnly()
            ->get(['id', 'name', 'slug']);

        $years = $this->sessionQueries->availableYears();

        return Inertia::render('pembinaan/edukasi-k3', [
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

    public function showSession(Request $request, RoutineSession $routineSession): Response
    {
        $user = $request->user();
        $viewer = $user instanceof User ? $user : null;
        $canViewInternal = $viewer instanceof User && $viewer->isApproved();
        $isAdmin = $canViewInternal && $viewer->isAdmin();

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
            canViewInternal: $canViewInternal,
            includeDetailUrl: true,
            materialsCountKey: 'materials_count',
        );

        $hasLocalVideo = $this->sessionQueries->hasLocalVideo($routineSession);

        return Inertia::render('pembinaan/edukasi-sesi-show', [
            'canViewInternal' => $canViewInternal,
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
                'recording_type' => $routineSession->recording_type->value,
                'recording_type_label' => $routineSession->recording_type->label(),
                'recording_youtube_url' => $routineSession->recording_youtube_url,
                'youtube_embed_url' => $routineSession->youtubeEmbedUrl(),
                'has_local_recording' => $hasLocalVideo,
                'recording_stream_url' => $hasLocalVideo && $canViewInternal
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
                'materials' => $this->sessionQueries->serializeSessionMaterials(
                    routineSession: $routineSession,
                    isAdmin: $isAdmin,
                ),
            ],
            'relatedSessions' => $relatedSessions,
        ]);
    }
}
