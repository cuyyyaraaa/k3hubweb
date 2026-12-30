<?php

namespace Tests\Feature\K3Hub;

use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use App\Models\Article;
use App\Models\AuditLog;
use App\Models\Category;
use App\Models\EducationMaterial;
use App\Models\Regulation;
use App\Models\SkkniStandard;
use App\Models\SniStandard;
use App\Models\User;
use App\Models\UserFavorite;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class DocumentGatekeeperTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_portal_pages_render_correctly(): void
    {
        $category = Category::factory()->create(['slug' => 'keselamatan-kerja', 'name' => 'Bidang Keselamatan Kerja']);
        $reg = Regulation::factory()->create(['category_id' => $category->id]);
        $sni = SniStandard::factory()->create(['category_id' => $category->id]);
        $skkni = SkkniStandard::factory()->create(['category_id' => $category->id]);
        $article = Article::factory()->create(['category_id' => $category->id]);

        $this->get(route('home'))->assertOk();
        $this->get(route('regulasi.index'))->assertOk();
        $this->get(route('regulasi.show', $reg->slug))->assertOk();
        $this->get(route('sni.index'))->assertOk();
        $this->get(route('sni.show', $sni->slug))->assertOk();
        $this->get(route('skkni.index'))->assertOk();
        $this->get(route('skkni.show', $skkni->slug))->assertOk();
        $this->get(route('sop-layanan'))->assertOk();
        $this->get(route('jejaring-k3'))->assertOk();
        $this->get(route('pembinaan.p2hivaids'))->assertOk();
        $this->get(route('pembinaan.kie-k3'))->assertOk();
        $this->get(route('edukasi.index'))->assertOk();
        $this->get(route('artikel.index'))->assertOk();
        $this->get(route('artikel.show', $article->slug))->assertOk();
        $this->get(route('tentang'))->assertOk();
        $this->get(route('sitemap'))->assertOk()->assertHeader('Content-Type', 'application/xml');
    }

    public function test_guest_can_preview_public_pdf_inline_without_login(): void
    {
        Storage::fake('local');
        Storage::disk('local')->put('documents/regulasi.pdf', '%PDF-1.4 sample');

        $category = Category::factory()->create();
        $doc = Regulation::factory()->create([
            'category_id' => $category->id,
            'is_internal_only' => false,
            'file_path' => 'documents/regulasi.pdf',
            'status' => ContentStatus::Published,
        ]);

        $response = $this->get(route('regulasi.berkas', $doc->slug));
        $response->assertOk();
        $response->assertHeader('Content-Type', 'application/pdf');
        $this->assertStringContainsString('inline;', (string) $response->headers->get('Content-Disposition'));
        $this->assertSame(1, $doc->fresh()->download_count - $doc->download_count);

        // Legacy /dokumen/{slug}/berkas redirects to dedicated stream URL
        $this->get(route('dokumen.berkas', $doc->slug))
            ->assertRedirect(route('regulasi.berkas', $doc->slug));
    }

    public function test_internal_document_gatekeeper_blocks_guests_and_pending_users_but_allows_active_members(): void
    {
        Storage::fake('local');
        Storage::disk('local')->put('documents/internal-riset.pdf', '%PDF-1.4 secret');

        $category = Category::factory()->create();
        $doc = Regulation::factory()->internal()->create([
            'category_id' => $category->id,
            'file_path' => 'documents/internal-riset.pdf',
            'status' => ContentStatus::Published,
            'legal_status' => DocumentLegalStatus::Berlaku,
        ]);

        $material = EducationMaterial::factory()->internal()->create([
            'category_id' => $category->id,
            'file_path' => 'documents/internal-riset.pdf',
            'status' => ContentStatus::Published,
        ]);

        // Guest redirected to login on both detail page and PDF stream
        $this->get(route('regulasi.show', $doc->slug))
            ->assertRedirect(route('login'));

        $this->get(route('regulasi.berkas', $doc->slug))
            ->assertRedirect(route('login'));

        $this->get(route('edukasi.material.show', $material->slug))
            ->assertRedirect(route('login'));

        // Guest does not see internal document in public list or sitemap
        $this->get(route('regulasi.index'))
            ->assertOk()
            ->assertDontSee($doc->title);

        $this->get(route('edukasi.index'))
            ->assertOk()
            ->assertDontSee($material->title);

        $this->get(route('sitemap'))
            ->assertOk()
            ->assertDontSee($doc->slug)
            ->assertDontSee($material->slug);

        // Pending user redirected to status-akun
        $pending = User::factory()->pending()->create();
        $this->actingAs($pending)
            ->get(route('regulasi.show', $doc->slug))
            ->assertRedirect(route('account.status'));

        $this->actingAs($pending)
            ->get(route('regulasi.berkas', $doc->slug))
            ->assertRedirect(route('account.status'));

        // Active member allowed on detail page and PDF stream (logged in audit trail)
        $member = User::factory()->create();
        $this->actingAs($member)
            ->get(route('regulasi.show', $doc->slug))
            ->assertOk()
            ->assertSee($doc->title);

        $this->actingAs($member)
            ->get(route('regulasi.berkas', $doc->slug))
            ->assertOk()
            ->assertHeader('Content-Type', 'application/pdf');

        $this->assertTrue(
            AuditLog::query()
                ->where('action', 'document.internal_accessed')
                ->where('user_id', $member->id)
                ->exists(),
        );
    }

    public function test_active_member_can_toggle_favorite_across_dedicated_catalogs(): void
    {
        $member = User::factory()->create();
        $reg = Regulation::factory()->create();
        $sni = SniStandard::factory()->create();

        $this->actingAs($member)
            ->post(route('member.favorites.toggle', ['type' => 'regulasi', 'slug' => $reg->slug]))
            ->assertRedirect();

        $this->actingAs($member)
            ->post(route('member.favorites.toggle', ['type' => 'sni', 'slug' => $sni->slug]))
            ->assertRedirect();

        $this->assertTrue(
            UserFavorite::query()
                ->where('user_id', $member->id)
                ->where('favoritable_type', $reg->getMorphClass())
                ->where('favoritable_id', $reg->id)
                ->exists(),
        );
        $this->assertTrue(
            UserFavorite::query()
                ->where('user_id', $member->id)
                ->where('favoritable_type', $sni->getMorphClass())
                ->where('favoritable_id', $sni->id)
                ->exists(),
        );

        $this->actingAs($member)
            ->post(route('member.favorites.toggle', ['type' => 'regulasi', 'slug' => $reg->slug]))
            ->assertRedirect();

        $this->assertFalse(
            UserFavorite::query()
                ->where('user_id', $member->id)
                ->where('favoritable_type', $reg->getMorphClass())
                ->where('favoritable_id', $reg->id)
                ->exists(),
        );
    }
}
