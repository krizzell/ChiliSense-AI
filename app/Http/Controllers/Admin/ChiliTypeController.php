<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreChiliTypeRequest;
use App\Http\Requests\Admin\UpdateChiliTypeRequest;
use App\Models\ChiliType;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ChiliTypeController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', ChiliType::class);

        $search = $request->string('search')->toString();

        $chiliTypes = ChiliType::query()
            ->when($search, fn ($query) => $query->where('name', 'like', "%{$search}%"))
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/ChiliTypes/Index', [
            'chiliTypes' => $chiliTypes,
            'filters' => ['search' => $search],
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', ChiliType::class);

        return Inertia::render('Admin/ChiliTypes/Form', [
            'chiliType' => null,
        ]);
    }

    public function store(StoreChiliTypeRequest $request): RedirectResponse
    {
        $this->authorize('create', ChiliType::class);

        ChiliType::create($request->validated());

        return redirect()
            ->route('admin.chili-types.index')
            ->with('success', 'Jenis cabai berhasil ditambahkan.');
    }

    public function edit(ChiliType $chiliType): Response
    {
        $this->authorize('update', $chiliType);

        return Inertia::render('Admin/ChiliTypes/Form', [
            'chiliType' => $chiliType,
        ]);
    }

    public function update(UpdateChiliTypeRequest $request, ChiliType $chiliType): RedirectResponse
    {
        $this->authorize('update', $chiliType);

        $chiliType->update($request->validated());

        return redirect()
            ->route('admin.chili-types.index')
            ->with('success', 'Jenis cabai berhasil diperbarui.');
    }

    public function destroy(ChiliType $chiliType): RedirectResponse
    {
        $this->authorize('delete', $chiliType);

        $chiliType->delete();

        return redirect()
            ->route('admin.chili-types.index')
            ->with('success', 'Jenis cabai berhasil dihapus.');
    }
}
