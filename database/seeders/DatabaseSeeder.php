<?php

namespace Database\Seeders;

use App\Models\Location;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $this->call([
            ChiliTypeSeeder::class,
            LocationSeeder::class,
        ]);

        $defaultLocation = Location::first();

        User::updateOrCreate(
            ['email' => 'admin@chilisense.test'],
            [
                'name' => 'Admin ChiliSense',
                'password' => Hash::make('password'),
                'role' => 'admin',
                'is_active' => true,
            ],
        );

        User::updateOrCreate(
            ['email' => 'petani@chilisense.test'],
            [
                'name' => 'Petani Demo',
                'password' => Hash::make('password'),
                'role' => 'petani',
                'phone' => '081234567890',
                'location_id' => $defaultLocation?->id,
                'land_area' => 0.5,
                'is_active' => true,
            ],
        );

        $this->call([
            PriceHistorySeeder::class,
            WeatherDataSeeder::class,
            ArticleSeeder::class,
        ]);
    }
}
