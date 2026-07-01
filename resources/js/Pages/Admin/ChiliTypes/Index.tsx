import AdminPagination from '@/Components/ChiliSense/Admin/AdminPagination';
import DeleteButton from '@/Components/ChiliSense/Admin/DeleteButton';
import FlashMessage from '@/Components/ChiliSense/Admin/FlashMessage';
import SearchBar from '@/Components/ChiliSense/Admin/SearchBar';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { ChiliType, PageProps, Paginated } from '@/types';
import { Head, Link } from '@inertiajs/react';

type Props = PageProps<{
    chiliTypes: Paginated<ChiliType>;
    filters: { search: string };
}>;

export default function Index({ chiliTypes, filters }: Props) {
    return (
        <AdminLayout>
            <Head title="Jenis Cabai" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title="Master Data Jenis Cabai"
                    description="Kelola jenis cabai dan durasi pertumbuhan."
                />
                <FlashMessage />
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                    <SearchBar
                        search={filters.search}
                        placeholder="Cari jenis cabai..."
                        createHref={route('admin.chili-types.create')}
                        createLabel="Tambah Jenis Cabai"
                    />
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50 text-left text-gray-500">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Nama</th>
                                    <th className="px-5 py-3 font-semibold">Durasi Tumbuh</th>
                                    <th className="px-5 py-3 font-semibold">Deskripsi</th>
                                    <th className="px-5 py-3 font-semibold">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {chiliTypes.data.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-5 py-4 font-medium text-gray-900">{item.name}</td>
                                        <td className="px-5 py-4 text-gray-700">{item.growth_duration_days} hari</td>
                                        <td className="px-5 py-4 text-gray-600">{item.description ?? '-'}</td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-4">
                                                <Link
                                                    href={route('admin.chili-types.edit', item.id)}
                                                    className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                >
                                                    Edit
                                                </Link>
                                                <DeleteButton href={route('admin.chili-types.destroy', item.id)} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <AdminPagination pagination={chiliTypes} />
                </div>
            </div>
        </AdminLayout>
    );
}
