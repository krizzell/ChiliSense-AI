<?php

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
        Route::get('/dashboard', fn () => Inertia::render('Admin/Dashboard'))->name('dashboard');
        Route::get('/chili-types', fn () => Inertia::render('Admin/Resource', ['resource' => 'chili-types']))->name('chili-types');
        Route::get('/locations', fn () => Inertia::render('Admin/Resource', ['resource' => 'locations']))->name('locations');
        Route::get('/prices', fn () => Inertia::render('Admin/Resource', ['resource' => 'prices']))->name('prices');
        Route::get('/weather', fn () => Inertia::render('Admin/Resource', ['resource' => 'weather']))->name('weather');
        Route::get('/articles', fn () => Inertia::render('Admin/Resource', ['resource' => 'articles']))->name('articles');
        Route::get('/users', fn () => Inertia::render('Admin/Resource', ['resource' => 'users']))->name('users');
    });

require __DIR__.'/auth.php';
