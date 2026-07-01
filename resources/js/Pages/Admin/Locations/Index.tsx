import AdminPagination from '@/Components/ChiliSense/Admin/AdminPagination';
import DeleteButton from '@/Components/ChiliSense/Admin/DeleteButton';
import FlashMessage from '@/Components/ChiliSense/Admin/FlashMessage';
import SearchBar from '@/Components/ChiliSense/Admin/SearchBar';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { Location, PageProps, Paginated } from '@/types';
import { Head, Link } from '@inertiajs/react';

type Props = PageProps<{
    locations: Paginated<Location>;
    filters: { search: string };
}>;

export default function Index({ locations, filters }: Props) {
    return (
        <AdminLayout>
            <Head title="Lokasi" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title="Master Data Lokasi"
                    description="Kelola provinsi, kota, dan koordinat wilayah pantau."
                />
                <FlashMessage />
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                    <SearchBar
                        search={filters.search}
                        placeholder="Cari provinsi atau kota..."
                        createHref={route('admin.locations.create')}
                        createLabel="Tambah Lokasi"
                    />
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50 text-left text-gray-500">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Provinsi</th>
                                    <th className="px-5 py-3 font-semibold">Kota</th>
                                    <th className="px-5 py-3 font-semibold">Koordinat</th>
                                    <th className="px-5 py-3 font-semibold">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {locations.data.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-5 py-4 text-gray-900">{item.province}</td>
                                        <td className="px-5 py-4 text-gray-700">{item.city}</td>
                                        <td className="px-5 py-4 text-gray-600">
                                            {item.latitude && item.longitude
                                                ? `${item.latitude}, ${item.longitude}`
                                                : '-'}
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-4">
                                                <Link
                                                    href={route('admin.locations.edit', item.id)}
                                                    className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                >
                                                    Edit
                                                </Link>
                                                <DeleteButton href={route('admin.locations.destroy', item.id)} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <AdminPagination pagination={locations} />
                </div>
            </div>
        </AdminLayout>
    );
}
