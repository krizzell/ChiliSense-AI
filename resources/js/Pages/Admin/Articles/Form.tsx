import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { Article, PageProps } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

type Props = PageProps<{
    article: Article | null;
    categories: string[];
}>;

export default function Form({ article, categories }: Props) {
    const isEditing = Boolean(article);
    const { data, setData, post, put, processing, errors } = useForm<{
        title: string;
        slug: string;
        category: string;
        content: string;
        status: 'draft' | 'published';
        thumbnail: File | null;
    }>({
        title: article?.title ?? '',
        slug: article?.slug ?? '',
        category: article?.category ?? categories[0] ?? '',
        content: article?.content ?? '',
        status: article?.status ?? 'draft',
        thumbnail: null,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (isEditing && article) {
            put(route('admin.articles.update', article.id), { forceFormData: true });
            return;
        }

        post(route('admin.articles.store'), { forceFormData: true });
    };

    return (
        <AdminLayout>
            <Head title={isEditing ? 'Edit Artikel' : 'Tambah Artikel'} />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title={isEditing ? 'Edit Artikel' : 'Tambah Artikel'}
                    description="Tulis konten edukasi untuk membantu petani."
                />
                <form onSubmit={submit} className="max-w-3xl space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <div>
                        <InputLabel htmlFor="title" value="Judul" />
                        <TextInput
                            id="title"
                            className="mt-1 block w-full"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            required
                        />
                        <InputError message={errors.title} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="slug" value="Slug (opsional)" />
                        <TextInput
                            id="slug"
                            className="mt-1 block w-full"
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                        />
                        <InputError message={errors.slug} className="mt-2" />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <InputLabel htmlFor="category" value="Kategori" />
                            <select
                                id="category"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                value={data.category}
                                onChange={(e) => setData('category', e.target.value)}
                                required
                            >
                                {categories.map((category) => (
                                    <option key={category} value={category}>{category}</option>
                                ))}
                            </select>
                            <InputError message={errors.category} className="mt-2" />
                        </div>
                        <div>
                            <InputLabel htmlFor="status" value="Status" />
                            <select
                                id="status"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value as 'draft' | 'published')}
                                required
                            >
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>
                            <InputError message={errors.status} className="mt-2" />
                        </div>
                    </div>
                    <div>
                        <InputLabel htmlFor="content" value="Konten" />
                        <textarea
                            id="content"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            rows={10}
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            required
                        />
                        <InputError message={errors.content} className="mt-2" />
                    </div>
                    <div>
                        <InputLabel htmlFor="thumbnail" value="Thumbnail" />
                        {article?.thumbnail ? (
                            <p className="mb-2 text-sm text-gray-500">Thumbnail saat ini: {article.thumbnail}</p>
                        ) : null}
                        <input
                            id="thumbnail"
                            type="file"
                            accept="image/*"
                            onChange={(e) => setData('thumbnail', e.target.files?.[0] ?? null)}
                            className="block w-full text-sm text-gray-600"
                        />
                        <InputError message={errors.thumbnail} className="mt-2" />
                    </div>
                    <div className="flex items-center gap-3">
                        <PrimaryButton disabled={processing}>
                            {isEditing ? 'Simpan Perubahan' : 'Simpan'}
                        </PrimaryButton>
                        <Link href={route('admin.articles.index')} className="text-sm text-gray-600 hover:text-gray-900">
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
