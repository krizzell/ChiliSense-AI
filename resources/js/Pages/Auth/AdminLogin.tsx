import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRightIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { FormEventHandler } from 'react';

export default function AdminLogin({ status }: { status?: string }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('admin.login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Login Admin" />
            <div className="flex items-start gap-4">
                <div className="rounded-lg bg-green-50 p-3 text-green-700 ring-1 ring-green-100">
                    <ShieldCheckIcon className="h-6 w-6" />
                </div>
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-600">
                        Admin Panel
                    </p>
                    <h1 className="mt-3 text-3xl font-semibold text-gray-950">
                        ChiliSense AI Admin Panel
                    </h1>
                </div>
            </div>

            {status ? (
                <div className="mt-6 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700 ring-1 ring-green-100">
                    {status}
                </div>
            ) : null}

            <form onSubmit={submit} className="mt-8 space-y-5">
                <div>
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={data.email}
                        className="mt-2 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-green-500 focus:ring-green-500"
                        autoComplete="username"
                        autoFocus
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>
                <div>
                    <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={data.password}
                        className="mt-2 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-green-500 focus:ring-green-500"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>
                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 disabled:opacity-70"
                >
                    Login Admin
                    <ArrowRightIcon className="h-4 w-4" />
                </button>
            </form>
            <p className="mt-6 text-center text-sm text-gray-600">
                Login sebagai petani?{' '}
                <Link href={route('login')} className="font-semibold text-green-700 hover:text-green-800">
                    Masuk petani
                </Link>
            </p>
        </GuestLayout>
    );
}
