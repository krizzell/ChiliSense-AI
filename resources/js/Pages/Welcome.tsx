import SectionHeader from '@/Components/ChiliSense/SectionHeader';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowRightIcon,
    BeakerIcon,
    CheckCircleIcon,
    CloudIcon,
    CurrencyDollarIcon,
    PresentationChartLineIcon,
    ShieldCheckIcon,
    SparklesIcon,
    SunIcon,
} from '@heroicons/react/24/outline';

type WelcomeProps = {
    canLogin: boolean;
    canRegister: boolean;
};

const features = [
    {
        title: 'Prediksi Harga Cabai',
        description: 'Model AI membaca tren harga historis untuk memproyeksikan harga saat panen.',
        icon: PresentationChartLineIcon,
    },
    {
        title: 'Rekomendasi Waktu Tanam',
        description: 'Sistem membantu memilih tanggal tanam dengan peluang harga panen terbaik.',
        icon: SunIcon,
    },
    {
        title: 'Rekomendasi Waktu Panen',
        description: 'Estimasi masa panen mengikuti jenis cabai, umur tanam, dan sinyal pasar.',
        icon: CheckCircleIcon,
    },
    {
        title: 'Analisis Cuaca',
        description: 'Pantau suhu, curah hujan, kelembaban, dan risiko cuaca ekstrem.',
        icon: CloudIcon,
    },
    {
        title: 'Risiko Pasar',
        description: 'Klasifikasi risiko membantu petani mengurangi keputusan tanam spekulatif.',
        icon: ShieldCheckIcon,
    },
    {
        title: 'Estimasi Keuntungan',
        description: 'Hitung proyeksi pendapatan, biaya produksi, dan laba bersih panen.',
        icon: CurrencyDollarIcon,
    },
];

const stats = [
    ['Akurasi Prediksi', '87%'],
    ['Jumlah Data Harga', '128K+'],
    ['Lokasi Terpantau', '42'],
    ['Pengguna Aktif', '1.240'],
];

function AiDashboardIllustration() {
    return (
        <div className="relative rounded-lg border border-gray-200 bg-white p-4 shadow-2xl shadow-green-900/10">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-600">
                        AI Forecast
                    </p>
                    <p className="mt-1 text-lg font-semibold text-gray-950">
                        Cabai Merah Besar
                    </p>
                </div>
                <div className="rounded-lg bg-green-600 p-2 text-white">
                    <SparklesIcon className="h-6 w-6" />
                </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                    ['Harga Panen', 'Rp 52.000'],
                    ['Risiko', 'Rendah'],
                    ['Cuaca', 'Stabil'],
                    ['Rekomendasi', 'Layak Tanam'],
                ].map(([label, value]) => (
                    <div key={label} className="rounded-lg bg-gray-50 p-4">
                        <p className="text-xs text-gray-500">{label}</p>
                        <p className="mt-2 text-base font-semibold text-gray-950">
                            {value}
                        </p>
                    </div>
                ))}
            </div>
            <div className="mt-5 h-44 rounded-lg bg-gray-950 p-4">
                <div className="flex h-full items-end gap-2">
                    {[40, 52, 45, 62, 58, 70, 66, 78, 73, 86].map((height, index) => (
                        <div
                            key={index}
                            className="flex-1 rounded-t bg-emerald-400"
                            style={{ height: `${height}%` }}
                        />
                    ))}
                </div>
            </div>
            <div className="absolute -right-5 -top-5 hidden rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 shadow-lg sm:block">
                <p className="text-xs font-medium text-emerald-700">Prediksi naik</p>
                <p className="text-lg font-semibold text-emerald-900">+20,9%</p>
            </div>
        </div>
    );
}

