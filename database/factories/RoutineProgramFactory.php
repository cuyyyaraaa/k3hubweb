<?php

namespace Database\Factories;

use App\Enums\RoutineRecurrence;
use App\Models\RoutineProgram;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<RoutineProgram>
 */
class RoutineProgramFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = 'Program '.rtrim(fake()->unique()->sentence(2), '.');

        return [
            'name' => $name,
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(100, 9999),
            'description' => fake()->sentence(12),
            'schedule_day' => 'Rabu',
            'schedule_time' => '08:30 WIB',
            'recurrence' => RoutineRecurrence::Weekly,
            'default_location' => 'Zoom Meeting',
            'default_meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            'is_active' => true,
            'sort_order' => 0,
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn (): array => [
            'is_active' => false,
        ]);
    }
}
