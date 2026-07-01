import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { Location, PageProps, WeatherData } from '@/types';
import { locationLabel } from '@/utils/format';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

type Props = PageProps<{
    weather: WeatherData | null;
    locations: Location[];
}>;

export default function Form({ weather, locations }: Props) {
    const isEditing = Boolean(weather);
    const { data, setData, post, put, processing, errors } = useForm({
        location_id: weather?.location_id?.toString() ?? '',
        temperature: weather?.temperature?.toString() ?? '',
        humidity: weather?.humidity?.toString() ?? '',
        rainfall: weather?.rainfall?.toString() ?? '',
        wind_speed: weather?.wind_speed?.toString() ?? '',
        recorded_at: weather?.recorded_at?.slice(0, 10) ?? '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (isEditing && weather) {
            put(route('admin.weather.update', weather.id));
            return;
        }

        post(route('admin.weather.store'));
    };

    return (
        <AdminLayout>
            <Head title={isEditing ? 'Edit Data Cuaca' : 'Tambah Data Cuaca'} />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title={isEditing ? 'Edit Data Cuaca' : 'Tambah Data Cuaca'}
                    description="Input data cuaca harian untuk lokasi tertentu."
                />
                <form onSubmit={submit} className="max-w-2xl space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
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
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <InputLabel htmlFor="temperature" value="Suhu (°C)" />
                            <TextInput
                                id="temperature"
                                type="number"
                                step="any"
                                className="mt-1 block w-full"
                                value={data.temperature}
                                onChange={(e) => setData('temperature', e.target.value)}
                            />
                            <InputError message={errors.temperature} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="humidity" value="Kelembaban (%)" />
                            <TextInput
                                id="humidity"
                                type="number"
                                step="any"
                                className="mt-1 block w-full"
                                value={data.humidity}
                                onChange={(e) => setData('humidity', e.target.value)}
                            />
                            <InputError message={errors.humidity} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="rainfall" value="Curah Hujan (mm)" />
                            <TextInput
                                id="rainfall"
                                type="number"
                                step="any"
                                className="mt-1 block w-full"
                                value={data.rainfall}
                                onChange={(e) => setData('rainfall', e.target.value)}
                            />
                            <InputError message={errors.rainfall} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="wind_speed" value="Kecepatan Angin (km/jam)" />
                            <TextInput
                                id="wind_speed"
                                type="number"
                                step="any"
                                className="mt-1 block w-full"
                                value={data.wind_speed}
                                onChange={(e) => setData('wind_speed', e.target.value)}
                            />
                            <InputError message={errors.wind_speed} className="mt-2" />
                        </div>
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
                        <Link href={route('admin.weather.index')} className="text-sm text-gray-600 hover:text-gray-900">
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
