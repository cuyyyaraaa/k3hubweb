<?php

namespace Tests\Feature\K3Hub;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Models\Article;
use App\Models\EducationMaterial;
use App\Models\Regulation;
use App\Models\RoutineSession;
use App\Models\SkkniStandard;
use App\Models\SniStandard;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicPortalTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_home_renders_complete_k3hub_shared_props(): void
    {
        $this->seed();

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('home')
                ->where('k3hub.brand', 'K3 Hub')
                ->where('k3hub.directorate', 'Direktorat Pengujian Promosi dan Pengendalian Keselamatan dan Kesehatan Kerja')
                ->where('k3hub.ministry', 'Kementerian Ketenagakerjaan Republik Indonesia')
                ->where('k3hub.contact.call_center', '1500630')
                ->where('k3hub.contact.maps_embed_label', 'Kemnaker RI — Gatot Subroto')
                ->has('k3hub.externalLinks.temank3.url')
                ->has('k3hub.externalLinks.bsn_sni.url')
                ->has('k3hub.externalLinks.kemnaker.url')
                ->has('k3hub.socialLinks.instagram')
                ->has('bidangList', 4)
                ->has('latestDocuments')
            );
    }

    public function test_public_document_article_about_and_sitemap_routes_render(): void
    {
        $this->seed();

        $regulation = Regulation::query()->published()->firstOrFail();
        $sni = SniStandard::query()->published()->firstOrFail();
        $skkni = SkkniStandard::query()->published()->firstOrFail();
        $educationMaterial = EducationMaterial::query()->published()->firstOrFail();
        $session = RoutineSession::query()->published()->firstOrFail();
        $article = Article::query()->published()->firstOrFail();

        $this->get(route('regulasi.index'))->assertOk();
        $this->get(route('regulasi.show', $regulation->slug))->assertOk();
        $this->get(route('sni.index'))->assertOk();
        $this->get(route('sni.show', $sni->slug))->assertOk();
        $this->get(route('skkni.index'))->assertOk();
        $this->get(route('skkni.show', $skkni->slug))->assertOk();
        $this->get(route('sop-layanan'))->assertOk();
        $this->get(route('jejaring-k3'))->assertOk();
        $this->get(route('pembinaan.p2hivaids'))->assertOk();
        $this->get(route('pembinaan.kie-k3'))->assertOk();
        $this->get(route('edukasi.index'))->assertOk();
        $this->get(route('edukasi.session.show', $session->slug))->assertOk();
        $this->get(route('edukasi.material.show', $educationMaterial->slug))->assertOk();
        $this->get(route('artikel.index'))->assertOk();
        $this->get(route('artikel.show', $article->slug))->assertOk();
        $this->get(route('tentang'))->assertOk();
        $this->get(route('struktur-organisasi'))->assertOk();
        $this->get(route('hubungi-kami'))->assertOk();
        $this->get(route('bantuan'))->assertOk();
        $this->get(route('faq'))->assertOk();

        // Legacy compatibility redirects
        $this->get(route('dokumen.index'))->assertRedirect(route('regulasi.index'));
        $this->get(route('dokumen.index', ['type' => 'sni']))->assertRedirect(route('sni.index'));
        $this->get(route('dokumen.index', ['type' => 'skkni']))->assertRedirect(route('skkni.index'));
        $this->get(route('dokumen.index', ['type' => 'edukasi']))->assertRedirect(route('edukasi.index'));
        $this->get(route('dokumen.show', $regulation->slug))->assertRedirect(route('regulasi.show', $regulation->slug));

        $this->get(route('sitemap'))
            ->assertOk()
            ->assertHeader('Content-Type', 'application/xml')
            ->assertSee($regulation->slug, false)
            ->assertSee($sni->slug, false)
            ->assertSee($skkni->slug, false)
            ->assertSee($educationMaterial->slug, false)
            ->assertSee($session->slug, false)
            ->assertSee($article->slug, false)
            ->assertSee(route('sop-layanan'), false)
            ->assertSee(route('jejaring-k3'), false)
            ->assertSee(route('pembinaan.p2hivaids'), false)
            ->assertSee(route('pembinaan.kie-k3'), false)
            ->assertSee(route('edukasi.index'), false)
            ->assertSee(route('hubungi-kami'), false)
            ->assertSee(route('bantuan'), false)
            ->assertSee(route('faq'), false)
            ->assertDontSee('/struktur-organisasi/keselamatan-kerja', false);
    }

    public function test_newsflash_shares_five_most_recently_added_published_news_titles(): void
    {
        $olderNews = Article::factory()->create([
            'title' => 'Berita Lama K3',
            'type' => ArticleType::News,
            'status' => ContentStatus::Published,
            'created_at' => now()->subDays(10),
        ]);

        $recentNews = [];
        for ($i = 1; $i <= 5; $i++) {
            $recentNews[] = Article::factory()->create([
                'title' => "Berita Terbaru {$i}",
                'type' => ArticleType::News,
                'status' => ContentStatus::Published,
                'created_at' => now()->subMinutes(10 - $i),
            ]);
        }

        Article::factory()->create([
            'title' => 'Berita Draft Tidak Muncul',
            'type' => ArticleType::News,
            'status' => ContentStatus::Draft,
            'created_at' => now()->addMinute(),
        ]);

        Article::factory()->create([
            'title' => 'Agenda Tidak Muncul di Newsflash',
            'type' => ArticleType::Agenda,
            'status' => ContentStatus::Published,
            'created_at' => now()->addMinutes(2),
        ]);

        Article::factory()->create([
            'title' => 'Lesson Learned Tidak Muncul di Newsflash',
            'type' => ArticleType::LessonLearned,
            'status' => ContentStatus::Published,
            'created_at' => now()->addMinutes(3),
        ]);

        $expectedTitles = [
            $recentNews[4]->title,
            $recentNews[3]->title,
            $recentNews[2]->title,
            $recentNews[1]->title,
            $recentNews[0]->title,
        ];

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('newsflash', 5)
                ->where('newsflash.0.title', $expectedTitles[0])
                ->where('newsflash.1.title', $expectedTitles[1])
                ->where('newsflash.2.title', $expectedTitles[2])
                ->where('newsflash.3.title', $expectedTitles[3])
                ->where('newsflash.4.title', $expectedTitles[4])
                ->where('newsflash.0.slug', $recentNews[4]->slug)
                ->missing($olderNews->title)
            );
    }
}
