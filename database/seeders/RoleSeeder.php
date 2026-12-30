<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        Role::query()->updateOrCreate(
            ['name' => Role::ADMIN],
            ['label' => 'Administrator Direktorat'],
        );

        Role::query()->updateOrCreate(
            ['name' => Role::MEMBER],
            ['label' => 'Pegawai / Penguji K3'],
        );

        Role::query()
            ->whereIn('name', ['writer', 'reviewer'])
            ->whereDoesntHave('users')
            ->delete();
    }
}
