<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreWeatherDataRequest;
use App\Http\Requests\Admin\UpdateWeatherDataRequest;
use App\Models\Location;
use App\Models\WeatherData;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class WeatherDataController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', WeatherData::class);

        $search = $request->string('search')->toString();

        $weatherData = WeatherData::query()
            ->with('location:id,province,city')
            ->when($search, function ($query) use ($search): void {
                $query->whereHas('location', function ($q) use ($search): void {
                    $q->where('city', 'like', "%{$search}%")
                        ->orWhere('province', 'like', "%{$search}%");
                });
            })
            ->orderByDesc('recorded_at')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Weather/Index', [
            'weatherData' => $weatherData,
            'filters' => ['search' => $search],
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', WeatherData::class);

        return Inertia::render('Admin/Weather/Form', [
            'weather' => null,
            'locations' => Location::orderBy('province')->orderBy('city')->get(['id', 'province', 'city']),
        ]);
    }

    public function store(StoreWeatherDataRequest $request): RedirectResponse
    {
        $this->authorize('create', WeatherData::class);

        WeatherData::create($request->validated());

        return redirect()
            ->route('admin.weather.index')
            ->with('success', 'Data cuaca berhasil ditambahkan.');
    }

    public function edit(WeatherData $weather): Response
    {
        $this->authorize('update', $weather);

        return Inertia::render('Admin/Weather/Form', [
            'weather' => $weather->load('location:id,province,city'),
            'locations' => Location::orderBy('province')->orderBy('city')->get(['id', 'province', 'city']),
        ]);
    }

    public function update(UpdateWeatherDataRequest $request, WeatherData $weather): RedirectResponse
    {
        $this->authorize('update', $weather);

        $weather->update($request->validated());

        return redirect()
            ->route('admin.weather.index')
            ->with('success', 'Data cuaca berhasil diperbarui.');
    }

    public function destroy(WeatherData $weather): RedirectResponse
    {
        $this->authorize('delete', $weather);

        $weather->delete();

        return redirect()
            ->route('admin.weather.index')
            ->with('success', 'Data cuaca berhasil dihapus.');
    }
}