export default function Welcome({ canLogin, canRegister }: WelcomeProps) {
    return (
        <>
            <Head title="Prediksi Harga Cabai Cerdas" />
            <div className="min-h-screen bg-white text-gray-950">
                <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur">
                    <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600 text-white">
                                <BeakerIcon className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-950">ChiliSense AI</p>
                                <p className="text-xs text-green-600">Smart AgriTech</p>
                            </div>
                        </Link>
                        <div className="flex items-center gap-3">
                            <Link
                                href="/admin/login"
                                className="hidden text-sm font-semibold text-gray-500 hover:text-gray-950 md:inline"
                            >
                                Admin
                            </Link>
                            {canLogin ? (
                                <Link
                                    href="/login"
                                    className="hidden text-sm font-semibold text-gray-600 hover:text-gray-950 sm:inline"
                                >
                                    Masuk
                                </Link>
                            ) : null}
                            {canRegister ? (
                                <Link
                                    href="/register"
                                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
                                >
                                    Daftar
                                </Link>
                            ) : null}
                        </div>
                    </nav>
                </header>

                <main>
                    <section className="relative overflow-hidden border-b border-gray-200 bg-gray-50">
                        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
                            <div>
                                <p className="inline-flex rounded-lg bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">
                                    Prediksi Harga Cabai Cerdas untuk Keputusan Tanam yang Lebih Tepat
                                </p>
                                <h1 className="mt-6 text-5xl font-semibold text-gray-950 sm:text-6xl">
                                    ChiliSense AI
                                </h1>
                                <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
                                    Platform berbasis AI yang membantu petani cabai menentukan waktu tanam dan panen melalui prediksi harga, analisis cuaca, dan penilaian risiko pasar.
                                </p>
                                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                    <Link
                                        href="/register"
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
                                    >
                                        Mulai Prediksi
                                        <ArrowRightIcon className="h-4 w-4" />
                                    </Link>
                                    <a
                                        href="#fitur"
                                        className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                                    >
                                        Pelajari Lebih Lanjut
                                    </a>
                                </div>
                            </div>
                            <AiDashboardIllustration />
                        </div>
                    </section>

                    <section id="fitur" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                        <SectionHeader
                            align="center"
                            eyebrow="Fitur Utama"
                            title="Satu platform untuk membaca sinyal harga, cuaca, dan risiko pasar."
                        />
                        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <div key={feature.title} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-green-700 ring-1 ring-green-100">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <h3 className="mt-5 text-lg font-semibold text-gray-950">
                                            {feature.title}
                                        </h3>
                                        <p className="mt-3 text-sm leading-6 text-gray-600">
                                            {feature.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <section className="bg-gray-50 py-20">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <SectionHeader
                                align="center"
                                eyebrow="Cara Kerja"
                                title="Dari data lapangan menjadi rekomendasi tanam dan panen."
                            />
                            <div className="mt-12 grid gap-5 md:grid-cols-3">
                                {[
                                    ['Input Data', 'Pilih jenis cabai, lokasi, tanggal tanam, dan luas lahan.'],
                                    ['AI Analisis', 'Model membaca harga historis, cuaca, musim, dan pola risiko.'],
                                    ['Rekomendasi Tanam & Panen', 'Dapatkan prediksi harga, risiko, dan estimasi laba.'],
                                ].map(([title, text], index) => (
                                    <div key={title} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-950 text-sm font-semibold text-white">
                                            {index + 1}
                                        </div>
                                        <h3 className="mt-5 text-lg font-semibold text-gray-950">
                                            {title}
                                        </h3>
                                        <p className="mt-3 text-sm leading-6 text-gray-600">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {stats.map(([label, value]) => (
                                <div key={label} className="rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm">
                                    <p className="text-3xl font-semibold text-gray-950">{value}</p>
                                    <p className="mt-2 text-sm text-gray-500">{label}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-gray-950 py-20 text-white">
                        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">
                                    Siap mencoba?
                                </p>
                                <h2 className="mt-3 max-w-3xl text-3xl font-semibold sm:text-4xl">
                                    Mulai gunakan ChiliSense AI untuk keputusan tanam yang lebih berbasis data.
                                </h2>
                            </div>
                            <Link
                                href="/register"
                                className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-gray-950 transition hover:bg-gray-100"
                            >
                                Coba Sistem
                            </Link>
                        </div>
                    </section>
                </main>

                <footer className="border-t border-gray-200 bg-white">
                    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-gray-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
                        <p>Copyright 2026 ChiliSense AI. Hak Cipta Dilindungi.</p>
                        <div className="flex flex-wrap gap-5">
                            <a href="#" className="hover:text-gray-950">Tentang</a>
                            <a href="#" className="hover:text-gray-950">Kontak</a>
                            <a href="#" className="hover:text-gray-950">Tim Pengembang</a>
                            <a href="#" className="hover:text-gray-950">Hak Cipta</a>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
