<?php

namespace Tests\Feature\K3Hub;

use App\Enums\ContactMessageStatus;
use App\Enums\UserStatus;
use App\Models\ContactMessage;
use App\Models\Faq;
use App\Models\HelpGuide;
use App\Models\Role;
use App\Models\User;
use Database\Seeders\RoleSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SupportAndContactTest extends TestCase
{
    use RefreshDatabase;

    private function createUser(string $roleName = 'member'): User
    {
        $this->seed(RoleSeeder::class);
        $role = Role::query()->where('name', $roleName)->firstOrFail();

        return User::factory()->create([
            'role_id' => $role->id,
            'status' => UserStatus::Active,
            'approved_at' => now(),
        ]);
    }

    public function test_public_faq_page_displays_only_published_faqs_and_records_feedback(): void
    {
        $published = Faq::factory()->create([
            'question' => 'Bagaimana akses dokumen SNI?',
            'is_published' => true,
            'helpful_yes' => 0,
            'helpful_no' => 0,
        ]);
        $unpublished = Faq::factory()->unpublished()->create([
            'question' => 'FAQ Draf Internal',
        ]);

        $this->get(route('faq'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('faq')
                ->has('faqs', 1)
                ->where('faqs.0.question', 'Bagaimana akses dokumen SNI?')
            );

        $this->post(route('faq.feedback', $published), ['helpful' => true])
            ->assertRedirect();
        $this->assertSame(1, $published->fresh()?->helpful_yes);

        $this->post(route('faq.feedback', $unpublished), ['helpful' => true])
            ->assertNotFound();
    }

    public function test_public_help_guide_page_displays_published_guides_and_records_feedback(): void
    {
        $guide = HelpGuide::factory()->create([
            'title' => 'Panduan Pencarian Regulasi K3',
            'is_published' => true,
            'helpful_yes' => 0,
            'helpful_no' => 0,
        ]);
        $unpublished = HelpGuide::factory()->unpublished()->create();

        $this->get(route('bantuan'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('bantuan')
                ->has('guides', 1)
                ->where('guides.0.slug', $guide->slug)
                ->has('guides.0.steps', 2)
            );

        $this->post(route('bantuan.feedback', $guide->slug), ['helpful' => false])
            ->assertRedirect();
        $this->assertSame(1, $guide->fresh()?->helpful_no);

        $this->post(route('bantuan.feedback', $unpublished->slug), ['helpful' => true])
            ->assertNotFound();
    }

    public function test_public_can_submit_contact_message_with_validation_and_audit_log(): void
    {
        $this->post(route('hubungi-kami.store'), [
            'name' => '',
            'email' => 'not-an-email',
            'topic' => '',
            'subject' => '',
            'message' => 'short',
        ])->assertSessionHasErrors(['name', 'email', 'topic', 'subject', 'message']);

        $this->post(route('hubungi-kami.store'), [
            'name' => 'Rina Kusuma',
            'email' => 'rina@perusahaan.co.id',
            'phone' => '081234567890',
            'organization' => 'PT Keselamatan Nusantara',
            'topic' => 'Informasi Regulasi & Standar K3',
            'subject' => 'Konfirmasi status Permenaker terbaru',
            'message' => 'Mohon informasi terkait regulasi K3 terbaru untuk ruang terbatas.',
        ])->assertRedirect()
            ->assertSessionHas('contact_receipt');

        $message = ContactMessage::query()->where('email', 'rina@perusahaan.co.id')->firstOrFail();
        $this->assertSame(ContactMessageStatus::New, $message->status);

        $this->assertDatabaseHas('audit_logs', [
            'action' => 'contact_message.submitted',
            'auditable_type' => ContactMessage::class,
            'auditable_id' => $message->id,
        ]);
    }

    public function test_non_admin_cannot_access_admin_faq_help_or_contact_routes(): void
    {
        $member = $this->createUser('member');
        $faq = Faq::factory()->create();
        $guide = HelpGuide::factory()->create();
        $msg = ContactMessage::factory()->create();

        $this->actingAs($member)->get(route('admin.faqs.index'))->assertForbidden();
        $this->actingAs($member)->post(route('admin.faqs.store'), [])->assertForbidden();
        $this->actingAs($member)->put(route('admin.faqs.update', $faq), [])->assertForbidden();
        $this->actingAs($member)->delete(route('admin.faqs.destroy', $faq))->assertForbidden();

        $this->actingAs($member)->get(route('admin.help-guides.index'))->assertForbidden();
        $this->actingAs($member)->post(route('admin.help-guides.store'), [])->assertForbidden();
        $this->actingAs($member)->put(route('admin.help-guides.update', $guide), [])->assertForbidden();
        $this->actingAs($member)->delete(route('admin.help-guides.destroy', $guide))->assertForbidden();

        $this->actingAs($member)->get(route('admin.contact-messages.index'))->assertForbidden();
        $this->actingAs($member)->put(route('admin.contact-messages.update', $msg), [])->assertForbidden();
        $this->actingAs($member)->delete(route('admin.contact-messages.destroy', $msg))->assertForbidden();
    }

    public function test_admin_can_crud_faqs_help_guides_and_handle_contact_messages(): void
    {
        $admin = $this->createUser('admin');

        // FAQ CRUD + RichTextSanitizer check
        $this->actingAs($admin)->get(route('admin.faqs.index'))->assertOk();
        $this->actingAs($admin)->post(route('admin.faqs.store'), [
            'category' => 'Umum & K3 Hub',
            'question' => 'Apa fungsi K3 Hub?',
            'answer' => '<p>Portal Kemnaker RI</p><script>alert(1)</script>',
            'sort_order' => 1,
            'is_published' => true,
        ])->assertRedirect();

        $faq = Faq::query()->where('question', 'Apa fungsi K3 Hub?')->firstOrFail();
        $this->assertStringNotContainsString('<script>', $faq->answer);

        $this->actingAs($admin)->put(route('admin.faqs.update', $faq), [
            'category' => 'Dokumen & Regulasi K3',
            'question' => 'Apa fungsi K3 Hub Kemnaker?',
            'answer' => '<p>Diperbarui</p>',
            'sort_order' => 2,
            'is_published' => false,
        ])->assertRedirect();
        $this->assertFalse($faq->fresh()?->is_published);

        $this->actingAs($admin)->delete(route('admin.faqs.destroy', $faq))->assertRedirect();
        $this->assertNull(Faq::query()->find($faq->id));

        // HelpGuide CRUD
        $this->actingAs($admin)->get(route('admin.help-guides.index'))->assertOk();
        $this->actingAs($admin)->post(route('admin.help-guides.store'), [
            'category' => 'Memulai K3 Hub',
            'title' => 'Panduan Cepat Portal',
            'summary' => 'Ringkasan panduan.',
            'content' => '<p>Isi panduan lengkap.</p>',
            'steps' => [
                ['title' => 'Langkah Satu', 'description' => 'Buka halaman beranda.'],
            ],
            'estimated_minutes' => 4,
            'sort_order' => 1,
            'is_published' => true,
        ])->assertRedirect();

        $guide = HelpGuide::query()->where('title', 'Panduan Cepat Portal')->firstOrFail();
        $this->assertSame('panduan-cepat-portal', $guide->slug);

        $this->actingAs($admin)->put(route('admin.help-guides.update', $guide), [
            'category' => 'Memulai K3 Hub',
            'title' => 'Panduan Cepat Portal v2',
            'summary' => 'Ringkasan baru.',
            'content' => '<p>Isi baru.</p>',
            'steps' => [],
            'estimated_minutes' => 5,
            'sort_order' => 2,
            'is_published' => true,
        ])->assertRedirect();
        $this->assertSame('Panduan Cepat Portal v2', $guide->fresh()?->title);

        $this->actingAs($admin)->delete(route('admin.help-guides.destroy', $guide))->assertRedirect();
        $this->assertNull(HelpGuide::query()->find($guide->id));

        // ContactMessage Admin handling
        $msg = ContactMessage::factory()->create(['status' => ContactMessageStatus::New]);
        $this->actingAs($admin)->get(route('admin.contact-messages.index'))->assertOk();

        $this->actingAs($admin)->put(route('admin.contact-messages.update', $msg), [
            'status' => ContactMessageStatus::Resolved->value,
            'admin_notes' => 'Sudah dibalas melalui email resmi.',
        ])->assertRedirect();

        $freshMsg = $msg->fresh();
        $this->assertSame(ContactMessageStatus::Resolved, $freshMsg?->status);
        $this->assertSame($admin->id, $freshMsg?->handled_by);
        $this->assertNotNull($freshMsg?->handled_at);

        $this->actingAs($admin)->delete(route('admin.contact-messages.destroy', $msg))->assertRedirect();
        $this->assertNull(ContactMessage::query()->find($msg->id));
    }
}
