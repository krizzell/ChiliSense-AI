<?php

namespace Database\Seeders;

use App\Models\Location;
use Illuminate\Database\Seeder;

class LocationSeeder extends Seeder
{
    public function run(): void
    {
        $locations = [
            ['province' => 'Jawa Barat', 'city' => 'Garut', 'latitude' => -7.22790000, 'longitude' => 107.90880000],
            ['province' => 'Jawa Timur', 'city' => 'Kediri', 'latitude' => -7.81670000, 'longitude' => 112.01140000],
            ['province' => 'Jawa Tengah', 'city' => 'Magelang', 'latitude' => -7.47060000, 'longitude' => 110.21780000],
            ['province' => 'Sumatera Barat', 'city' => 'Solok', 'latitude' => -0.80360000, 'longitude' => 100.65500000],
            ['province' => 'Lampung', 'city' => 'Metro', 'latitude' => -5.11330000, 'longitude' => 105.30670000],
            ['province' => 'Bali', 'city' => 'Tabanan', 'latitude' => -8.53930000, 'longitude' => 115.12520000],
        ];

        foreach ($locations as $location) {
            Location::updateOrCreate(
                ['province' => $location['province'], 'city' => $location['city']],
                $location,
            );
        }
    }
}
