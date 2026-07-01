import DashboardCard from '@/Components/ChiliSense/DashboardCard';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import FarmerLayout from '@/Layouts/FarmerLayout';
import { Head } from '@inertiajs/react';
import {
    BanknotesIcon,
    CurrencyDollarIcon,
    ScaleIcon,
    SparklesIcon,
} from '@heroicons/react/24/outline';

export default function Profit() {
    return (
        <FarmerLayout>
            <Head title="Estimasi Keuntungan" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Estimasi Keuntungan"
                    title="Simulasi laba panen cabai."
                    description="Dummy data untuk memperkirakan pendapatan, biaya produksi, dan laba bersih."
                />
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    <DashboardCard title="Pendapatan Kotor" value="Rp 117.000.000" description="Harga prediksi dikali estimasi hasil." icon={BanknotesIcon} />
                    <DashboardCard title="Total Biaya" value="Rp 42.000.000" description="Benih, pupuk, tenaga kerja, dan biaya lain." icon={ScaleIcon} tone="gray" />
                    <DashboardCard title="Laba Bersih" value="Rp 75.000.000" description="Proyeksi bersih untuk 1,5 hektare." icon={CurrencyDollarIcon} tone="emerald" />
                    <DashboardCard title="Status" value="Menarik" description="Margin masih layak untuk tanam." icon={SparklesIcon} tone="amber" />
                </div>
            </div>
        </FarmerLayout>
    );
}
