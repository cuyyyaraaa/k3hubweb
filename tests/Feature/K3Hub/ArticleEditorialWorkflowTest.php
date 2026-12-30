<?php

namespace Tests\Feature\K3Hub;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Models\Article;
use App\Models\Category;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ArticleEditorialWorkflowTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_assign_writer_and_reviewer_roles_and_preserves_last_admin(): void
    {
        $admin = User::factory()->admin()->create();
        $user = User::factory()->create();

        $this->assertSame(2, Role::query()->count());
        $this->assertDatabaseMissing('roles', ['name' => 'writer']);
        $this->assertDatabaseMissing('roles', ['name' => 'reviewer']);

        $this->actingAs($admin)
            ->post(route('admin.users.toggle-role', $user), [
                'role' => Role::MEMBER,
                'is_writer' => true,
                'is_reviewer' => false,
            ])
            ->assertRedirect();

        $user->refresh();
        $this->assertSame(Role::MEMBER, $user->role?->name);
        $this->assertTrue($user->is_writer);
        $this->assertFalse($user->is_reviewer);
        $this->assertTrue($user->isWriter());
        $this->assertFalse($user->isReviewer());

        $this->actingAs($admin)
            ->post(route('admin.users.toggle-role', $user), [
                'role' => Role::MEMBER,
                'is_writer' => true,
                'is_reviewer' => true,
            ])
            ->assertRedirect();

        $user->refresh();
        $this->assertSame(Role::MEMBER, $user->role?->name);
        $this->assertTrue($user->isWriter());
        $this->assertTrue($user->isReviewer());

        // Promoting to Admin resets web editorial flags
        $this->actingAs($admin)
            ->post(route('admin.users.toggle-role', $user), [
                'role' => Role::ADMIN,
                'is_writer' => true,
                'is_reviewer' => true,
            ])
            ->assertRedirect();

        $user->refresh();
        $this->assertSame(Role::ADMIN, $user->role?->name);
        $this->assertFalse($user->is_writer);
        $this->assertFalse($user->is_reviewer);

        // Self-change rejected
        $this->actingAs($admin)
            ->post(route('admin.users.toggle-role', $admin), [
                'role' => Role::MEMBER,
                'is_writer' => false,
                'is_reviewer' => false,
            ])
            ->assertRedirect();

        $this->assertSame(Role::ADMIN, $admin->fresh()?->role?->name);

        $this->assertDatabaseHas('audit_logs', [
            'action' => 'user.role_updated',
            'auditable_type' => User::class,
            'auditable_id' => $user->id,
        ]);
    }

    public function test_member_cannot_access_editorial_or_admin_article_routes(): void
    {
        $member = User::factory()->create();
        $article = Article::factory()->pendingReview()->create();

        $this->actingAs($member)->get(route('admin.articles.index'))->assertForbidden();
        $this->actingAs($member)->get(route('admin.articles.create'))->assertForbidden();
        $this->actingAs($member)->post(route('admin.articles.store'), [])->assertForbidden();
        $this->actingAs($member)->get(route('admin.articles.review', $article))->assertForbidden();
        $this->actingAs($member)->post(route('admin.articles.approve', $article))->assertForbidden();
        $this->actingAs($member)->post(route('admin.articles.request-revision', $article), [])->assertForbidden();
    }

    public function test_writer_cannot_access_admin_only_modules_or_self_publish(): void
    {
        $writer = User::factory()->writer()->create();
        $category = Category::factory()->create();

        // Blocked from non-article admin modules
        $this->actingAs($writer)->get(route('admin.users.index'))->assertForbidden();
        $this->actingAs($writer)->get(route('admin.regulations.index'))->assertForbidden();
        $this->actingAs($writer)->get(route('admin.sni-standards.index'))->assertForbidden();
        $this->actingAs($writer)->get(route('admin.skkni-standards.index'))->assertForbidden();
        $this->actingAs($writer)->get(route('admin.faqs.index'))->assertForbidden();

        // Cannot submit status=published directly
        $this->actingAs($writer)
            ->post(route('admin.articles.store'), [
                'title' => 'Percobaan Terbit Langsung',
                'type' => ArticleType::News->value,
                'category_id' => $category->id,
                'content' => '<p>Konten berita.</p>',
                'status' => ContentStatus::Published->value,
            ])
            ->assertSessionHasErrors(['status']);

        $this->assertDatabaseMissing('articles', ['title' => 'Percobaan Terbit Langsung']);
    }

    public function test_writer_ownership_and_status_edit_guards(): void
    {
        $writerA = User::factory()->writer()->create();
        $writerB = User::factory()->writer()->create();
        $category = Category::factory()->create();

        $ownDraft = Article::factory()->draft()->create([
            'created_by' => $writerA->id,
            'category_id' => $category->id,
        ]);
        $ownPending = Article::factory()->pendingReview()->create([
            'created_by' => $writerA->id,
            'category_id' => $category->id,
        ]);
        $ownPublished = Article::factory()->published()->create([
            'created_by' => $writerA->id,
            'category_id' => $category->id,
        ]);
        $otherDraft = Article::factory()->draft()->create([
            'created_by' => $writerB->id,
            'category_id' => $category->id,
        ]);

        // Writer A can edit own draft
        $this->actingAs($writerA)->get(route('admin.articles.edit', $ownDraft))->assertOk();

        // Writer A cannot edit or delete own pending_review / published, or Writer B's draft
        $this->actingAs($writerA)->get(route('admin.articles.edit', $ownPending))->assertForbidden();
        $this->actingAs($writerA)->get(route('admin.articles.edit', $ownPublished))->assertForbidden();
        $this->actingAs($writerA)->get(route('admin.articles.edit', $otherDraft))->assertForbidden();
        $this->actingAs($writerA)->delete(route('admin.articles.destroy', $ownPending))->assertForbidden();
        $this->actingAs($writerA)->delete(route('admin.articles.destroy', $otherDraft))->assertForbidden();

        // Writer index only lists Writer A's articles
        $this->actingAs($writerA)
            ->get(route('admin.articles.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/articles/index')
                ->has('articles.data', 3)
            );
    }

    public function test_reviewer_cannot_create_edit_or_delete_articles(): void
    {
        $reviewer = User::factory()->reviewer()->create();
        $article = Article::factory()->pendingReview()->create();

        $this->actingAs($reviewer)->get(route('admin.articles.create'))->assertForbidden();
        $this->actingAs($reviewer)->post(route('admin.articles.store'), [])->assertForbidden();
        $this->actingAs($reviewer)->get(route('admin.articles.edit', $article))->assertForbidden();
        $this->actingAs($reviewer)->put(route('admin.articles.update', $article), [])->assertForbidden();
        $this->actingAs($reviewer)->delete(route('admin.articles.destroy', $article))->assertForbidden();
        $this->actingAs($reviewer)->get(route('admin.users.index'))->assertForbidden();
    }

    public function test_full_writer_to_reviewer_revision_and_publish_workflow(): void
    {
        $writer = User::factory()->writer()->create();
        $reviewer = User::factory()->reviewer()->create();
        $category = Category::factory()->create();

        // 1. Writer creates a draft agenda
        $this->actingAs($writer)
            ->post(route('admin.articles.store'), [
                'title' => 'Sosialisasi K3 Nasional 2026',
                'type' => ArticleType::Agenda->value,
                'category_id' => $category->id,
                'content' => '<p>Draf awal sosialisasi K3.</p>',
                'event_date' => '2026-12-28',
                'location' => 'Jakarta',
                'status' => ContentStatus::Draft->value,
            ])
            ->assertRedirect(route('admin.articles.index'));

        $article = Article::query()->where('title', 'Sosialisasi K3 Nasional 2026')->firstOrFail();
        $this->assertSame(ContentStatus::Draft, $article->status);

        // Public guest & Member get 404 for unpublished article; Writer & Reviewer can preview
        auth()->logout();
        $this->get(route('artikel.show', $article->slug))->assertNotFound();
        $member = User::factory()->create();
        $this->actingAs($member)->get(route('artikel.show', $article->slug))->assertNotFound();
        $this->actingAs($writer)->get(route('artikel.show', $article->slug))->assertOk();
        $this->actingAs($reviewer)->get(route('artikel.show', $article->slug))->assertOk();

        // 2. Writer submits for review
        $this->actingAs($writer)
            ->post(route('admin.articles.submit-review', $article))
            ->assertRedirect();

        $article->refresh();
        $this->assertSame(ContentStatus::PendingReview, $article->status);
        $this->assertNotNull($article->submitted_at);

        // Writer cannot approve or request revision themselves
        $this->actingAs($writer)->post(route('admin.articles.approve', $article))->assertForbidden();
        $this->actingAs($writer)->post(route('admin.articles.request-revision', $article), [
            'review_notes' => 'Coba-coba review sendiri',
        ])->assertForbidden();

        // 3. Reviewer opens review page
        $this->actingAs($reviewer)
            ->get(route('admin.articles.review', $article))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/articles/review')
                ->where('canDecide', true)
                ->where('canEdit', false)
            );

        // Reviewer cannot request revision without valid notes
        $this->actingAs($reviewer)
            ->post(route('admin.articles.request-revision', $article), [
                'review_notes' => 'pendek',
            ])
            ->assertSessionHasErrors(['review_notes']);

        // 4. Reviewer requests revision with proper notes
        $this->actingAs($reviewer)
            ->post(route('admin.articles.request-revision', $article), [
                'review_notes' => 'Mohon tambahkan rincian jam pelaksanaan dan narasumber kegiatan.',
            ])
            ->assertRedirect(route('admin.articles.index'));

        $article->refresh();
        $this->assertSame(ContentStatus::NeedsRevision, $article->status);
        $this->assertSame($reviewer->id, $article->reviewed_by);
        $this->assertNotNull($article->reviewed_at);
        $this->assertSame('Mohon tambahkan rincian jam pelaksanaan dan narasumber kegiatan.', $article->review_notes);

        // 5. Writer edits the needs_revision article and resubmits for review
        $this->actingAs($writer)
            ->put(route('admin.articles.update', $article), [
                'title' => 'Sosialisasi K3 Nasional 2026 (Revisi)',
                'type' => ArticleType::Agenda->value,
                'category_id' => $category->id,
                'content' => '<p>Konten lengkap pukul 09.00 WIB bersama narasumber Kemnaker.</p>',
                'event_date' => '2026-12-28',
                'location' => 'Gedung Kemnaker RI',
                'status' => ContentStatus::PendingReview->value,
            ])
            ->assertRedirect(route('admin.articles.index'));

        $article->refresh();
        $this->assertSame(ContentStatus::PendingReview, $article->status);

        // 6. Reviewer approves and publishes directly
        $this->actingAs($reviewer)
            ->post(route('admin.articles.approve', $article), [
                'review_notes' => 'Sudah lengkap dan layak terbit.',
            ])
            ->assertRedirect(route('admin.articles.index'));

        $article->refresh();
        $this->assertSame(ContentStatus::Published, $article->status);
        $this->assertNotNull($article->published_at);
        $this->assertSame($reviewer->id, $article->reviewed_by);

        // Public can now access the published article
        $this->get(route('artikel.show', $article->slug))->assertOk();

        $this->assertDatabaseHas('audit_logs', [
            'action' => 'article.revision_requested',
            'auditable_id' => $article->id,
        ]);
        $this->assertDatabaseHas('audit_logs', [
            'action' => 'article.approved_published',
            'auditable_id' => $article->id,
        ]);
    }

    public function test_dashboard_provides_editorial_stats_for_writer_and_reviewer(): void
    {
        $writer = User::factory()->writer()->create();
        $reviewer = User::factory()->reviewer()->create();
        $dualUser = User::factory()->writerAndReviewer()->create();

        Article::factory()->needsRevision('Perbaiki judul berita.')->create(['created_by' => $writer->id]);
        Article::factory()->pendingReview()->create(['created_by' => $writer->id]);

        Article::factory()->needsRevision('Perbaiki lampiran regulasi.')->create(['created_by' => $dualUser->id]);
        $dualOwnPending = Article::factory()->pendingReview()->create(['created_by' => $dualUser->id]);

        $this->actingAs($writer)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->where('editorialStats.mode', 'writer')
                ->where('editorialStats.writerNeedsRevisionCount', 1)
                ->where('editorialStats.writerPendingReviewCount', 1)
            );

        $this->actingAs($reviewer)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->where('editorialStats.mode', 'reviewer')
                ->where('editorialStats.pendingReviewCount', 2)
                ->has('editorialStats.reviewQueue', 2)
            );

        $this->actingAs($dualUser)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->where('editorialStats.mode', 'both')
                ->where('editorialStats.writerNeedsRevisionCount', 1)
                ->where('editorialStats.writerPendingReviewCount', 1)
                ->where('editorialStats.pendingReviewCount', 1)
                ->has('editorialStats.reviewQueue', 1)
                ->where('editorialStats.reviewQueue.0.id', fn (int $id) => $id !== $dualOwnPending->id)
            );
    }

    public function test_dual_role_writer_and_reviewer_cannot_review_own_article_but_can_review_others(): void
    {
        $dualUser = User::factory()->writerAndReviewer()->create();
        $otherWriter = User::factory()->writer()->create();

        $ownArticle = Article::factory()->pendingReview()->create(['created_by' => $dualUser->id]);
        $otherArticleForRevision = Article::factory()->pendingReview()->create(['created_by' => $otherWriter->id]);
        $otherArticleForApprove = Article::factory()->pendingReview()->create(['created_by' => $otherWriter->id]);

        // Own article: can preview review screen, cannot decide
        $this->actingAs($dualUser)
            ->get(route('admin.articles.review', $ownArticle))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/articles/review')
                ->where('isOwnArticle', true)
                ->where('canDecide', false)
            );

        $this->actingAs($dualUser)
            ->post(route('admin.articles.approve', $ownArticle))
            ->assertForbidden();

        $this->actingAs($dualUser)
            ->post(route('admin.articles.request-revision', $ownArticle), [
                'review_notes' => 'Mencoba meminta revisi naskah buatan sendiri.',
            ])
            ->assertForbidden();

        // Other author's article: can decide (request revision & approve)
        $this->actingAs($dualUser)
            ->get(route('admin.articles.review', $otherArticleForRevision))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/articles/review')
                ->where('isOwnArticle', false)
                ->where('canDecide', true)
            );

        $this->actingAs($dualUser)
            ->post(route('admin.articles.request-revision', $otherArticleForRevision), [
                'review_notes' => 'Mohon lengkapi rujukan regulasi K3 pada paragraf kedua.',
            ])
            ->assertRedirect();

        $this->assertSame(ContentStatus::NeedsRevision, $otherArticleForRevision->fresh()?->status);

        $this->actingAs($dualUser)
            ->post(route('admin.articles.approve', $otherArticleForApprove))
            ->assertRedirect();

        $this->assertSame(ContentStatus::Published, $otherArticleForApprove->fresh()?->status);
    }
}
