import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { ComponentType } from 'react';

export type SidebarItem = {
    label: string;
    href: string;
    icon: ComponentType<{ className?: string }>;
};

type SidebarProps = {
    items: SidebarItem[];
    currentPath: string;
    title?: string;
    subtitle?: string;
};

export default function Sidebar({
    items,
    currentPath,
    title = 'ChiliSense AI',
    subtitle = 'AgriTech Intelligence',
}: SidebarProps) {
    return (
        <div className="flex h-full flex-col border-r border-gray-200 bg-white">
            <div className="flex h-16 items-center gap-3 border-b border-gray-200 px-6">
                <ApplicationLogo className="h-10 w-10 text-green-600" />
                <div>
                    <p className="text-base font-semibold text-gray-950">{title}</p>
                    <p className="text-xs font-medium text-green-600">{subtitle}</p>
                </div>
            </div>

            <nav className="flex-1 space-y-1 px-4 py-5">
                {items.map((item) => {
                    const Icon = item.icon;
                    const itemPath = item.href.split('#')[0];
                    const isActive =
                        currentPath === itemPath ||
                        (itemPath !== '/' && currentPath.startsWith(itemPath));

                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                                isActive
                                    ? 'bg-green-50 text-green-700'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-950'
                            }`}
                        >
                            <Icon className="h-5 w-5" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-gray-200 p-4">
                <div className="rounded-lg bg-gray-950 p-4 text-white">
                    <p className="text-sm font-semibold">AI Siap Menganalisis</p>
                    <p className="mt-2 text-xs leading-5 text-gray-300">
                        Prediksi harga, cuaca, dan risiko pasar dalam satu dashboard.
                    </p>
                </div>
            </div>
        </div>
    );
}
