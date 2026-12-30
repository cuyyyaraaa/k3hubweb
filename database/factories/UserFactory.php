<?php

namespace Database\Factories;

use App\Enums\UserStatus;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends Factory<User>
 */
class UserFactory extends Factory
{
    /**
     * The current password being used by the factory.
     */
    protected static ?string $password;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'role_id' => Role::query()->firstOrCreate(
                ['name' => Role::MEMBER],
                ['label' => 'Pegawai / Penguji K3'],
            )->id,
            'is_writer' => false,
            'is_reviewer' => false,
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'identity_number' => fake()->unique()->numerify('1990########2026##'),
            'unit_kerja' => 'Bidang Keselamatan Kerja',
            'status' => UserStatus::Active,
            'status_reason' => null,
            'approved_by' => null,
            'approved_at' => now(),
            'email_verified_at' => now(),
            'password' => static::$password ??= Hash::make('password'),
            'remember_token' => Str::random(10),
            'two_factor_secret' => null,
            'two_factor_recovery_codes' => null,
            'two_factor_confirmed_at' => null,
        ];
    }

    public function admin(): static
    {
        return $this->state(fn (): array => [
            'role_id' => Role::query()->firstOrCreate(
                ['name' => Role::ADMIN],
                ['label' => 'Administrator Direktorat'],
            )->id,
            'is_writer' => false,
            'is_reviewer' => false,
            'unit_kerja' => 'Subbagian Tata Usaha',
            'status' => UserStatus::Active,
            'approved_at' => now(),
        ]);
    }

    public function writer(): static
    {
        return $this->state(fn (): array => [
            'role_id' => Role::query()->firstOrCreate(
                ['name' => Role::MEMBER],
                ['label' => 'Pegawai / Penguji K3'],
            )->id,
            'is_writer' => true,
            'is_reviewer' => false,
            'status' => UserStatus::Active,
            'approved_at' => now(),
        ]);
    }

    public function reviewer(): static
    {
        return $this->state(fn (): array => [
            'role_id' => Role::query()->firstOrCreate(
                ['name' => Role::MEMBER],
                ['label' => 'Pegawai / Penguji K3'],
            )->id,
            'is_writer' => false,
            'is_reviewer' => true,
            'status' => UserStatus::Active,
            'approved_at' => now(),
        ]);
    }

    public function writerAndReviewer(): static
    {
        return $this->state(fn (): array => [
            'role_id' => Role::query()->firstOrCreate(
                ['name' => Role::MEMBER],
                ['label' => 'Pegawai / Penguji K3'],
            )->id,
            'is_writer' => true,
            'is_reviewer' => true,
            'status' => UserStatus::Active,
            'approved_at' => now(),
        ]);
    }

    public function pending(): static
    {
        return $this->state(fn (): array => [
            'status' => UserStatus::Pending,
            'approved_at' => null,
            'approved_by' => null,
        ]);
    }

    public function rejected(string $reason = 'NIP/NIK tidak terdaftar di database kepegawaian.'): static
    {
        return $this->state(fn (): array => [
            'status' => UserStatus::Rejected,
            'status_reason' => $reason,
            'approved_at' => null,
        ]);
    }

    public function suspended(string $reason = 'Mutasi keluar unit kerja.'): static
    {
        return $this->state(fn (): array => [
            'status' => UserStatus::Suspended,
            'status_reason' => $reason,
        ]);
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverified(): static
    {
        return $this->state(fn (array $attributes): array => [
            'email_verified_at' => null,
        ]);
    }

    /**
     * Indicate that the model has two-factor authentication configured.
     */
    public function withTwoFactor(): static
    {
        return $this->state(fn (array $attributes): array => [
            'two_factor_secret' => encrypt('secret'),
            'two_factor_recovery_codes' => encrypt(json_encode(['recovery-code-1'])),
            'two_factor_confirmed_at' => now(),
        ]);
    }
}
