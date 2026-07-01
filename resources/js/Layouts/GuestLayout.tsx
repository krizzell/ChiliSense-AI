import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import {
    ChartBarSquareIcon,
    CloudIcon,
    CurrencyDollarIcon,
    ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import { PropsWithChildren } from 'react';

const insights = [
    { label: 'Prediksi Harga', value: 'Rp 52.000/kg', icon: ChartBarSquareIcon },
    { label: 'Risiko Pasar', value: 'Rendah', icon: ShieldCheckIcon },
    { label: 'Cuaca Lahan', value: 'Stabil', icon: CloudIcon },
    { label: 'Estimasi Laba', value: 'Rp 75 Juta', icon: CurrencyDollarIcon },
];

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-950">
            <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
                <section className="relative hidden overflow-hidden bg-gray-950 px-10 py-10 text-white lg:flex lg:flex-col lg:justify-between">
                    <div className="absolute inset-0 opacity-20">
                        <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,#10B981_0,transparent_32%),radial-gradient(circle_at_80%_30%,#16A34A_0,transparent_28%)]" />
                    </div>

                    <div className="relative">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <ApplicationLogo className="h-11 w-11 text-green-600" />
                            <div>
                                <p className="text-lg font-semibold">ChiliSense AI</p>
                                <p className="text-xs font-medium text-emerald-300">
                                    AgriTech Intelligence
                                </p>
                            </div>
                        </Link>

                        <div className="mt-20 max-w-2xl">
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
                                AI untuk petani cabai
                            </p>
                            <h1 className="mt-5 text-5xl font-semibold leading-tight">
                                Prediksi harga, cuaca, dan risiko pasar dalam satu sistem.
                            </h1>
                            <p className="mt-6 text-base leading-8 text-gray-300">
                                ChiliSense AI membantu petani, kelompok tani, dan dinas pertanian mengambil keputusan tanam yang lebih tepat berbasis data.
                            </p>
                        </div>
                    </div>

                    <div className="relative grid grid-cols-2 gap-4">
                        {insights.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div key={item.label} className="rounded-lg border border-white/10 bg-white/10 p-4 backdrop-blur">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-white/10 p-2 text-emerald-300">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <p className="text-sm text-gray-300">{item.label}</p>
                                    </div>
                                    <p className="mt-4 text-xl font-semibold">{item.value}</p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                <section className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
                    <div className="w-full max-w-md">
                        <div className="mb-8 flex items-center justify-between lg:hidden">
                            <Link href="/" className="flex items-center gap-3">
                                <ApplicationLogo className="h-10 w-10 text-green-600" />
                                <div>
                                    <p className="font-semibold">ChiliSense AI</p>
                                    <p className="text-xs text-green-600">AgriTech Intelligence</p>
                                </div>
                            </Link>
                        </div>

                        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                            {children}
                        </div>

                        <p className="mt-6 text-center text-xs leading-5 text-gray-500">
                            Copyright 2026 ChiliSense AI. Sistem informasi prediksi harga cabai berbasis AI.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}
