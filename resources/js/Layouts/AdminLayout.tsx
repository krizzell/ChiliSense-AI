import Navbar from '@/Components/ChiliSense/Navbar';
import Sidebar, { SidebarItem } from '@/Components/ChiliSense/Sidebar';
import {
    BookOpenIcon,
    ChartBarSquareIcon,
    CloudIcon,
    HomeIcon,
    MapPinIcon,
    TagIcon,
    UsersIcon,
} from '@heroicons/react/24/outline';
import { PropsWithChildren, useState } from 'react';

const adminMenu: SidebarItem[] = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: HomeIcon },
    { label: 'Jenis Cabai', href: '/admin/chili-types', icon: TagIcon },
    { label: 'Lokasi', href: '/admin/locations', icon: MapPinIcon },
    { label: 'Data Harga', href: '/admin/prices', icon: ChartBarSquareIcon },
    { label: 'Data Cuaca', href: '/admin/weather', icon: CloudIcon },
    { label: 'Artikel Edukasi', href: '/admin/articles', icon: BookOpenIcon },
    { label: 'Manajemen Pengguna', href: '/admin/users', icon: UsersIcon },
];

export default function AdminLayout({ children }: PropsWithChildren) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const currentPath = window.location.pathname;

    return (
        <div className="min-h-screen bg-gray-50">
            <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 lg:block">
                <Sidebar
                    items={adminMenu}
                    currentPath={currentPath}
                    title="ChiliSense Admin"
                    subtitle="Control Panel"
                />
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
                        <Sidebar
                            items={adminMenu}
                            currentPath={currentPath}
                            title="ChiliSense Admin"
                            subtitle="Control Panel"
                        />
                    </div>
                </div>
            ) : null}

            <div className="lg:pl-72">
                <Navbar
                    title="Admin Dashboard"
                    subtitle="Manajemen data ChiliSense AI"
                    onOpenSidebar={() => setSidebarOpen(true)}
                />
                <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
            </div>
        </div>
    );
}
