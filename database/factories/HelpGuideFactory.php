<?php

namespace Database\Factories;

use App\Models\HelpGuide;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<HelpGuide>
 */
class HelpGuideFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = fake()->unique()->sentence(5);

        return [
            'category' => fake()->randomElement(config('k3hub.help_categories')),
            'title' => $title,
            'slug' => Str::slug($title).'-'.fake()->unique()->numberBetween(100, 9999),
            'summary' => fake()->sentence(12),
            'content' => '<p>'.fake()->paragraph(3).'</p>',
            'steps' => [
                [
                    'title' => 'Buka Menu Terkait',
                    'description' => fake()->sentence(10),
                ],
                [
                    'title' => 'Lakukan Pencarian atau Pengisian',
                    'description' => fake()->sentence(10),
                ],
            ],
            'estimated_minutes' => fake()->numberBetween(2, 10),
            'sort_order' => fake()->numberBetween(1, 50),
            'is_published' => true,
            'helpful_yes' => fake()->numberBetween(0, 30),
            'helpful_no' => fake()->numberBetween(0, 5),
        ];
    }

    public function unpublished(): static
    {
        return $this->state(fn (): array => [
            'is_published' => false,
        ]);
    }
}
