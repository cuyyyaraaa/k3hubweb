<?php

namespace Database\Factories;

use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use App\Models\Category;
use App\Models\SniStandard;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<SniStandard>
 */
class SniStandardFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = 'SNI Pengujian K3 '.rtrim(fake()->unique()->sentence(4), '.');

        return [
            'category_id' => fn (): int => Category::query()->firstOrCreate(
                ['slug' => 'keselamatan-kerja'],
                ['name' => 'Bidang Keselamatan Kerja', 'sort_order' => 1],
            )->id,
            'created_by' => User::factory(),
            'replaced_by_id' => null,
            'title' => $title,
            'document_number' => 'SNI '.fake()->numberBetween(1000, 9999).':2024',
            'year' => fake()->numberBetween(2010, 2026),
            'legal_status' => DocumentLegalStatus::Berlaku,
            'legal_note' => 'Dokumen SNI resmi berhak cipta BSN.',
            'abstract' => fake()->paragraph(3),
            'file_path' => null,
            'file_size' => null,
            'external_url' => 'https://akses-sni.bsn.go.id/',
            'is_internal_only' => false,
            'slug' => Str::slug($title).'-'.fake()->unique()->numberBetween(100, 999),
            'meta_title' => $title,
            'meta_description' => fake()->sentence(),
            'status' => ContentStatus::Published,
            'published_at' => now()->subDays(fake()->numberBetween(1, 90)),
            'view_count' => fake()->numberBetween(10, 300),
            'download_count' => fake()->numberBetween(1, 150),
        ];
    }

    public function internal(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_internal_only' => true,
        ]);
    }

    public function draft(): static
    {
        return $this->state(fn (array $attributes): array => [
            'status' => ContentStatus::Draft,
            'published_at' => null,
        ]);
    }
}
