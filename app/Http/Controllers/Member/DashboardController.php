<?php

namespace App\Http\Controllers\Member;

use App\Enums\ContactMessageStatus;
use App\Enums\ContentStatus;
use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\AuditLog;
use App\Models\BaseK3Document;
use App\Models\ContactMessage;
use App\Models\EducationMaterial;
use App\Models\Faq;
use App\Models\HelpGuide;
use App\Models\Regulation;
use App\Models\RoutineSession;
use App\Models\SkkniStandard;
use App\Models\SniStandard;
use App\Models\User;
use App\Models\UserFavorite;
use App\Support\K3DocumentCatalog;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();

        $favorites = $user->favorites()
            ->with('favoritable')
            ->latest('created_at')
            ->limit(12)
            ->get()
            ->map(static function (UserFavorite $favorite): ?array {
                $doc = $favorite->favoritable;
                if (! $doc instanceof BaseK3Document || ! $doc->isPublished()) {
                    return null;
                }

                $doc->loadMissing('category:id,name,slug');

                return [
                    'id' => $doc->id,
                    'catalog_key' => $doc::catalogKey(),
                    'title' => $doc->title,
                    'slug' => $doc->slug,
                    'detail_url' => $doc->publicShowUrl(),
                    'document_number' => $doc->document_number,
                    'type_label' => $doc::catalogShortLabel(),
                    'year' => $doc->year,
                    'legal_status' => $doc->legal_status->value,
                    'legal_status_label' => $doc->legal_status->label(),
                    'is_internal_only' => $doc->is_internal_only,
                    'category_name' => $doc->category->name,
                ];
            })
            ->filter()
            ->values();

        /** @var Collection<int, BaseK3Document> $internalPool */
        $internalPool = collect();
        foreach (K3DocumentCatalog::allModelClasses() as $modelClass) {
            $internalPool = $internalPool->merge(
                $modelClass::query()
                    ->published()
                    ->where('is_internal_only', true)
                    ->with('category:id,name,slug')
                    ->latest('published_at')
                    ->limit(4)
                    ->get(),
            );
        }

        $internalHighlights = $internalPool
            ->sortByDesc(static fn (BaseK3Document $doc): int => $doc->published_at?->getTimestamp() ?? 0)
            ->take(4)
            ->values()
            ->map(static fn (BaseK3Document $doc): array => [
                'id' => $doc->id,
                'title' => $doc->title,
                'slug' => $doc->slug,
                'detail_url' => $doc->publicShowUrl(),
                'type_label' => $doc::catalogShortLabel(),
                'document_number' => $doc->document_number,
                'year' => $doc->year,
                'category_name' => $doc->category->name,
            ]);

        $upcomingRoutineSessions = RoutineSession::query()
            ->published()
            ->where('session_date', '>=', now()->toDateString())
            ->with(['program:id,name,slug', 'category:id,name'])
            ->orderBy('session_date')
            ->orderBy('start_time')
            ->limit(3)
            ->get()
            ->map(static fn (RoutineSession $session): array => [
                'id' => $session->id,
                'title' => $session->title,
                'slug' => $session->slug,
                'display_label' => $session->displayLabel(),
                'speaker_name' => $session->speaker_name,
                'session_date' => $session->session_date->translatedFormat('d M Y'),
                'start_time' => $session->start_time,
                'location' => $session->location,
                'meeting_url' => $session->meeting_url,
            ]);

        $adminStats = null;
        if ($user->isAdmin()) {
            $publishedRegulations = Regulation::query()->where('status', ContentStatus::Published->value)->count();
            $publishedSni = SniStandard::query()->where('status', ContentStatus::Published->value)->count();
            $publishedSkkni = SkkniStandard::query()->where('status', ContentStatus::Published->value)->count();
            $publishedEducation = EducationMaterial::query()->where('status', ContentStatus::Published->value)->count();

            $draftDocuments = 0;
            foreach (K3DocumentCatalog::repositoryModelClasses() as $modelClass) {
                $draftDocuments += $modelClass::query()->where('status', ContentStatus::Draft->value)->count();
            }

            $adminStats = [
                'pendingUsers' => User::query()->where('status', UserStatus::Pending->value)->count(),
                'activeUsers' => User::query()->where('status', UserStatus::Active->value)->count(),
                'publishedDocuments' => $publishedRegulations + $publishedSni + $publishedSkkni,
                'publishedRegulations' => $publishedRegulations,
                'publishedSni' => $publishedSni,
                'publishedSkkni' => $publishedSkkni,
                'publishedEducationMaterials' => $publishedEducation,
                'draftDocuments' => $draftDocuments,
                'publishedArticles' => Article::query()->where('status', ContentStatus::Published->value)->count(),
                'pendingReviewArticles' => Article::query()->where('status', ContentStatus::PendingReview->value)->count(),
                'routineSessionsCount' => RoutineSession::query()->where('status', ContentStatus::Published->value)->count(),
                'unreadContactMessages' => ContactMessage::query()->where('status', ContactMessageStatus::New->value)->count(),
                'publishedFaqs' => Faq::query()->published()->count(),
                'publishedHelpGuides' => HelpGuide::query()->published()->count(),
                'recentLogs' => AuditLog::query()
                    ->with('user:id,name')
                    ->latest('created_at')
                    ->limit(6)
                    ->get()
                    ->map(static fn (AuditLog $log): array => [
                        'id' => $log->id,
                        'action' => $log->action,
                        'actor' => $log->user->name ?? 'Sistem',
                        'created_at' => $log->created_at?->diffForHumans(),
                    ]),
            ];
        }

        $editorialStats = null;
        if (! $user->isAdmin() && ($user->isWriter() || $user->isReviewer())) {
            $mode = $user->isWriter() && $user->isReviewer()
                ? 'both'
                : ($user->isWriter() ? 'writer' : 'reviewer');

            $writerStats = $user->isWriter() ? [
                'draftCount' => Article::query()->where('created_by', $user->id)->where('status', ContentStatus::Draft->value)->count(),
                'writerPendingReviewCount' => Article::query()->where('created_by', $user->id)->where('status', ContentStatus::PendingReview->value)->count(),
                'writerNeedsRevisionCount' => Article::query()->where('created_by', $user->id)->where('status', ContentStatus::NeedsRevision->value)->count(),
                'publishedCount' => Article::query()->where('created_by', $user->id)->where('status', ContentStatus::Published->value)->count(),
                'revisionArticles' => Article::query()
                    ->where('created_by', $user->id)
                    ->where('status', ContentStatus::NeedsRevision->value)
                    ->with('reviewer:id,name')
                    ->latest('reviewed_at')
                    ->limit(4)
                    ->get()
                    ->map(static fn (Article $art): array => [
                        'id' => $art->id,
                        'title' => $art->title,
                        'type_label' => $art->type->label(),
                        'reviewer_name' => $art->reviewer?->name,
                        'review_notes' => $art->review_notes,
                        'reviewed_at' => $art->reviewed_at?->diffForHumans(),
                    ])
                    ->all(),
            ] : [];

            $reviewerQueueQuery = Article::query()
                ->where('status', ContentStatus::PendingReview->value)
                ->where(static function ($q) use ($user): void {
                    $q->whereNull('created_by')->orWhere('created_by', '!=', $user->id);
                });

            $reviewerStats = $user->isReviewer() ? [
                'pendingReviewCount' => (clone $reviewerQueueQuery)->count(),
                'reviewerNeedsRevisionCount' => Article::query()->where('reviewed_by', $user->id)->where('status', ContentStatus::NeedsRevision->value)->count(),
                'publishedByMeCount' => Article::query()->where('reviewed_by', $user->id)->where('status', ContentStatus::Published->value)->count(),
                'reviewQueue' => (clone $reviewerQueueQuery)
                    ->with('creator:id,name')
                    ->orderBy('submitted_at')
                    ->limit(5)
                    ->get()
                    ->map(static fn (Article $art): array => [
                        'id' => $art->id,
                        'title' => $art->title,
                        'type_label' => $art->type->label(),
                        'author_name' => $art->creator->name ?? 'Penulis K3 Hub',
                        'submitted_at' => $art->submitted_at?->diffForHumans(),
                    ])
                    ->all(),
            ] : [];

            $editorialStats = [
                'mode' => $mode,
                ...$writerStats,
                ...$reviewerStats,
            ];
        }

        $internalDocsCount = 0;
        $publicDocsCount = 0;
        foreach (K3DocumentCatalog::allModelClasses() as $modelClass) {
            $internalDocsCount += $modelClass::query()->published()->where('is_internal_only', true)->count();
            $publicDocsCount += $modelClass::query()->published()->where('is_internal_only', false)->count();
        }

        return Inertia::render('dashboard', [
            'favorites' => $favorites,
            'internalHighlights' => $internalHighlights,
            'upcomingRoutineSessions' => $upcomingRoutineSessions,
            'stats' => [
                'favoritesCount' => $user->favorites()->count(),
                'internalDocsCount' => $internalDocsCount,
                'publicDocsCount' => $publicDocsCount,
                'routineSessionsCount' => RoutineSession::query()->published()->count(),
            ],
            'adminStats' => $adminStats,
            'editorialStats' => $editorialStats,
        ]);
    }
}
