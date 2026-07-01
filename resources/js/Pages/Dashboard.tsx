import DashboardCard from '@/Components/ChiliSense/DashboardCard';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import PriceChart from '@/Components/ChiliSense/PriceChart';
import WeatherCard from '@/Components/ChiliSense/WeatherCard';
import FarmerLayout from '@/Layouts/FarmerLayout';
import { Head } from '@inertiajs/react';
import {
    BanknotesIcon,
    BeakerIcon,
    ChartBarIcon,
    CheckBadgeIcon,
    CloudIcon,
    ShieldCheckIcon,
    SparklesIcon,
    SunIcon,
} from '@heroicons/react/24/outline';

const weather = [
    { label: 'Suhu', value: '28,4°C', icon: SunIcon },
    { label: 'Curah Hujan', value: '12 mm', icon: BeakerIcon },
    { label: 'Kelembaban', value: '78%', icon: CloudIcon },
];

const activities = [
    ['Cabai rawit merah', 'Prediksi panen 18 Agustus 2026', 'Rp 55.000/kg'],
    ['Cabai merah besar', 'Prediksi panen 2 September 2026', 'Rp 52.000/kg'],
    ['Cabai keriting', 'Prediksi panen 11 September 2026', 'Rp 49.000/kg'],
];

export default function Dashboard() {
    return (
        <FarmerLayout>
            <Head title="Dashboard Petani" />

            <div className="space-y-6">
                <PageHeader
                    eyebrow="Ringkasan Hari Ini"
                    title="Keputusan tanam cabai berbasis data."
                    description="Pantau harga, cuaca, risiko, dan rekomendasi AI untuk membantu menentukan waktu tanam dan panen."
                />

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    <DashboardCard
                        title="Harga Cabai Saat Ini"
                        value="Rp 43.000/kg"
                        description="Rata-rata pasar regional hari ini."
                        icon={BanknotesIcon}
                    />
                    <DashboardCard
                        title="Prediksi Saat Panen"
                        value="Rp 52.000/kg"
                        description="Estimasi untuk masa panen 90 hari."
                        icon={ChartBarIcon}
                        tone="emerald"
                    />
                    <DashboardCard
                        title="Risiko Pasar"
                        value="Rendah"
                        description="Volatilitas harga masih terkendali."
                        icon={ShieldCheckIcon}
                        tone="gray"
                    />
                    <DashboardCard
                        title="Rekomendasi AI"
                        value="Layak Tanam"
                        description="Peluang margin panen positif."
                        icon={CheckBadgeIcon}
                        tone="amber"
                    />
                </div>

                <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
                    <PriceChart />

                    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-950">
                                    Panel Cuaca
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Kondisi lokasi terpilih.
                                </p>
                            </div>
                            <SparklesIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="mt-6 space-y-4">
                            {weather.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <WeatherCard
                                        key={item.label}
                                        label={item.label}
                                        value={item.value}
                                        icon={Icon}
                                    />
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div id="history" className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-950">
                            Riwayat Prediksi
                        </h3>
                        <span className="rounded-lg bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                            Dummy Data
                        </span>
                    </div>
                    <div className="mt-5 divide-y divide-gray-100">
                        {activities.map(([crop, date, price]) => (
                            <div key={crop} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="font-medium text-gray-950">{crop}</p>
                                    <p className="text-sm text-gray-500">{date}</p>
                                </div>
                                <p className="font-semibold text-green-700">{price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </FarmerLayout>
    );
}
