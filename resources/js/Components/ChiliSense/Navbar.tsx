import { PageProps } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    ArrowLeftStartOnRectangleIcon,
    Bars3Icon,
} from '@heroicons/react/24/outline';

type NavbarProps = {
    title: string;
    subtitle: string;
    actionHref?: string;
    actionLabel?: string;
    onOpenSidebar: () => void;
};

export default function Navbar({
    title,
    subtitle,
    actionHref,
    actionLabel,
    onOpenSidebar,
}: NavbarProps) {
    const { auth } = usePage<PageProps>().props;

    return (
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/90 backdrop-blur">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <button
                    type="button"
                    className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
                    onClick={onOpenSidebar}
                    aria-label="Buka sidebar"
                >
                    <Bars3Icon className="h-6 w-6" />
                </button>
                <div className="hidden sm:block">
                    <p className="text-sm font-medium text-gray-500">{subtitle}</p>
                    <h1 className="text-lg font-semibold text-gray-950">{title}</h1>
                </div>
                <div className="flex items-center gap-3">
                    {actionHref && actionLabel ? (
                        <Link
                            href={actionHref}
                            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
                        >
                            {actionLabel}
                        </Link>
                    ) : null}
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-semibold text-gray-950">{auth.user.name}</p>
                        <p className="text-xs capitalize text-gray-500">{auth.user.role ?? 'petani'}</p>
                    </div>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 hover:text-gray-950"
                        title="Keluar"
                    >
                        <ArrowLeftStartOnRectangleIcon className="h-5 w-5" />
                    </Link>
                </div>
            </div>
        </header>
    );
}
