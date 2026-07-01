import PageHeader from '@/Components/ChiliSense/PageHeader';
import PriceChart from '@/Components/ChiliSense/PriceChart';
import PredictionResultCard from '@/Components/ChiliSense/PredictionResultCard';
import FarmerLayout from '@/Layouts/FarmerLayout';
import { Head } from '@inertiajs/react';
import {
    BanknotesIcon,
    CalendarDaysIcon,
    ChartBarSquareIcon,
    CheckBadgeIcon,
    CurrencyDollarIcon,
    MapPinIcon,
    ScaleIcon,
    ShieldCheckIcon,
} from '@heroicons/react/24/outline';

const chiliTypes = ['Cabai Rawit Merah', 'Cabai Merah Besar', 'Cabai Keriting', 'Cabai Hijau'];
const locations = ['Kab. Garut, Jawa Barat', 'Kab. Kediri, Jawa Timur', 'Kab. Sleman, DI Yogyakarta', 'Kab. Lombok Timur, NTB'];

export default function Prediction() {
    return (
        <FarmerLayout>
            <Head title="Prediksi Harga" />

            <div className="space-y-6">
                <PageHeader
                    eyebrow="Simulasi Prediksi"
                    title="Prediksi harga dan kelayakan tanam."
                    description="Gunakan dummy data untuk melihat alur UI prediksi sebelum integrasi model AI dan database produksi."
                />

                <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
                    <form className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                        <h3 className="text-lg font-semibold text-gray-950">
                            Form Prediksi
                        </h3>
                        <div className="mt-6 space-y-5">
                            <label className="block">
                                <span className="text-sm font-medium text-gray-700">
                                    Jenis Cabai
                                </span>
                                <select className="mt-2 w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-green-500 focus:ring-green-500">
                                    {chiliTypes.map((type) => (
                                        <option key={type}>{type}</option>
                                    ))}
                                </select>
                            </label>

                            <label className="block">
                                <span className="text-sm font-medium text-gray-700">
                                    Lokasi
                                </span>
                                <select className="mt-2 w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-green-500 focus:ring-green-500">
                                    {locations.map((location) => (
                                        <option key={location}>{location}</option>
                                    ))}
                                </select>
                            </label>

                            <label className="block">
                                <span className="text-sm font-medium text-gray-700">
                                    Tanggal Tanam
                                </span>
                                <input
                                    type="date"
                                    defaultValue="2026-07-10"
                                    className="mt-2 w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-green-500 focus:ring-green-500"
                                />
                            </label>

                            <label className="block">
                                <span className="text-sm font-medium text-gray-700">
                                    Luas Lahan
                                </span>
                                <div className="mt-2 flex rounded-lg shadow-sm">
                                    <input
                                        type="number"
                                        defaultValue="1.5"
                                        step="0.1"
                                        className="w-full rounded-l-lg border-gray-300 text-sm focus:border-green-500 focus:ring-green-500"
                                    />
                                    <span className="inline-flex items-center rounded-r-lg border border-l-0 border-gray-300 bg-gray-50 px-3 text-sm text-gray-500">
                                        hektare
                                    </span>
                                </div>
                            </label>

                            <button
                                type="button"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
                            >
                                <ChartBarSquareIcon className="h-5 w-5" />
                                Prediksi Sekarang
                            </button>
                        </div>
                    </form>

                    <div className="space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <PredictionResultCard
                                title="Prediksi Harga"
                                value="Rp 52.000/kg"
                                description="Estimasi harga saat panen."
                                icon={BanknotesIcon}
                            />
                            <PredictionResultCard
                                title="Rentang Harga"
                                value="Rp 47.000 - Rp 56.000"
                                description="Batas bawah dan atas prediksi."
                                icon={ScaleIcon}
                            />
                            <PredictionResultCard
                                title="Risiko"
                                value="Rendah"
                                description="Pasar cenderung stabil."
                                icon={ShieldCheckIcon}
                            />
                            <PredictionResultCard
                                title="Estimasi Laba"
                                value="Rp 75.000.000"
                                description="Setelah estimasi biaya produksi."
                                icon={CurrencyDollarIcon}
                            />
                        </div>

                        <div id="profit" className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-950">
                                        Rekomendasi AI
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-gray-600">
                                        Layak Tanam. Kondisi harga panen diproyeksikan lebih tinggi dari harga saat ini, dengan risiko pasar rendah dan cuaca stabil.
                                    </p>
                                </div>
                                <div className="rounded-lg bg-green-50 p-3 text-green-700 ring-1 ring-green-100">
                                    <CheckBadgeIcon className="h-6 w-6" />
                                </div>
                            </div>
                            <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4">
                                    <CalendarDaysIcon className="h-5 w-5 text-green-700" />
                                    <div>
                                        <p className="text-xs text-gray-500">Estimasi Panen</p>
                                        <p className="text-sm font-semibold text-gray-950">8 Oktober 2026</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4">
                                    <MapPinIcon className="h-5 w-5 text-green-700" />
                                    <div>
                                        <p className="text-xs text-gray-500">Lokasi</p>
                                        <p className="text-sm font-semibold text-gray-950">Garut, Jawa Barat</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <PriceChart />
            </div>
        </FarmerLayout>
    );
}
