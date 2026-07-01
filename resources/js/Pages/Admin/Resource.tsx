import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';

type ResourceKey = 'chili-types' | 'locations' | 'prices' | 'weather' | 'articles' | 'users';

type ResourceProps = {
    resource: ResourceKey;
};

const resourceConfig: Record<ResourceKey, { title: string; description: string; columns: string[]; rows: string[][] }> = {
    'chili-types': {
        title: 'Master Data Jenis Cabai',
        description: 'Kelola jenis cabai dan durasi pertumbuhan.',
        columns: ['Nama', 'Durasi Tumbuh', 'Status'],
        rows: [['Cabai Rawit Merah', '90 hari', 'Aktif'], ['Cabai Merah Besar', '95 hari', 'Aktif']],
    },
    locations: {
        title: 'Master Data Lokasi',
        description: 'Kelola provinsi, kota, dan koordinat wilayah pantau.',
        columns: ['Provinsi', 'Kota', 'Status'],
        rows: [['Jawa Barat', 'Garut', 'Aktif'], ['Jawa Timur', 'Kediri', 'Aktif']],
    },
    prices: {
        title: 'Data Harga',
        description: 'Kelola data harga historis cabai.',
        columns: ['Jenis Cabai', 'Lokasi', 'Harga'],
        rows: [['Cabai Rawit Merah', 'Garut', 'Rp 43.000/kg'], ['Cabai Merah Besar', 'Kediri', 'Rp 41.500/kg']],
    },
    weather: {
        title: 'Data Cuaca',
        description: 'Kelola data suhu, hujan, dan kelembaban lokasi.',
        columns: ['Lokasi', 'Suhu', 'Kelembaban'],
        rows: [['Garut', '28,4 C', '78%'], ['Kediri', '30,1 C', '72%']],
    },
    articles: {
        title: 'Artikel Edukasi',
        description: 'Kelola konten edukasi petani.',
        columns: ['Kategori', 'Judul', 'Status'],
        rows: [['Teknik Budidaya', 'Jarak Tanam Cabai', 'Draft'], ['Tips Panen', 'Sortasi Cabai', 'Published']],
    },
    users: {
        title: 'Manajemen Pengguna',
        description: 'Kelola akun admin dan petani.',
        columns: ['Nama', 'Email', 'Role'],
        rows: [['Admin ChiliSense', 'admin@chilisense.test', 'admin'], ['Petani Demo', 'petani@chilisense.test', 'petani']],
    },
};

export default function Resource({ resource }: ResourceProps) {
    const config = resourceConfig[resource];

    return (
        <AdminLayout>
            <Head title={config.title} />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title={config.title}
                    description={config.description}
                />
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                        <h3 className="text-lg font-semibold text-gray-950">Dummy Data</h3>
                        <button type="button" className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white">
                            Tambah Data
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50 text-left text-gray-500">
                                <tr>
                                    {config.columns.map((column) => (
                                        <th key={column} className="px-5 py-3 font-semibold">{column}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {config.rows.map((row) => (
                                    <tr key={row.join('-')}>
                                        {row.map((cell) => (
                                            <td key={cell} className="px-5 py-4 text-gray-700">{cell}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
