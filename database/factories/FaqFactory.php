<?php

namespace Database\Factories;

use App\Models\Faq;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Faq>
 */
class FaqFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'category' => fake()->randomElement(config('k3hub.faq_categories')),
            'question' => rtrim(fake()->sentence(8), '.').'?',
            'answer' => '<p>'.fake()->paragraph(3).'</p>',
            'sort_order' => fake()->numberBetween(1, 50),
            'is_published' => true,
            'helpful_yes' => fake()->numberBetween(0, 25),
            'helpful_no' => fake()->numberBetween(0, 4),
        ];
    }

    public function unpublished(): static
    {
        return $this->state(fn (): array => [
            'is_published' => false,
        ]);
    }
}
