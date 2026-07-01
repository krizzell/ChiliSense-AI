import DashboardCard from '@/Components/ChiliSense/DashboardCard';
import FlashMessage from '@/Components/ChiliSense/Admin/FlashMessage';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import PriceChart from '@/Components/ChiliSense/PriceChart';
import AdminLayout from '@/Layouts/AdminLayout';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';
import {
    BookOpenIcon,
    ChartBarSquareIcon,
    MapPinIcon,
    PresentationChartLineIcon,
    TagIcon,
    UsersIcon,
} from '@heroicons/react/24/outline';

type PriceTrendPoint = {
    date: string;
    price: number;
};

type Props = PageProps<{
    stats: {
        farmers: number;
        predictions: number;
        prices: number;
        locations: number;
        articles: number;
        chiliTypes: number;
    };
    priceTrend: PriceTrendPoint[];
}>;

export default function Dashboard({ stats, priceTrend }: Props) {
    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Dashboard"
                    title="Pusat kendali data ChiliSense AI."
                    description="Pantau data petani, prediksi, harga, lokasi, dan artikel edukasi secara real-time."
                />
                <FlashMessage />
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
                    <DashboardCard title="Total Petani" value={stats.farmers.toLocaleString('id-ID')} description="Pengguna role petani." icon={UsersIcon} />
                    <DashboardCard title="Total Prediksi" value={stats.predictions.toLocaleString('id-ID')} description="Prediksi tersimpan." icon={PresentationChartLineIcon} tone="emerald" />
                    <DashboardCard title="Data Harga" value={stats.prices.toLocaleString('id-ID')} description="Record historis harga." icon={ChartBarSquareIcon} tone="gray" />
                    <DashboardCard title="Lokasi" value={stats.locations.toLocaleString('id-ID')} description="Wilayah terpantau." icon={MapPinIcon} tone="amber" />
                    <DashboardCard title="Artikel" value={stats.articles.toLocaleString('id-ID')} description="Konten edukasi published." icon={BookOpenIcon} />
                    <DashboardCard title="Jenis Cabai" value={stats.chiliTypes.toLocaleString('id-ID')} description="Varietas terdaftar." icon={TagIcon} />
                </div>
                <PriceChart
                    points={priceTrend.map((item) => item.price)}
                    labels={priceTrend.map((item) => item.date)}
                    title="Rata-rata Harga Cabai"
                    description="Tren harga agregat dari seluruh jenis cabai dan lokasi."
                />
            </div>
        </AdminLayout>
    );
}
