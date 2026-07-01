import PageHeader from '@/Components/ChiliSense/PageHeader';
import FarmerLayout from '@/Layouts/FarmerLayout';
import { Head } from '@inertiajs/react';
import {
    ArrowRightIcon,
    BanknotesIcon,
    BookOpenIcon,
    CheckCircleIcon,
    ShieldCheckIcon,
} from '@heroicons/react/24/outline';

const articles = [
    {
        category: 'Teknik Budidaya',
        title: 'Menentukan jarak tanam cabai agar produktivitas lebih stabil',
        excerpt: 'Panduan praktis mengatur jarak tanam, drainase, dan pemupukan dasar untuk musim hujan maupun kemarau.',
        icon: CheckCircleIcon,
        meta: '8 menit baca',
    },
    {
        category: 'Strategi Penjualan',
        title: 'Membaca tren harga sebelum memilih tanggal panen',
        excerpt: 'Cara membandingkan harga pasar, pasokan wilayah, dan momentum permintaan agar penjualan lebih terencana.',
        icon: BanknotesIcon,
        meta: '6 menit baca',
    },
    {
        category: 'Pengelolaan Risiko',
        title: 'Mengurangi risiko rugi saat harga cabai sedang volatil',
        excerpt: 'Strategi bertahap untuk mengelola biaya produksi, diversifikasi panen, dan kontrak pembelian.',
        icon: ShieldCheckIcon,
        meta: '7 menit baca',
    },
    {
        category: 'Tips Panen',
        title: 'Standar panen dan sortasi untuk menjaga harga jual',
        excerpt: 'Checklist panen, pengemasan, dan sortasi cabai agar kualitas tetap konsisten sampai ke pasar.',
        icon: BookOpenIcon,
        meta: '5 menit baca',
    },
];

export default function Education() {
    return (
        <FarmerLayout>
            <Head title="Edukasi" />

            <div className="space-y-6">
                <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <PageHeader
                        eyebrow="Pusat Edukasi"
                        title="Artikel praktis untuk budidaya dan keputusan pasar."
                        description="Materi singkat untuk petani, kelompok tani, dan pendamping pertanian yang ingin menggabungkan pengalaman lapangan dengan data."
                    />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    {articles.map((article) => {
                        const Icon = article.icon;

                        return (
                            <article key={article.title} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="rounded-lg bg-green-50 p-3 text-green-700 ring-1 ring-green-100">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <span className="rounded-lg bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                                        {article.meta}
                                    </span>
                                </div>
                                <p className="mt-5 text-sm font-semibold text-green-700">
                                    {article.category}
                                </p>
                                <h3 className="mt-2 text-xl font-semibold text-gray-950">
                                    {article.title}
                                </h3>
                                <p className="mt-3 text-sm leading-6 text-gray-600">
                                    {article.excerpt}
                                </p>
                                <button
                                    type="button"
                                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-950 hover:text-green-700"
                                >
                                    Baca Artikel
                                    <ArrowRightIcon className="h-4 w-4" />
                                </button>
                            </article>
                        );
                    })}
                </div>
            </div>
        </FarmerLayout>
    );
}
