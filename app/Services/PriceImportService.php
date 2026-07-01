<?php

namespace App\Services;

use App\Models\ChiliType;
use App\Models\Location;
use App\Models\PriceHistory;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class PriceImportService
{
    /**
     * @return array{imported: int, skipped: int}
     */
    public function importFromCsv(UploadedFile $file): array
    {
        $handle = fopen($file->getRealPath(), 'r');

        if ($handle === false) {
            throw new RuntimeException('Tidak dapat membaca file CSV.');
        }

        $header = fgetcsv($handle);

        if ($header === false) {
            fclose($handle);
            throw new RuntimeException('File CSV kosong.');
        }

        $header = array_map(fn ($value) => strtolower(trim($value)), $header);
        $required = ['chili_type', 'location', 'price', 'recorded_at'];

        foreach ($required as $column) {
            if (! in_array($column, $header, true)) {
                fclose($handle);
                throw new RuntimeException("Kolom wajib tidak ditemukan: {$column}");
            }
        }

        $imported = 0;
        $skipped = 0;

        DB::transaction(function () use ($handle, $header, &$imported, &$skipped): void {
            while (($row = fgetcsv($handle)) !== false) {
                if (count(array_filter($row, fn ($value) => trim((string) $value) !== '')) === 0) {
                    continue;
                }

                $data = array_combine($header, $row);

                if ($data === false) {
                    $skipped++;
                    continue;
                }

                $chiliType = ChiliType::where('name', trim($data['chili_type']))->first();
                $location = Location::query()
                    ->where('city', trim($data['location']))
                    ->orWhere(DB::raw("CONCAT(province, ' - ', city)"), trim($data['location']))
                    ->first();

                if (! $chiliType || ! $location) {
                    $skipped++;
                    continue;
                }

                PriceHistory::updateOrCreate(
                    [
                        'chili_type_id' => $chiliType->id,
                        'location_id' => $location->id,
                        'recorded_at' => trim($data['recorded_at']),
                    ],
                    [
                        'price' => (float) str_replace(',', '', $data['price']),
                    ],
                );

                $imported++;
            }
        });

        fclose($handle);

        return compact('imported', 'skipped');
    }
}
