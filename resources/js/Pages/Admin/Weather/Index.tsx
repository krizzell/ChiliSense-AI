import AdminPagination from '@/Components/ChiliSense/Admin/AdminPagination';
import DeleteButton from '@/Components/ChiliSense/Admin/DeleteButton';
import FlashMessage from '@/Components/ChiliSense/Admin/FlashMessage';
import SearchBar from '@/Components/ChiliSense/Admin/SearchBar';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { PageProps, Paginated, WeatherData } from '@/types';
import { formatDate, locationLabel } from '@/utils/format';
import { Head, Link } from '@inertiajs/react';

type Props = PageProps<{
    weatherData: Paginated<WeatherData>;
    filters: { search: string };
}>;

export default function Index({ weatherData, filters }: Props) {
    return (
        <AdminLayout>
            <Head title="Data Cuaca" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title="Data Cuaca"
                    description="Kelola data suhu, hujan, dan kelembaban per lokasi."
                />
                <FlashMessage />
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                    <SearchBar
                        search={filters.search}
                        placeholder="Cari lokasi..."
                        createHref={route('admin.weather.create')}
                        createLabel="Tambah Data Cuaca"
                    />
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50 text-left text-gray-500">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Tanggal</th>
                                    <th className="px-5 py-3 font-semibold">Lokasi</th>
                                    <th className="px-5 py-3 font-semibold">Suhu</th>
                                    <th className="px-5 py-3 font-semibold">Kelembaban</th>
                                    <th className="px-5 py-3 font-semibold">Curah Hujan</th>
                                    <th className="px-5 py-3 font-semibold">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {weatherData.data.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-5 py-4 text-gray-700">{formatDate(item.recorded_at)}</td>
                                        <td className="px-5 py-4 text-gray-900">{locationLabel(item.location)}</td>
                                        <td className="px-5 py-4 text-gray-700">{item.temperature ?? '-'} °C</td>
                                        <td className="px-5 py-4 text-gray-700">{item.humidity ?? '-'}%</td>
                                        <td className="px-5 py-4 text-gray-700">{item.rainfall ?? '-'} mm</td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-4">
                                                <Link
                                                    href={route('admin.weather.edit', item.id)}
                                                    className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                >
                                                    Edit
                                                </Link>
                                                <DeleteButton href={route('admin.weather.destroy', item.id)} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <AdminPagination pagination={weatherData} />
                </div>
            </div>
        </AdminLayout>
    );
}
