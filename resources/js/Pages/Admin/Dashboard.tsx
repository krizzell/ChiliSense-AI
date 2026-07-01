import DashboardCard from '@/Components/ChiliSense/DashboardCard';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import PriceChart from '@/Components/ChiliSense/PriceChart';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import {
    BookOpenIcon,
    ChartBarSquareIcon,
    MapPinIcon,
    PresentationChartLineIcon,
    UsersIcon,
} from '@heroicons/react/24/outline';

export default function Dashboard() {
    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Dashboard"
                    title="Pusat kendali data ChiliSense AI."
                    description="Pantau data petani, prediksi, harga, lokasi, dan artikel edukasi menggunakan dummy data."
                />
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
                    <DashboardCard title="Total Petani" value="1.240" description="Pengguna role petani." icon={UsersIcon} />
                    <DashboardCard title="Total Prediksi" value="8.920" description="Simulasi prediksi dibuat." icon={PresentationChartLineIcon} tone="emerald" />
                    <DashboardCard title="Total Data Harga" value="128K" description="Record historis harga." icon={ChartBarSquareIcon} tone="gray" />
                    <DashboardCard title="Total Lokasi" value="42" description="Wilayah terpantau." icon={MapPinIcon} tone="amber" />
                    <DashboardCard title="Total Artikel" value="36" description="Konten edukasi aktif." icon={BookOpenIcon} />
                </div>
                <PriceChart />
            </div>
        </AdminLayout>
    );
}
