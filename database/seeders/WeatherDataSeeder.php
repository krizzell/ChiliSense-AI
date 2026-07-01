<?php

namespace Database\Seeders;

use App\Models\Location;
use App\Models\WeatherData;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class WeatherDataSeeder extends Seeder
{
    public function run(): void
    {
        $locations = Location::all();

        if ($locations->isEmpty()) {
            return;
        }

        foreach ($locations as $location) {
            $date = Carbon::now()->subDays(30);

            while ($date->lte(now())) {
                WeatherData::updateOrCreate(
                    [
                        'location_id' => $location->id,
                        'recorded_at' => $date->toDateString(),
                    ],
                    [
                        'temperature' => round(24 + ($location->id % 6) + mt_rand(-20, 30) / 10, 2),
                        'humidity' => round(65 + mt_rand(-10, 20), 2),
                        'rainfall' => round(mt_rand(0, 80) / 10, 2),
                        'wind_speed' => round(5 + mt_rand(0, 150) / 10, 2),
                    ],
                );

                $date->addDay();
            }
        }
    }
}
