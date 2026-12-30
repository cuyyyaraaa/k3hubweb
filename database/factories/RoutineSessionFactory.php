<?php

namespace Database\Factories;

use App\Enums\ContentStatus;
use App\Enums\RecordingType;
use App\Models\Category;
use App\Models\RoutineProgram;
use App\Models\RoutineSession;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<RoutineSession>
 */
class RoutineSessionFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = rtrim(fake()->sentence(6), '.');

        return [
            'routine_program_id' => RoutineProgram::factory(),
            'category_id' => Category::factory(),
            'article_id' => null,
            'created_by' => null,
            'edition_number' => fake()->numberBetween(1, 150),
            'title' => $title,
            'slug' => Str::slug($title).'-'.fake()->unique()->numberBetween(100, 9999),
            'speaker_name' => fake()->name(),
            'speaker_title' => 'Penguji K3 Ahli Madya',
            'summary' => fake()->paragraph(),
            'cover_image' => null,
            'session_date' => now()->addDays(fake()->numberBetween(1, 14))->toDateString(),
            'start_time' => '08:30',
            'end_time' => '10:30',
            'location' => 'Zoom Meeting',
            'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            'recording_type' => RecordingType::None,
            'recording_youtube_url' => null,
            'recording_file_path' => null,
            'recording_file_name' => null,
            'recording_file_mime' => null,
            'recording_file_size' => null,
            'status' => ContentStatus::Published,
            'published_at' => now(),
        ];
    }

    public function draft(): static
    {
        return $this->state(fn (): array => [
            'status' => ContentStatus::Draft,
            'published_at' => null,
        ]);
    }

    public function withYoutube(string $url = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'): static
    {
        return $this->state(fn (): array => [
            'recording_type' => RecordingType::Youtube,
            'recording_youtube_url' => $url,
        ]);
    }
}
