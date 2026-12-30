<?php

namespace Tests\Feature\K3Hub;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use App\Models\Article;
use App\Models\Category;
use App\Models\Regulation;
use App\Models\SkkniStandard;
use App\Models\SniStandard;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminContentCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_update_and_delete_regulation_sni_and_skkni(): void
    {
        Storage::fake('local');

        $admin = User::factory()->admin()->create();
        $category = Category::factory()->create();
        $tag = Tag::factory()->create(['name' => 'Permenaker', 'slug' => 'permenaker']);

        $pdf = UploadedFile::fake()->create('permenaker-baru.pdf', 512, 'application/pdf');

        // 1. Regulasi K3 CRUD
        $this->actingAs($admin)
            ->post(route('admin.regulations.store'), [
                'title' => 'Permenaker Pengujian K3 Terbaru',
                'document_number' => 'Permenaker No. 9 Tahun 2026',
                'category_id' => $category->id,
                'year' => 2026,
                'legal_status' => DocumentLegalStatus::Berlaku->value,
                'abstract' => 'Abstrak dokumen regulasi baru.',
                'is_internal_only' => false,
                'status' => ContentStatus::Published->value,
                'file' => $pdf,
                'tags' => [$tag->id],
            ])
            ->assertRedirect(route('admin.regulations.index'));

        $doc = Regulation::query()->where('document_number', 'Permenaker No. 9 Tahun 2026')->firstOrFail();
        $this->assertNotNull($doc->file_path);
        Storage::disk('local')->assertExists($doc->file_path);
        $this->assertTrue($doc->tags->contains($tag));

        $this->actingAs($admin)
            ->put(route('admin.regulations.update', $doc), [
                'title' => 'Permenaker Pengujian K3 Revisi',
                'document_number' => 'Permenaker No. 9 Tahun 2026',
                'category_id' => $category->id,
                'year' => 2026,
                'legal_status' => DocumentLegalStatus::Diubah->value,
                'legal_note' => 'Catatan pembaruan.',
                'status' => ContentStatus::Published->value,
            ])
            ->assertRedirect(route('admin.regulations.index'));

        $this->assertSame('Permenaker Pengujian K3 Revisi', $doc->fresh()->title);

        $filePath = $doc->file_path;
        $this->actingAs($admin)
            ->delete(route('admin.regulations.destroy', $doc))
            ->assertRedirect();

        $this->assertNull(Regulation::query()->find($doc->id));
        Storage::disk('local')->assertMissing($filePath);

        // 2. SNI K3 CRUD
        $this->actingAs($admin)
            ->post(route('admin.sni-standards.store'), [
                'title' => 'SNI Pengukuran Pencahayaan Baru',
                'document_number' => 'SNI 7062:2026',
                'category_id' => $category->id,
                'year' => 2026,
                'legal_status' => DocumentLegalStatus::Berlaku->value,
                'external_url' => 'https://akses-sni.bsn.go.id/',
                'status' => ContentStatus::Published->value,
            ])
            ->assertRedirect(route('admin.sni-standards.index'));

        $sni = SniStandard::query()->where('document_number', 'SNI 7062:2026')->firstOrFail();
        $this->get(route('sni.index'))->assertOk()->assertSee('SNI Pengukuran Pencahayaan Baru');
        $this->get(route('regulasi.index'))->assertOk()->assertDontSee('SNI Pengukuran Pencahayaan Baru');
        $this->actingAs($admin)->delete(route('admin.sni-standards.destroy', $sni))->assertRedirect();

        // 3. SKKNI K3 CRUD
        $this->actingAs($admin)
            ->post(route('admin.skkni-standards.store'), [
                'title' => 'SKKNI Ahli K3 Uji Teknis',
                'document_number' => 'Kepmenaker No. 200 Tahun 2026',
                'category_id' => $category->id,
                'year' => 2026,
                'legal_status' => DocumentLegalStatus::Berlaku->value,
                'status' => ContentStatus::Published->value,
            ])
            ->assertRedirect(route('admin.skkni-standards.index'));

        $skkni = SkkniStandard::query()->where('document_number', 'Kepmenaker No. 200 Tahun 2026')->firstOrFail();
        $this->get(route('skkni.index'))->assertOk()->assertSee('SKKNI Ahli K3 Uji Teknis');
        $this->actingAs($admin)->delete(route('admin.skkni-standards.destroy', $skkni))->assertRedirect();
    }

    public function test_admin_can_manage_articles_categories_and_tags(): void
    {
        Storage::fake('public');

        $admin = User::factory()->admin()->create();
        $category = Category::factory()->create();

        $pngBytes = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', true);
        $cover = UploadedFile::fake()->createWithContent('kegiatan.png', $pngBytes ?: '');

        $this->actingAs($admin)
            ->post(route('admin.articles.store'), [
                'title' => 'Agenda Bimtek Penguji K3 2026',
                'type' => ArticleType::Agenda->value,
                'category_id' => $category->id,
                'content' => 'Konten agenda lengkap.',
                'event_date' => '2026-12-15',
                'location' => 'Gedung Kemnaker RI',
                'status' => ContentStatus::Published->value,
                'cover_image' => $cover,
            ])
            ->assertRedirect(route('admin.articles.index'));

        $article = Article::query()->where('title', 'Agenda Bimtek Penguji K3 2026')->firstOrFail();
        $this->assertNotNull($article->cover_image);
        Storage::disk('public')->assertExists($article->cover_image);

        // Cannot delete non-empty category
        $this->actingAs($admin)
            ->delete(route('admin.categories.destroy', $category))
            ->assertRedirect();
        $this->assertNotNull(Category::query()->find($category->id));
    }
}
