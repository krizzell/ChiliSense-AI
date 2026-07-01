import { Link } from '@inertiajs/react';
import { Paginated } from '@/types';

type AdminPaginationProps<T> = {
    pagination: Paginated<T>;
};

export default function AdminPagination<T>({ pagination }: AdminPaginationProps<T>) {
    if (pagination.last_page <= 1) {
        return null;
    }

    return (
        <div className="flex items-center justify-between border-t border-gray-200 px-5 py-4 text-sm text-gray-600">
            <p>
                Halaman {pagination.current_page} dari {pagination.last_page} ({pagination.total} data)
            </p>
            <div className="flex gap-2">
                {pagination.links.map((link, index) => {
                    if (index === 0 || index === pagination.links.length - 1) {
                        return null;
                    }

                    return (
                        <Link
                            key={`${link.label}-${index}`}
                            href={link.url ?? '#'}
                            preserveState
                            className={`rounded-md px-3 py-1.5 ${
                                link.active
                                    ? 'bg-green-600 text-white'
                                    : 'bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50'
                            } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    );
                })}
            </div>
        </div>
    );
}
