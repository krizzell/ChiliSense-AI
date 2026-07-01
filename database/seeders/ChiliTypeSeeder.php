<?php

namespace Database\Seeders;

use App\Models\ChiliType;
use Illuminate\Database\Seeder;

class ChiliTypeSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            [
                'name' => 'Cabai Rawit Merah',
                'growth_duration_days' => 90,
                'description' => 'Cabai rawit dengan tingkat permintaan tinggi dan siklus panen relatif cepat.',
            ],
            [
                'name' => 'Cabai Merah Keriting',
                'growth_duration_days' => 95,
                'description' => 'Varietas cabai merah keriting yang umum dibudidayakan di dataran tinggi.',
            ],
            [
                'name' => 'Cabai Merah Besar',
                'growth_duration_days' => 100,
                'description' => 'Cabai merah besar dengan hasil panen tinggi namun sensitif terhadap cuaca ekstrem.',
            ],
            [
                'name' => 'Cabai Hijau',
                'growth_duration_days' => 85,
                'description' => 'Cabai hijau untuk pasar segar dengan periode tanam fleksibel.',
            ],
        ];

        foreach ($types as $type) {
            ChiliType::updateOrCreate(['name' => $type['name']], $type);
        }
    }
}
