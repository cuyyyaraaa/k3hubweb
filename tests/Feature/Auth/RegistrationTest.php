<?php

namespace Tests\Feature\Auth;

use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Fortify\Features;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->skipUnlessFortifyHas(Features::registration());
    }

    public function test_registration_screen_can_be_rendered(): void
    {
        $response = $this->get(route('register'));

        $response->assertOk();
    }

    public function test_new_users_register_as_pending_and_redirect_to_account_status(): void
    {
        $response = $this->post(route('register.store'), [
            'name' => 'Andi Wijaya, S.T.',
            'identity_number' => '199503102022011005',
            'unit_kerja' => 'Bidang Keselamatan Kerja',
            'email' => 'andi@kemnaker.go.id',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('account.status', absolute: false));

        $user = User::query()->where('email', 'andi@kemnaker.go.id')->firstOrFail();
        $this->assertSame(UserStatus::Pending, $user->status);
        $this->assertSame('199503102022011005', $user->identity_number);
        $this->assertSame('Bidang Keselamatan Kerja', $user->unit_kerja);
    }
}
