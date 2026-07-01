<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ImportPriceHistoryRequest;
use App\Http\Requests\Admin\StorePriceHistoryRequest;
use App\Http\Requests\Admin\UpdatePriceHistoryRequest;
use App\Models\ChiliType;
use App\Models\Location;
use App\Models\PriceHistory;
use App\Services\PriceImportService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;

class PriceHistoryController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', PriceHistory::class);

        $search = $request->string('search')->toString();

        $prices = PriceHistory::query()
            ->with(['chiliType:id,name', 'location:id,province,city'])
            ->when($search, function ($query) use ($search): void {
                $query->whereHas('chiliType', fn ($q) => $q->where('name', 'like', "%{$search}%"))
                    ->orWhereHas('location', fn ($q) => $q->where('city', 'like', "%{$search}%"));
            })
            ->orderByDesc('recorded_at')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Prices/Index', [
            'prices' => $prices,
            'filters' => ['search' => $search],
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', PriceHistory::class);

        return Inertia::render('Admin/Prices/Form', [
            'price' => null,
            'chiliTypes' => ChiliType::orderBy('name')->get(['id', 'name']),
            'locations' => Location::orderBy('province')->orderBy('city')->get(['id', 'province', 'city']),
        ]);
    }

    public function store(StorePriceHistoryRequest $request): RedirectResponse
    {
        $this->authorize('create', PriceHistory::class);

        PriceHistory::create($request->validated());

        return redirect()
            ->route('admin.prices.index')
            ->with('success', 'Data harga berhasil ditambahkan.');
    }

    public function edit(PriceHistory $price): Response
    {
        $this->authorize('update', $price);

        return Inertia::render('Admin/Prices/Form', [
            'price' => $price->load(['chiliType:id,name', 'location:id,province,city']),
            'chiliTypes' => ChiliType::orderBy('name')->get(['id', 'name']),
            'locations' => Location::orderBy('province')->orderBy('city')->get(['id', 'province', 'city']),
        ]);
    }

    public function update(UpdatePriceHistoryRequest $request, PriceHistory $price): RedirectResponse
    {
        $this->authorize('update', $price);

        $price->update($request->validated());

        return redirect()
            ->route('admin.prices.index')
            ->with('success', 'Data harga berhasil diperbarui.');
    }

    public function destroy(PriceHistory $price): RedirectResponse
    {
        $this->authorize('delete', $price);

        $price->delete();

        return redirect()
            ->route('admin.prices.index')
            ->with('success', 'Data harga berhasil dihapus.');
    }

    public function import(ImportPriceHistoryRequest $request, PriceImportService $importService): RedirectResponse
    {
        $this->authorize('import', PriceHistory::class);

        try {
            $result = $importService->importFromCsv($request->file('file'));
        } catch (RuntimeException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with(
            'success',
            "Import selesai. {$result['imported']} data berhasil, {$result['skipped']} data dilewati.",
        );
    }
}
