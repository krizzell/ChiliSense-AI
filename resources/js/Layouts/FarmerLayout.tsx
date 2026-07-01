import Navbar from '@/Components/ChiliSense/Navbar';
import Sidebar, { SidebarItem } from '@/Components/ChiliSense/Sidebar';
import {
    AcademicCapIcon,
    ChartBarSquareIcon,
    ClockIcon,
    CurrencyDollarIcon,
    HomeIcon,
    UserCircleIcon,
} from '@heroicons/react/24/outline';
import { PropsWithChildren, useState } from 'react';

const farmerMenu: SidebarItem[] = [
    { label: 'Dashboard', href: '/dashboard', icon: HomeIcon },
    { label: 'Prediksi Harga', href: '/predictions', icon: ChartBarSquareIcon },
    { label: 'Estimasi Keuntungan', href: '/profit', icon: CurrencyDollarIcon },
    { label: 'Riwayat Prediksi', href: '/history', icon: ClockIcon },
    { label: 'Edukasi', href: '/education', icon: AcademicCapIcon },
    { label: 'Profil', href: '/profile', icon: UserCircleIcon },
];

export default function FarmerLayout({ children }: PropsWithChildren) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const currentPath = window.location.pathname;

    return (
        <div className="min-h-screen bg-gray-50">
            <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 lg:block">
                <Sidebar items={farmerMenu} currentPath={currentPath} />
            </aside>

            {sidebarOpen ? (
                <div className="fixed inset-0 z-40 lg:hidden">
                    <button
                        className="absolute inset-0 bg-gray-950/40"
                        type="button"
                        aria-label="Tutup sidebar"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <div className="relative h-full w-72">
                        <Sidebar items={farmerMenu} currentPath={currentPath} />
                    </div>
                </div>
            ) : null}

            <div className="lg:pl-72">
                <Navbar
                    title="Dashboard Petani"
                    subtitle="Monitoring keputusan tanam"
                    actionHref="/predictions"
                    actionLabel="Prediksi Sekarang"
                    onOpenSidebar={() => setSidebarOpen(true)}
                />
                <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
            </div>
        </div>
    );
}
