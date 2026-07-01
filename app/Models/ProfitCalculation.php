<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProfitCalculation extends Model
{
    use HasFactory;

    protected $fillable = [
        'prediction_id',
        'land_area',
        'seed_cost',
        'fertilizer_cost',
        'labor_cost',
        'other_cost',
        'estimated_yield',
        'gross_income',
        'total_cost',
        'net_profit',
    ];

    protected function casts(): array
    {
        return [
            'land_area' => 'decimal:2',
            'seed_cost' => 'decimal:2',
            'fertilizer_cost' => 'decimal:2',
            'labor_cost' => 'decimal:2',
            'other_cost' => 'decimal:2',
            'estimated_yield' => 'decimal:2',
            'gross_income' => 'decimal:2',
            'total_cost' => 'decimal:2',
            'net_profit' => 'decimal:2',
        ];
    }

    public function prediction(): BelongsTo
    {
        return $this->belongsTo(Prediction::class);
    }
}
