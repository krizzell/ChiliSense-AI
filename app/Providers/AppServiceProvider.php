<?php

namespace App\Providers;

use App\Models\PriceHistory;
use App\Models\WeatherData;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        Route::bind('price', fn (string $value) => PriceHistory::findOrFail($value));
        Route::bind('weather', fn (string $value) => WeatherData::findOrFail($value));
    }
}
