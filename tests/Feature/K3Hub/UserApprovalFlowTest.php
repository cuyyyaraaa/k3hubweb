<?php

namespace Tests\Feature\K3Hub;

use App\Enums\UserStatus;
use App\Models\AuditLog;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UserApprovalFlowTest extends TestCase
{
    use RefreshDatabase;

    public function test_pending_rejected_and_suspended_users_are_redirected_to_status_page(): void
    {
        $pending = User::factory()->pending()->create();
        $rejected = User::factory()->rejected('Data NIP tidak valid.')->create();
        $suspended = User::factory()->suspended('Mutasi kerja.')->create();

        foreach ([$pending, $rejected, $suspended] as $user) {
            $this->actingAs($user)->get(route('dashboard'))
                ->assertRedirect(route('account.status'));

            $this->actingAs($user)->get(route('account.status'))
                ->assertOk();
        }
    }

    public function test_member_cannot_access_admin_panel(): void
    {
        $member = User::factory()->create();

        $this->actingAs($member)
            ->get(route('admin.users.index'))
            ->assertForbidden();
    }

    public function test_admin_can_approve_reject_suspend_reset_password_and_toggle_role(): void
    {
        $admin = User::factory()->admin()->create();
        $pending = User::factory()->pending()->create();

        $this->actingAs($admin)
            ->post(route('admin.users.approve', $pending))
            ->assertRedirect();

        $pending->refresh();
        $this->assertSame(UserStatus::Active, $pending->status);
        $this->assertSame($admin->id, $pending->approved_by);

        $this->actingAs($admin)
            ->post(route('admin.users.reset-password', $pending), [
                'temporary_password' => 'SementaraK3#99',
            ])
            ->assertSessionHas('temporary_password_notice');

        $pending->refresh();
        $this->assertTrue(Hash::check('SementaraK3#99', $pending->password));

        $this->actingAs($admin)
            ->post(route('admin.users.toggle-role', $pending))
            ->assertRedirect();
        $this->assertSame(Role::ADMIN, $pending->fresh()->role->name);

        $this->actingAs($admin)
            ->post(route('admin.users.suspend', $pending), [
                'status_reason' => 'Mutasi ke unit provinsi lain.',
            ])
            ->assertRedirect();

        $pending->refresh();
        $this->assertSame(UserStatus::Suspended, $pending->status);
        $this->assertSame('Mutasi ke unit provinsi lain.', $pending->status_reason);

        $this->actingAs($admin)
            ->post(route('admin.users.reactivate', $pending))
            ->assertRedirect();
        $this->assertSame(UserStatus::Active, $pending->fresh()->status);

        $this->assertTrue(AuditLog::query()->where('action', 'user.password_reset')->exists());
    }
}
