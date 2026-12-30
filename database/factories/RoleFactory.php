<?php

namespace Database\Factories;

use App\Models\Role;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Role>
 */
class RoleFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->slug(1),
            'label' => fake()->jobTitle(),
        ];
    }

    public function admin(): static
    {
        return $this->state(fn (): array => [
            'name' => Role::ADMIN,
            'label' => 'Administrator Direktorat',
        ]);
    }

    public function member(): static
    {
        return $this->state(fn (): array => [
            'name' => Role::MEMBER,
            'label' => 'Pegawai / Penguji K3',
        ]);
    }
}
