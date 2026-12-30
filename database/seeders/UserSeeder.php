<?php

namespace Database\Seeders;

use App\Enums\UserStatus;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use RuntimeException;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $configuredPassword = config('k3hub.admin_seed_password');
        if (! is_string($configuredPassword) || $configuredPassword === '') {
            if (app()->isProduction()) {
                throw new RuntimeException('Isi K3HUB_ADMIN_PASSWORD sebelum menjalankan seeder di production.');
            }

            $configuredPassword = 'AdminK3Hub#2026';
        }

        $adminRole = Role::query()->where('name', Role::ADMIN)->firstOrFail();

        User::query()->updateOrCreate(
            ['email' => 'admin@k3hub.kemnaker.go.id'],
            [
                'role_id' => $adminRole->id,
                'name' => 'Administrator Direktorat Pengujian Promosi dan Pengendalian K3',
                'identity_number' => '198501012010011001',
                'unit_kerja' => 'Subbagian Tata Usaha',
                'status' => UserStatus::Active,
                'approved_at' => now(),
                'email_verified_at' => now(),
                'password' => Hash::make($configuredPassword),
            ],
        );
    }
}
