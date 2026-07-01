import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { ChiliType, Location, PageProps, PriceHistory } from '@/types';
import { locationLabel } from '@/utils/format';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

type Props = PageProps<{
    price: PriceHistory | null;
    chiliTypes: ChiliType[];
    locations: Location[];
}>;

export default function Form({ price, chiliTypes, locations }: Props) {
    const isEditing = Boolean(price);
    const { data, setData, post, put, processing, errors } = useForm({
        chili_type_id: price?.chili_type_id?.toString() ?? '',
        location_id: price?.location_id?.toString() ?? '',
        price: price?.price?.toString() ?? '',
        recorded_at: price?.recorded_at?.slice(0, 10) ?? '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (isEditing && price) {
            put(route('admin.prices.update', price.id));
            return;
        }

        post(route('admin.prices.store'));
    };

    return (
        <AdminLayout>
            <Head title={isEditing ? 'Edit Data Harga' : 'Tambah Data Harga'} />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title={isEditing ? 'Edit Data Harga' : 'Tambah Data Harga'}
                    description="Input harga cabai berdasarkan jenis, lokasi, dan tanggal."
                />
                <form onSubmit={submit} className="max-w-2xl space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <div>
                        <InputLabel htmlFor="chili_type_id" value="Jenis Cabai" />
                        <select
                            id="chili_type_id"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            value={data.chili_type_id}
                            onChange={(e) => setData('chili_type_id', e.target.value)}
                            required
                        >
                            <option value="">Pilih jenis cabai</option>
                            {chiliTypes.map((item) => (
                                <option key={item.id} value={item.id}>{item.name}</option>
                            ))}
                        </select>
                        <InputError message={errors.chili_type_id} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="location_id" value="Lokasi" />
                        <select
                            id="location_id"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            value={data.location_id}
                            onChange={(e) => setData('location_id', e.target.value)}
                            required
                        >
                            <option value="">Pilih lokasi</option>
                            {locations.map((item) => (
                                <option key={item.id} value={item.id}>{locationLabel(item)}</option>
                            ))}
                        </select>
                        <InputError message={errors.location_id} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="price" value="Harga (Rp/kg)" />
                        <TextInput
                            id="price"
                            type="number"
                            min={0}
                            className="mt-1 block w-full"
                            value={data.price}
                            onChange={(e) => setData('price', e.target.value)}
                            required
                        />
                        <InputError message={errors.price} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="recorded_at" value="Tanggal" />
                        <TextInput
                            id="recorded_at"
                            type="date"
                            className="mt-1 block w-full"
                            value={data.recorded_at}
                            onChange={(e) => setData('recorded_at', e.target.value)}
                            required
                        />
                        <InputError message={errors.recorded_at} className="mt-2" />
                    </div>
                    <div className="flex items-center gap-3">
                        <PrimaryButton disabled={processing}>
                            {isEditing ? 'Simpan Perubahan' : 'Simpan'}
                        </PrimaryButton>
                        <Link href={route('admin.prices.index')} className="text-sm text-gray-600 hover:text-gray-900">
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
