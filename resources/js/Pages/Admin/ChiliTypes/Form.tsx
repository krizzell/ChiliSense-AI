import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { ChiliType, PageProps } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

type Props = PageProps<{
    chiliType: ChiliType | null;
}>;

export default function Form({ chiliType }: Props) {
    const isEditing = Boolean(chiliType);
    const { data, setData, post, put, processing, errors } = useForm({
        name: chiliType?.name ?? '',
        growth_duration_days: chiliType?.growth_duration_days?.toString() ?? '',
        description: chiliType?.description ?? '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (isEditing && chiliType) {
            put(route('admin.chili-types.update', chiliType.id));
            return;
        }

        post(route('admin.chili-types.store'));
    };

    return (
        <AdminLayout>
            <Head title={isEditing ? 'Edit Jenis Cabai' : 'Tambah Jenis Cabai'} />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title={isEditing ? 'Edit Jenis Cabai' : 'Tambah Jenis Cabai'}
                    description="Lengkapi informasi jenis cabai dan durasi pertumbuhan."
                />
                <form onSubmit={submit} className="max-w-2xl space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <div>
                        <InputLabel htmlFor="name" value="Nama Jenis Cabai" />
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
                        <InputLabel htmlFor="growth_duration_days" value="Durasi Tumbuh (hari)" />
                        <TextInput
                            id="growth_duration_days"
                            type="number"
                            min={30}
                            className="mt-1 block w-full"
                            value={data.growth_duration_days}
                            onChange={(e) => setData('growth_duration_days', e.target.value)}
                            required
                        />
                        <InputError message={errors.growth_duration_days} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="description" value="Deskripsi" />
                        <textarea
                            id="description"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            rows={4}
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                        <InputError message={errors.description} className="mt-2" />
                    </div>
                    <div className="flex items-center gap-3">
                        <PrimaryButton disabled={processing}>
                            {isEditing ? 'Simpan Perubahan' : 'Simpan'}
                        </PrimaryButton>
                        <Link href={route('admin.chili-types.index')} className="text-sm text-gray-600 hover:text-gray-900">
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
