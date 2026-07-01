import AdminPagination from '@/Components/ChiliSense/Admin/AdminPagination';
import DeleteButton from '@/Components/ChiliSense/Admin/DeleteButton';
import FlashMessage from '@/Components/ChiliSense/Admin/FlashMessage';
import SearchBar from '@/Components/ChiliSense/Admin/SearchBar';
import PageHeader from '@/Components/ChiliSense/PageHeader';
import AdminLayout from '@/Layouts/AdminLayout';
import { Article, PageProps, Paginated } from '@/types';
import { Head, Link } from '@inertiajs/react';

type Props = PageProps<{
    articles: Paginated<Article>;
    filters: { search: string };
}>;

export default function Index({ articles, filters }: Props) {
    return (
        <AdminLayout>
            <Head title="Artikel Edukasi" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Admin Panel"
                    title="Artikel Edukasi"
                    description="Kelola konten edukasi untuk petani."
                />
                <FlashMessage />
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                    <SearchBar
                        search={filters.search}
                        placeholder="Cari judul atau kategori..."
                        createHref={route('admin.articles.create')}
                        createLabel="Tambah Artikel"
                    />
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50 text-left text-gray-500">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Judul</th>
                                    <th className="px-5 py-3 font-semibold">Kategori</th>
                                    <th className="px-5 py-3 font-semibold">Status</th>
                                    <th className="px-5 py-3 font-semibold">Penulis</th>
                                    <th className="px-5 py-3 font-semibold">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {articles.data.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-5 py-4 font-medium text-gray-900">{item.title}</td>
                                        <td className="px-5 py-4 text-gray-700">{item.category}</td>
                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                                                    item.status === 'published'
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-amber-100 text-amber-700'
                                                }`}
                                            >
                                                {item.status === 'published' ? 'Published' : 'Draft'}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-gray-600">{item.author?.name ?? '-'}</td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-4">
                                                <Link
                                                    href={route('admin.articles.edit', item.id)}
                                                    className="text-sm font-semibold text-green-700 hover:text-green-800"
                                                >
                                                    Edit
                                                </Link>
                                                <DeleteButton href={route('admin.articles.destroy', item.id)} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <AdminPagination pagination={articles} />
                </div>
            </div>
        </AdminLayout>
    );
}
