import AdminPagination from '@/Components/ChiliSense/Admin/AdminPagination';
import DeleteButton from '@/Components/ChiliSense/Admin/DeleteButton';
import FlashMessage from '@/Components/ChiliSense/Admin/FlashMessage';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import TextInput from '@/Components/TextInput';
import AdminLayout from '@/Layouts/AdminLayout';
import { PageProps, Paginated, User } from '@/types';
import { locationLabel } from '@/utils/format';
import { Head, Link, router } from '@inertiajs/react';
import { FormEvent } from 'react';

type Props = PageProps<{
    users: Paginated<User>;
    filters: { search: string; role: string };
}>;

export default function Index({ users, filters }: Props) {
    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        router.get(route('admin.users.index'), {
            search: String(formData.get('search') ?? ''),
            role: String(formData.get('role') ?? ''),
        }, {
            preserveState: true,
            replace: true,
        });
    };

    return (
        <AdminLayout>
            <Head title="Manajemen Pengguna" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title="Manajemen Pengguna"
                    description="Kelola akun admin dan petani."
                />
                <FlashMessage />
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                    <form onSubmit={submit} className="flex flex-col gap-3 border-b border-gray-200 px-5 py-4 sm:flex-row">
                        <TextInput
                            name="search"
                            defaultValue={filters.search}
                            placeholder="Cari nama atau email..."
                            className="w-full sm:max-w-xs"
                        />
                        <select
                            name="role"
                            defaultValue={filters.role}
                            className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        >
                            <option value="">Semua role</option>
                            <option value="admin">Admin</option>
                            <option value="petani">Petani</option>
                        </select>
                        <button
                            type="submit"
                            className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200"
                        >
                            Filter
                        </button>
                    </form>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50 text-left text-gray-500">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Nama</th>
                                    <th className="px-5 py-3 font-semibold">Email</th>
                                    <th className="px-5 py-3 font-semibold">Role</th>
                                    <th className="px-5 py-3 font-semibold">Lokasi</th>
                                    <th className="px-5 py-3 font-semibold">Status</th>
                                    <th className="px-5 py-3 font-semibold">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {users.data.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-5 py-4 font-medium text-gray-900">{item.name}</td>
                                        <td className="px-5 py-4 text-gray-700">{item.email}</td>
                                        <td className="px-5 py-4 capitalize text-gray-700">{item.role}</td>
                                        <td className="px-5 py-4 text-gray-600">{locationLabel(item.location)}</td>
                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                                                    item.is_active
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-red-100 text-red-700'
                                                }`}
                                            >
                                                {item.is_active ? 'Aktif' : 'Nonaktif'}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-4">
                                                <Link
                                                    href={route('admin.users.edit', item.id)}
                                                    className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                >
                                                    Edit
                                                </Link>
                                                <DeleteButton href={route('admin.users.destroy', item.id)} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <AdminPagination pagination={users} />
                </div>
            </div>
        </AdminLayout>
    );
}
