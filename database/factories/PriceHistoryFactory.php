<?php

namespace Database\Factories;

use App\Models\ChiliType;
use App\Models\Location;
use App\Models\PriceHistory;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PriceHistory>
 */
class PriceHistoryFactory extends Factory
{
    protected $model = PriceHistory::class;

    public function definition(): array
    {
        return [
            'chili_type_id' => ChiliType::factory(),
            'location_id' => Location::factory(),
            'price' => fake()->randomFloat(2, 25000, 80000),
            'recorded_at' => fake()->dateTimeBetween('-1 year', 'now'),
        ];
    }
}
