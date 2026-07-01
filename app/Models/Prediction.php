<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Prediction extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'chili_type_id',
        'location_id',
        'planting_date',
        'estimated_harvest_date',
        'predicted_price',
        'price_min',
        'price_max',
        'risk_score',
        'risk_level',
        'recommendation',
    ];

    protected function casts(): array
    {
        return [
            'planting_date' => 'date',
            'estimated_harvest_date' => 'date',
            'predicted_price' => 'decimal:2',
            'price_min' => 'decimal:2',
            'price_max' => 'decimal:2',
            'risk_score' => 'integer',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function chiliType(): BelongsTo
    {
        return $this->belongsTo(ChiliType::class);
    }

    public function location(): BelongsTo
    {
        return $this->belongsTo(Location::class);
    }

    public function profitCalculation(): HasOne
    {
        return $this->hasOne(ProfitCalculation::class);
    }
}
