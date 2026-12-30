<?php

namespace Database\Factories;

use App\Enums\ContactMessageStatus;
use App\Models\ContactMessage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ContactMessage>
 */
class ContactMessageFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'phone' => '0812'.fake()->numerify('########'),
            'organization' => fake()->company(),
            'topic' => fake()->randomElement(config('k3hub.contact_topics')),
            'subject' => fake()->sentence(6),
            'message' => fake()->paragraph(3),
            'status' => ContactMessageStatus::New,
            'admin_notes' => null,
            'ip_address' => fake()->ipv4(),
        ];
    }
}
