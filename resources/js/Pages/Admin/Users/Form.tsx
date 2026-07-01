import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { Location, PageProps, User } from '@/types';
import { locationLabel } from '@/utils/format';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

type Props = PageProps<{
    user: User;
    locations: Location[];
}>;

export default function Form({ user, locations }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        phone: user.phone ?? '',
        role: user.role ?? 'petani',
        location_id: user.location_id?.toString() ?? '',
        land_area: user.land_area?.toString() ?? '',
        is_active: user.is_active ?? true,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        put(route('admin.users.update', user.id));
    };

    return (
        <AdminLayout>
            <Head title="Edit Pengguna" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title="Edit Pengguna"
                    description="Perbarui profil dan status akun pengguna."
                />
                <form onSubmit={submit} className="max-w-2xl space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <div>
                        <InputLabel htmlFor="name" value="Nama" />
                        <TextInput
                            id="name"
                            className="mt-1 block w-full"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                        />
                        <InputError message={errors.name} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="email" value="Email" />
                        <TextInput
                            id="email"
                            type="email"
                            className="mt-1 block w-full"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            required
                        />
                        <InputError message={errors.email} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="phone" value="Telepon" />
                        <TextInput
                            id="phone"
                            className="mt-1 block w-full"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                        />
                        <InputError message={errors.phone} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="role" value="Role" />
                        <select
                            id="role"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value as 'admin' | 'petani')}
                            required
                        >
                            <option value="petani">Petani</option>
                            <option value="admin">Admin</option>
                        </select>
                        <InputError message={errors.role} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="location_id" value="Lokasi" />
                        <select
                            id="location_id"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            value={data.location_id}
                            onChange={(e) => setData('location_id', e.target.value)}
                        >
                            <option value="">Pilih lokasi</option>
                            {locations.map((item) => (
                                <option key={item.id} value={item.id}>{locationLabel(item)}</option>
                            ))}
                        </select>
                        <InputError message={errors.location_id} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="land_area" value="Luas Lahan (ha)" />
                        <TextInput
                            id="land_area"
                            type="number"
                            step="any"
                            min={0}
                            className="mt-1 block w-full"
                            value={data.land_area}
                            onChange={(e) => setData('land_area', e.target.value)}
                        />
                        <InputError message={errors.land_area} className="mt-2" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="is_active"
                            checked={data.is_active}
                            onChange={(e) => setData('is_active', e.target.checked)}
                        />
                        <InputLabel htmlFor="is_active" value="Akun aktif" />
                        <InputError message={errors.is_active} className="mt-2" />
                    </div>
                    <div className="flex items-center gap-3">
                        <PrimaryButton disabled={processing}>Simpan Perubahan</PrimaryButton>
                        <Link href={route('admin.users.index')} className="text-sm text-gray-600 hover:text-gray-900">
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
