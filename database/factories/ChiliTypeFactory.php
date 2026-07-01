<?php

namespace Database\Factories;

use App\Models\ChiliType;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ChiliType>
 */
class ChiliTypeFactory extends Factory
{
    protected $model = ChiliType::class;

    public function definition(): array
    {
        return [
            'name' => fake()->unique()->words(2, true),
            'growth_duration_days' => fake()->numberBetween(80, 110),
            'description' => fake()->sentence(),
        ];
    }
}
