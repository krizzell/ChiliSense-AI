<?php

use App\Http\Controllers\Admin\ArticleController;
use App\Http\Controllers\Admin\ChiliTypeController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\LocationController;
use App\Http\Controllers\Admin\PriceHistoryController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\WeatherDataController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    if (Auth::check()) {
        return Auth::user()->role === 'admin'
            ? redirect()->route('admin.dashboard')
            : redirect()->route('dashboard');
    }

    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
})->name('home');

Route::middleware(['auth', 'verified', 'farmer'])->group(function () {
    Route::get('/dashboard', fn () => Inertia::render('Dashboard'))->name('dashboard');

    Route::redirect('/prediction', '/predictions');
    Route::get('/predictions', fn () => Inertia::render('Prediction'))->name('predictions');
    Route::get('/profit', fn () => Inertia::render('Profit'))->name('profit');
    Route::get('/history', fn () => Inertia::render('History'))->name('history');
    Route::get('/education', fn () => Inertia::render('Education'))->name('education');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'verified', 'admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

        Route::resource('chili-types', ChiliTypeController::class)->except(['show']);
        Route::resource('locations', LocationController::class)->except(['show']);
        Route::resource('prices', PriceHistoryController::class)->except(['show'])->parameters(['prices' => 'price']);
        Route::post('prices/import', [PriceHistoryController::class, 'import'])->name('prices.import');
        Route::resource('weather', WeatherDataController::class)->except(['show']);
        Route::resource('articles', ArticleController::class)->except(['show']);
        Route::resource('users', UserController::class)->only(['index', 'edit', 'update', 'destroy']);
    });

require __DIR__.'/auth.php';
