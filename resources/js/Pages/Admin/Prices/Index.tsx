import AdminPagination from '@/Components/ChiliSense/Admin/AdminPagination';
import DeleteButton from '@/Components/ChiliSense/Admin/DeleteButton';
import FlashMessage from '@/Components/ChiliSense/Admin/FlashMessage';
import SearchBar from '@/Components/ChiliSense/Admin/SearchBar';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { PageProps, Paginated, PriceHistory } from '@/types';
import { formatCurrency, formatDate, locationLabel } from '@/utils/format';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

type Props = PageProps<{
    prices: Paginated<PriceHistory>;
    filters: { search: string };
}>;

export default function Index({ prices, filters }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm<{ file: File | null }>({
        file: null,
    });

    const submitImport = (event: FormEvent) => {
        event.preventDefault();
        post(route('admin.prices.import'), {
            forceFormData: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <AdminLayout>
            <Head title="Data Harga" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title="Data Harga"
                    description="Kelola data harga historis cabai per jenis dan lokasi."
                />
                <FlashMessage />
                <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                    <h3 className="text-sm font-semibold text-gray-900">Import CSV</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Format kolom: chili_type, location, price, recorded_at (YYYY-MM-DD)
                    </p>
                    <form onSubmit={submitImport} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
                        <div className="flex-1">
                            <input
                                type="file"
                                accept=".csv,text/csv"
                                onChange={(e) => setData('file', e.target.files?.[0] ?? null)}
                                className="block w-full text-sm text-gray-600"
                            />
                            {errors.file ? <p className="mt-2 text-sm text-red-600">{errors.file}</p> : null}
                        </div>
                        <button
                            type="submit"
                            disabled={processing || !data.file}
                            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-50"
                        >
                            Import CSV
                        </button>
                    </form>
                </div>
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                    <SearchBar
                        search={filters.search}
                        placeholder="Cari jenis cabai atau kota..."
                        createHref={route('admin.prices.create')}
                        createLabel="Tambah Harga"
                    />
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50 text-left text-gray-500">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Tanggal</th>
                                    <th className="px-5 py-3 font-semibold">Jenis Cabai</th>
                                    <th className="px-5 py-3 font-semibold">Lokasi</th>
                                    <th className="px-5 py-3 font-semibold">Harga</th>
                                    <th className="px-5 py-3 font-semibold">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {prices.data.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-5 py-4 text-gray-700">{formatDate(item.recorded_at)}</td>
                                        <td className="px-5 py-4 text-gray-900">{item.chili_type?.name ?? '-'}</td>
                                        <td className="px-5 py-4 text-gray-700">{locationLabel(item.location)}</td>
                                        <td className="px-5 py-4 font-medium text-gray-900">{formatCurrency(item.price)}</td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-4">
                                                <Link
                                                    href={route('admin.prices.edit', item.id)}
                                                    className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                >
                                                    Edit
                                                </Link>
                                                <DeleteButton href={route('admin.prices.destroy', item.id)} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <AdminPagination pagination={prices} />
                </div>
            </div>
        </AdminLayout>
    );
}
