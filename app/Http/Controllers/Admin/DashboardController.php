<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\ChiliType;
use App\Models\Location;
use App\Models\Prediction;
use App\Models\PriceHistory;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $priceTrend = PriceHistory::query()
            ->select('recorded_at', DB::raw('AVG(price) as avg_price'))
            ->groupBy('recorded_at')
            ->orderByDesc('recorded_at')
            ->limit(12)
            ->get()
            ->sortBy('recorded_at')
            ->values()
            ->map(fn ($row) => [
                'date' => Carbon::parse($row->recorded_at)->format('d M'),
                'price' => round((float) $row->avg_price, 0),
            ]);

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'farmers' => User::where('role', 'petani')->count(),
                'predictions' => Prediction::count(),
                'prices' => PriceHistory::count(),
                'locations' => Location::count(),
                'articles' => Article::where('status', 'published')->count(),
                'chiliTypes' => ChiliType::count(),
            ],
            'priceTrend' => $priceTrend,
        ]);
    }
}
