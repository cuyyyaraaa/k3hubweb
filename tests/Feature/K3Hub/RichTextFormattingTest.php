<?php

namespace Tests\Feature\K3Hub;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use App\Enums\RecordingType;
use App\Models\Article;
use App\Models\Category;
use App\Models\Regulation;
use App\Models\RoutineProgram;
use App\Models\RoutineSession;
use App\Models\User;
use App\Services\RichTextSanitizer;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RichTextFormattingTest extends TestCase
{
    use RefreshDatabase;

    public function test_sanitizer_preserves_alignment_lists_basic_formatting_and_safe_links(): void
    {
        $dirty = '<p style="text-align: justify; color: red;" onclick="alert(1)">Paragraf <strong>tebal</strong>, <em>miring</em>, dan <u>garis bawah</u>.</p>'
            .'<p align="center">Rata tengah dengan <a href="https://kemnaker.go.id" onclick="evil()" class="x">Portal Kemnaker</a> dan <a href="javascript:alert(1)">Link Berbahaya</a>.</p>'
            .'<ul><li style="text-align: right;">Poin satu</li></ul>'
            .'<script>alert("xss")</script>';

        $clean = RichTextSanitizer::sanitize($dirty);

        $this->assertNotNull($clean);
        $this->assertStringContainsString('<p style="text-align: justify;">Paragraf <strong>tebal</strong>, <em>miring</em>, dan <u>garis bawah</u>.</p>', $clean);
        $this->assertStringContainsString('<p style="text-align: center;">', $clean);
        $this->assertStringContainsString('<a href="https://kemnaker.go.id" target="_blank" rel="noopener noreferrer">Portal Kemnaker</a>', $clean);
        $this->assertStringContainsString('<li style="text-align: right;">Poin satu</li>', $clean);
        $this->assertStringNotContainsString('<script', $clean);
        $this->assertStringNotContainsString('onclick', $clean);
        $this->assertStringNotContainsString('javascript:', $clean);
        $this->assertStringNotContainsString('color: red', $clean);
        $this->assertStringContainsString('Link Berbahaya', $clean);

        $plain = RichTextSanitizer::toPlainText($clean);
        $this->assertStringNotContainsString('<', $plain);
        $this->assertStringContainsString('Paragraf tebal, miring, dan garis bawah. Rata tengah', $plain);
    }

    public function test_rich_text_is_sanitized_on_save_and_stripped_on_card_previews(): void
    {
        $admin = User::factory()->admin()->create();
        $member = User::factory()->create();
        $category = Category::factory()->create();
        $program = RoutineProgram::factory()->create();

        // 1. Article (content)
        $this->actingAs($admin)
            ->post(route('admin.articles.store'), [
                'title' => 'Artikel Dengan Format Paragraf',
                'type' => ArticleType::News->value,
                'category_id' => $category->id,
                'content' => '<p style="text-align: justify;">Isi berita <strong>penting</strong> dengan <a href="https://kemnaker.go.id">tautan resmi</a>.</p><script>bad()</script>',
                'status' => ContentStatus::Published->value,
            ])
            ->assertRedirect(route('admin.articles.index'));

        $article = Article::query()->where('title', 'Artikel Dengan Format Paragraf')->firstOrFail();
        $this->assertStringNotContainsString('<script', $article->content);
        $this->assertStringContainsString('style="text-align: justify;"', $article->content);
        $this->assertStringContainsString('target="_blank" rel="noopener noreferrer"', $article->content);

        // 2. Regulation (abstract)
        $this->actingAs($admin)
            ->post(route('admin.regulations.store'), [
                'title' => 'Dokumen Dengan Abstrak Rich Text',
                'category_id' => $category->id,
                'legal_status' => DocumentLegalStatus::Berlaku->value,
                'abstract' => '<p style="text-align: justify;">Abstrak resmi regulasi <a href="https://temank3.kemnaker.go.id">TemanK3</a>.</p><iframe src="https://evil.test"></iframe>',
                'status' => ContentStatus::Published->value,
            ])
            ->assertRedirect(route('admin.regulations.index'));

        $document = Regulation::query()->where('title', 'Dokumen Dengan Abstrak Rich Text')->firstOrFail();
        $this->assertNotNull($document->abstract);
        $this->assertStringNotContainsString('<iframe', $document->abstract);
        $this->assertStringContainsString('style="text-align: justify;"', $document->abstract);

        // Card preview on /regulasi-k3 strips HTML tags cleanly
        $this->get(route('regulasi.index'))
            ->assertOk()
            ->assertSee('Abstrak resmi regulasi TemanK3.')
            ->assertDontSee('style=\"text-align: justify;\"', false);

        // 3. Routine Session (summary) + synced Agenda Article
        $this->actingAs($admin)
            ->post(route('admin.routine-events.store'), [
                'routine_program_id' => $program->id,
                'category_id' => $category->id,
                'edition_number' => 95,
                'title' => 'Sesi Ringkasan Rich Text',
                'summary' => '<p style="text-align: justify;">Ringkasan materi <u>edukasi</u> dengan <a href="https://kemnaker.go.id">panduan</a>.</p>',
                'session_date' => now()->addDays(2)->toDateString(),
                'recording_type' => RecordingType::None->value,
                'status' => ContentStatus::Published->value,
            ])
            ->assertRedirect(route('admin.routine-events.index'));

        $session = RoutineSession::query()->where('edition_number', 95)->firstOrFail();
        $this->assertNotNull($session->summary);
        $this->assertStringContainsString('style="text-align: justify;"', $session->summary);

        $syncedAgenda = Article::query()->findOrFail($session->article_id);
        $this->assertSame('Ringkasan materi edukasi dengan panduan.', $syncedAgenda->excerpt);
        $this->assertStringContainsString('style="text-align: justify;"', $syncedAgenda->content);

        // Card preview on /acara-rutin strips HTML tags cleanly
        $this->actingAs($member)
            ->get(route('member.routine-events.index'))
            ->assertOk()
            ->assertSee('Ringkasan materi edukasi dengan panduan.');
    }
}
