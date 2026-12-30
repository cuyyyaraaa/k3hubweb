<?php

namespace Database\Factories;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Models\Article;
use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Article>
 */
class ArticleFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = fake()->sentence(7);
        $type = fake()->randomElement(ArticleType::cases());

        return [
            'category_id' => Category::factory(),
            'created_by' => null,
            'title' => rtrim($title, '.'),
            'type' => $type,
            'content' => fake()->paragraphs(4, true),
            'excerpt' => fake()->paragraph(1),
            'cover_image' => null,
            'event_date' => $type === ArticleType::Agenda ? now()->addDays(fake()->numberBetween(3, 30)) : null,
            'location' => $type === ArticleType::Agenda ? 'Ruang Rapat Direktorat Pengujian Promosi dan Pengendalian K3, Gedung Kemnaker' : null,
            'slug' => Str::slug($title).'-'.fake()->unique()->numberBetween(100, 9999),
            'meta_title' => null,
            'meta_description' => null,
            'status' => ContentStatus::Published,
            'published_at' => now(),
            'view_count' => fake()->numberBetween(10, 200),
        ];
    }

    public function published(): static
    {
        return $this->state(fn (): array => [
            'status' => ContentStatus::Published,
            'published_at' => now(),
        ]);
    }

    public function draft(): static
    {
        return $this->state(fn (): array => [
            'status' => ContentStatus::Draft,
            'published_at' => null,
        ]);
    }

    public function pendingReview(): static
    {
        return $this->state(fn (): array => [
            'status' => ContentStatus::PendingReview,
            'submitted_at' => now(),
            'published_at' => null,
        ]);
    }

    public function needsRevision(string $notes = 'Mohon lengkapi detail informasi dan periksa kembali struktur paragraf.'): static
    {
        return $this->state(fn (): array => [
            'status' => ContentStatus::NeedsRevision,
            'review_notes' => $notes,
            'reviewed_at' => now(),
            'published_at' => null,
        ]);
    }
}
