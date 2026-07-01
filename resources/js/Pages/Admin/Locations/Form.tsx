import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { Location, PageProps } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

type Props = PageProps<{
    location: Location | null;
}>;

export default function Form({ location }: Props) {
    const isEditing = Boolean(location);
    const { data, setData, post, put, processing, errors } = useForm({
        province: location?.province ?? '',
        city: location?.city ?? '',
        latitude: location?.latitude?.toString() ?? '',
        longitude: location?.longitude?.toString() ?? '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (isEditing && location) {
            put(route('admin.locations.update', location.id));
            return;
        }

        post(route('admin.locations.store'));
    };

    return (
        <AdminLayout>
            <Head title={isEditing ? 'Edit Lokasi' : 'Tambah Lokasi'} />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title={isEditing ? 'Edit Lokasi' : 'Tambah Lokasi'}
                    description="Lengkapi data wilayah untuk pemantauan harga dan cuaca."
                />
                <form onSubmit={submit} className="max-w-2xl space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <div>
                        <InputLabel htmlFor="province" value="Provinsi" />
                        <TextInput
                            id="province"
                            className="mt-1 block w-full"
                            value={data.province}
                            onChange={(e) => setData('province', e.target.value)}
                            required
                        />
                        <InputError message={errors.province} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="city" value="Kota/Kabupaten" />
                        <TextInput
                            id="city"
                            className="mt-1 block w-full"
                            value={data.city}
                            onChange={(e) => setData('city', e.target.value)}
                            required
                        />
                        <InputError message={errors.city} className="mt-2" />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <InputLabel htmlFor="latitude" value="Latitude" />
                            <TextInput
                                id="latitude"
                                type="number"
                                step="any"
                                className="mt-1 block w-full"
                                value={data.latitude}
                                onChange={(e) => setData('latitude', e.target.value)}
                            />
                            <InputError message={errors.latitude} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="longitude" value="Longitude" />
                            <TextInput
                                id="longitude"
                                type="number"
                                step="any"
                                className="mt-1 block w-full"
                                value={data.longitude}
                                onChange={(e) => setData('longitude', e.target.value)}
                            />
                            <InputError message={errors.longitude} className="mt-2" />
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <PrimaryButton disabled={processing}>
                            {isEditing ? 'Simpan Perubahan' : 'Simpan'}
                        </PrimaryButton>
                        <Link href={route('admin.locations.index')} className="text-sm text-gray-600 hover:text-gray-900">
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
