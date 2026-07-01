import TextInput from '@/Components/TextInput';
import { Link, router } from '@inertiajs/react';
import { FormEvent } from 'react';

type SearchBarProps = {
    search: string;
    placeholder?: string;
    createHref?: string;
    createLabel?: string;
};

export default function SearchBar({
    search,
    placeholder = 'Cari data...',
    createHref,
    createLabel = 'Tambah Data',
}: SearchBarProps) {
    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const value = String(formData.get('search') ?? '');

        router.get(window.location.pathname, { search: value }, {
            preserveState: true,
            replace: true,
        });
    };

    return (
        <div className="flex flex-col gap-3 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <form onSubmit={submit} className="flex w-full max-w-md gap-2">
                <TextInput
                    name="search"
                    defaultValue={search}
                    placeholder={placeholder}
                    className="w-full"
                />
                <button
                    type="submit"
                    className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200"
                >
                    Cari
                </button>
            </form>
            {createHref ? (
                <Link
                    href={createHref}
                    className="inline-flex justify-center rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                >
                    {createLabel}
                </Link>
            ) : null}
        </div>
    );
}
