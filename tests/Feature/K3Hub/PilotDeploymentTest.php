<?php

namespace Tests\Feature\K3Hub;

use App\Models\User;
use Database\Seeders\RoleSeeder;
use Database\Seeders\UserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use RuntimeException;
use Tests\TestCase;

class PilotDeploymentTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_seeder_requires_explicit_password_in_production(): void
    {
        $this->seed(RoleSeeder::class);
        config(['k3hub.admin_seed_password' => null]);
        $this->app['env'] = 'production';

        $this->expectException(RuntimeException::class);

        (new UserSeeder)->run();
    }

    public function test_admin_seeder_uses_configured_password(): void
    {
        $this->seed(RoleSeeder::class);
        config(['k3hub.admin_seed_password' => 'SandiPilot#2027']);

        (new UserSeeder)->run();

        $admin = User::query()->where('email', 'admin@k3hub.kemnaker.go.id')->firstOrFail();
        $this->assertTrue(Hash::check('SandiPilot#2027', $admin->password));
    }

    public function test_video_upload_is_rejected_when_disabled(): void
    {
        $this->seed([RoleSeeder::class, UserSeeder::class]);
        config(['k3hub.uploads.video_enabled' => false]);
        $admin = User::query()->where('email', 'admin@k3hub.kemnaker.go.id')->firstOrFail();

        $this->actingAs($admin)
            ->postJson(route('admin.routine-events.upload-chunk'), [
                'upload_id' => 'unggahan-uji-1',
                'chunk_index' => 0,
                'total_chunks' => 1,
                'chunk' => UploadedFile::fake()->create('0.part', 10),
            ])
            ->assertStatus(422);
    }
}
