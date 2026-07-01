<?php

namespace Database\Seeders;

use App\Models\ChiliType;
use App\Models\Location;
use App\Models\PriceHistory;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class PriceHistorySeeder extends Seeder
{
    public function run(): void
    {
        $basePrices = [
            'Cabai Rawit Merah' => 45000,
            'Cabai Merah Keriting' => 38000,
            'Cabai Merah Besar' => 35000,
            'Cabai Hijau' => 28000,
        ];

        $chiliTypes = ChiliType::all();
        $locations = Location::all();

        if ($chiliTypes->isEmpty() || $locations->isEmpty()) {
            return;
        }

        foreach ($chiliTypes as $chiliType) {
            $base = $basePrices[$chiliType->name] ?? 40000;

            foreach ($locations as $location) {
                $date = Carbon::now()->subMonths(12)->startOfWeek();

                while ($date->lte(now())) {
                    $seasonalFactor = 1 + (sin($date->weekOfYear / 52 * 2 * M_PI) * 0.15);
                    $randomFactor = 1 + (mt_rand(-1200, 1200) / 10000);
                    $locationFactor = 1 + (($location->id % 5) * 0.02);
                    $price = round($base * $seasonalFactor * $randomFactor * $locationFactor, 2);

                    PriceHistory::updateOrCreate(
                        [
                            'chili_type_id' => $chiliType->id,
                            'location_id' => $location->id,
                            'recorded_at' => $date->toDateString(),
                        ],
                        ['price' => $price],
                    );

                    $date->addWeek();
                }
            }
        }
    }
}
