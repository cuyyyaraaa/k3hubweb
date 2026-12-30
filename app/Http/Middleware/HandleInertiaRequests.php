<?php

namespace App\Http\Middleware;

use App\Enums\ArticleType;
use App\Enums\ContactMessageStatus;
use App\Enums\ContentStatus;
use App\Enums\UserStatus;
use App\Models\Article;
use App\Models\ContactMessage;
use App\Models\User;
use App\Support\FeatureCatalog;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();
        if ($user instanceof User) {
            $user->loadMissing('role');
        }

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $user instanceof User ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'identity_number' => $user->identity_number,
                    'unit_kerja' => $user->unit_kerja,
                    'status' => $user->status->value,
                    'status_label' => $user->status->label(),
                    'status_reason' => $user->status_reason,
                    'approved_at' => $user->approved_at?->toISOString(),
                    'role' => $user->role?->name,
                    'role_label' => $user->role?->label,
                    'is_admin' => $user->isAdmin(),
                    'is_writer' => $user->isWriter(),
                    'is_reviewer' => $user->isReviewer(),
                    'can_access_editorial' => $user->canAccessEditorialPanel(),
                    'is_approved' => $user->isApproved(),
                    'two_factor_enabled' => $user->two_factor_confirmed_at !== null,
                    'created_at' => $user->created_at?->toISOString() ?? '',
                    'updated_at' => $user->updated_at?->toISOString() ?? '',
                ] : null,
            ],
            'k3hub' => [
                'brand' => config('k3hub.brand'),
                'directorate' => config('k3hub.directorate'),
                'ministry' => config('k3hub.ministry'),
                'contact' => config('k3hub.contact'),
                'externalLinks' => config('k3hub.external_links'),
                'socialLinks' => config('k3hub.social_links'),
                'unitKerjaOptions' => config('k3hub.unit_kerja_options'),
                'serviceMenu' => FeatureCatalog::serviceMenu(),
            ],
            'newsflash' => fn (): array => Article::query()
                ->published()
                ->where('type', ArticleType::News->value)
                ->orderByDesc('created_at')
                ->orderByDesc('id')
                ->limit(5)
                ->get(['id', 'title', 'slug'])
                ->map(static fn (Article $article): array => [
                    'id' => $article->id,
                    'title' => $article->title,
                    'slug' => $article->slug,
                ])
                ->all(),
            'pendingUsersCount' => fn (): int => $user instanceof User && $user->isAdmin() && $user->isApproved()
                ? User::query()->where('status', UserStatus::Pending)->count()
                : 0,
            'unreadContactMessagesCount' => fn (): int => $user instanceof User && $user->isAdmin() && $user->isApproved()
                ? ContactMessage::query()->where('status', ContactMessageStatus::New->value)->count()
                : 0,
            'pendingReviewArticlesCount' => fn (): int => $user instanceof User && $user->isApproved() && ($user->isAdmin() || $user->isReviewer())
                ? Article::query()
                    ->where('status', ContentStatus::PendingReview->value)
                    ->when(! $user->isAdmin(), static fn ($q) => $q->where(static function ($sub) use ($user): void {
                        $sub->whereNull('created_by')->orWhere('created_by', '!=', $user->id);
                    }))
                    ->count()
                : 0,
            'needsRevisionArticlesCount' => fn (): int => $user instanceof User && $user->isApproved() && $user->isWriter()
                ? Article::query()->where('created_by', $user->id)->where('status', ContentStatus::NeedsRevision->value)->count()
                : 0,
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
