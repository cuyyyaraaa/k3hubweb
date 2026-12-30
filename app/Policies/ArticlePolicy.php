<?php

namespace App\Policies;

use App\Enums\ContentStatus;
use App\Models\Article;
use App\Models\User;

class ArticlePolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isApproved() && $user->canAccessEditorialPanel();
    }

    public function create(User $user): bool
    {
        return $user->isApproved() && ($user->isAdmin() || $user->isWriter());
    }

    public function update(User $user, Article $article): bool
    {
        if (! $user->isApproved()) {
            return false;
        }

        if ($user->isAdmin()) {
            return true;
        }

        if ($user->isWriter()) {
            return $article->created_by === $user->id
                && in_array($article->status, [ContentStatus::Draft, ContentStatus::NeedsRevision], true);
        }

        return false;
    }

    public function delete(User $user, Article $article): bool
    {
        return $this->update($user, $article);
    }

    public function submitForReview(User $user, Article $article): bool
    {
        if (! $user->isApproved()) {
            return false;
        }

        $isEditableStatus = in_array($article->status, [ContentStatus::Draft, ContentStatus::NeedsRevision], true);
        if (! $isEditableStatus) {
            return false;
        }

        return $user->isAdmin() || ($user->isWriter() && $article->created_by === $user->id);
    }

    public function viewReview(User $user, Article $article): bool
    {
        if (! $user->isApproved()) {
            return false;
        }

        if ($user->isAdmin() || $user->isReviewer()) {
            return true;
        }

        return $user->isWriter() && $article->created_by === $user->id;
    }

    public function decideReview(User $user, Article $article): bool
    {
        if (! $user->isApproved() || $article->status !== ContentStatus::PendingReview) {
            return false;
        }

        if ($user->isAdmin()) {
            return true;
        }

        return $user->isReviewer() && $article->created_by !== $user->id;
    }
}
