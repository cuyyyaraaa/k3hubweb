<?php

namespace Tests\Feature\K3Hub;

use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use App\Enums\RecordingType;
use App\Enums\RoutineRecurrence;
use App\Models\Article;
use App\Models\Category;
use App\Models\Faq;
use App\Models\HelpGuide;
use App\Models\Regulation;
use App\Models\RoutineProgram;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SecurityHardeningTest extends TestCase
{
    use RefreshDatabase;

    public function test_web_responses_include_security_headers(): void
    {
        $response = $this->get(route('home'));

        $response->assertOk();
        $response->assertHeader('X-Frame-Options', 'SAMEORIGIN');
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
        $response->assertHeader('Content-Security-Policy', "frame-ancestors 'self'");
    }

    public function test_appearance_cookie_is_whitelisted_and_safely_encoded(): void
    {
        $response = $this
            ->withUnencryptedCookie('appearance', "dark\\';alert(1)//")
            ->get(route('home'));

        $response->assertOk();
        $response->assertSee("const appearance = 'light';", false);
        $response->assertDontSee('alert(1)', false);
    }

    public function test_register_and_forgot_password_endpoints_are_rate_limited(): void
    {
        for ($i = 0; $i < 5; $i++) {
            $this->post('/register', [])->assertStatus(302);
        }

        $this->post('/register', [])->assertStatus(429);

        for ($i = 0; $i < 5; $i++) {
            $this->post('/forgot-password', ['email' => 'rate-limit-test@kemnaker.go.id'])->assertStatus(302);
        }

        $this->post('/forgot-password', ['email' => 'rate-limit-test@kemnaker.go.id'])->assertStatus(429);
    }

    public function test_admin_suspend_and_password_reset_invalidate_active_sessions_and_remember_token(): void
    {
        config(['session.driver' => 'database']);

        $admin = User::factory()->admin()->create();
        $member = User::factory()->create(['remember_token' => 'initial-token-value']);

        DB::table('sessions')->insert([
            'id' => 'member-session-reset-1',
            'user_id' => $member->id,
            'ip_address' => '127.0.0.1',
            'user_agent' => 'PHPUnit',
            'payload' => base64_encode('{}'),
            'last_activity' => now()->timestamp,
        ]);

        $this->actingAs($admin)
            ->post(route('admin.users.reset-password', $member))
            ->assertRedirect();

        $this->assertDatabaseMissing('sessions', ['id' => 'member-session-reset-1']);
        $this->assertNotSame('initial-token-value', $member->fresh()?->remember_token);

        $tokenAfterReset = $member->fresh()?->remember_token;

        DB::table('sessions')->insert([
            'id' => 'member-session-suspend-2',
            'user_id' => $member->id,
            'ip_address' => '127.0.0.1',
            'user_agent' => 'PHPUnit',
            'payload' => base64_encode('{}'),
            'last_activity' => now()->timestamp,
        ]);

        $this->actingAs($admin)
            ->post(route('admin.users.suspend', $member), [
                'status_reason' => 'Dinonaktifkan untuk audit keamanan.',
            ])
            ->assertRedirect();

        $this->assertDatabaseMissing('sessions', ['id' => 'member-session-suspend-2']);
        $this->assertNotSame($tokenAfterReset, $member->fresh()?->remember_token);
    }

    public function test_last_active_administrator_cannot_delete_own_account_but_can_when_another_admin_exists(): void
    {
        $soloAdmin = User::factory()->admin()->create();

        $this->actingAs($soloAdmin)
            ->from(route('profile.edit'))
            ->delete(route('profile.destroy'), [
                'password' => 'password',
            ])
            ->assertSessionHasErrors('password')
            ->assertRedirect(route('profile.edit'));

        $this->assertNotNull($soloAdmin->fresh());

        // Once another active admin exists, self-deletion is allowed
        User::factory()->admin()->create();

        $this->actingAs($soloAdmin)
            ->delete(route('profile.destroy'), [
                'password' => 'password',
            ])
            ->assertSessionHasNoErrors()
            ->assertRedirect(route('home'));

        $this->assertNull($soloAdmin->fresh());
    }

    public function test_non_http_url_schemes_are_rejected_by_admin_form_requests(): void
    {
        $admin = User::factory()->admin()->create();
        $category = Category::factory()->create();
        $program = RoutineProgram::factory()->create();

        $this->actingAs($admin)
            ->post(route('admin.regulations.store'), [
                'title' => 'Regulasi Uji Skema URL',
                'category_id' => $category->id,
                'legal_status' => DocumentLegalStatus::Berlaku->value,
                'status' => ContentStatus::Published->value,
                'external_url' => 'smb://internal.local/share/file.pdf',
            ])
            ->assertSessionHasErrors(['external_url']);

        $this->actingAs($admin)
            ->post(route('admin.routine-programs.store'), [
                'name' => 'Program Uji Skema URL',
                'recurrence' => RoutineRecurrence::Weekly->value,
                'default_meeting_url' => 'file://localhost/etc/passwd',
            ])
            ->assertSessionHasErrors(['default_meeting_url']);

        $this->actingAs($admin)
            ->post(route('admin.routine-events.store'), [
                'routine_program_id' => $program->id,
                'category_id' => $category->id,
                'title' => 'Sesi Uji Skema URL',
                'session_date' => now()->toDateString(),
                'meeting_url' => 'ftp://example.com/room',
                'recording_type' => RecordingType::None->value,
                'status' => ContentStatus::Draft->value,
            ])
            ->assertSessionHasErrors(['meeting_url']);
    }

    public function test_public_view_download_and_feedback_counters_are_deduplicated_per_session(): void
    {
        Storage::fake('local');
        Storage::disk('local')->put('documents/sample.pdf', '%PDF-1.4 test');

        $category = Category::factory()->create();
        $article = Article::factory()->published()->create([
            'category_id' => $category->id,
            'view_count' => 0,
        ]);
        $regulation = Regulation::factory()->create([
            'category_id' => $category->id,
            'is_internal_only' => false,
            'file_path' => 'documents/sample.pdf',
            'status' => ContentStatus::Published,
            'view_count' => 0,
            'download_count' => 0,
        ]);
        $faq = Faq::factory()->create([
            'is_published' => true,
            'helpful_yes' => 0,
        ]);
        $guide = HelpGuide::factory()->create([
            'is_published' => true,
            'helpful_yes' => 0,
        ]);

        // Repeat requests in the same session should only increment once
        $this->get(route('artikel.show', $article->slug))->assertOk();
        $this->get(route('artikel.show', $article->slug))->assertOk();
        $this->assertSame(1, $article->fresh()?->view_count);

        $this->get(route('regulasi.show', $regulation->slug))->assertOk();
        $this->get(route('regulasi.show', $regulation->slug))->assertOk();
        $this->assertSame(1, $regulation->fresh()?->view_count);

        $this->get(route('regulasi.berkas', $regulation->slug))->assertOk();
        $this->get(route('regulasi.berkas', $regulation->slug))->assertOk();
        $this->assertSame(1, $regulation->fresh()?->download_count);

        $this->post(route('faq.feedback', $faq), ['helpful' => true])->assertRedirect();
        $this->post(route('faq.feedback', $faq), ['helpful' => true])->assertRedirect();
        $this->assertSame(1, $faq->fresh()?->helpful_yes);

        $this->post(route('bantuan.feedback', $guide->slug), ['helpful' => true])->assertRedirect();
        $this->post(route('bantuan.feedback', $guide->slug), ['helpful' => true])->assertRedirect();
        $this->assertSame(1, $guide->fresh()?->helpful_yes);
    }
}
