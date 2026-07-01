import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { FormEventHandler } from 'react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Masuk" />

            <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-600">
                    Selamat Datang
                </p>
                <h1 className="mt-3 text-3xl font-semibold text-gray-950">
                    Masuk ke ChiliSense AI
                </h1>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                    Pantau prediksi harga cabai, risiko pasar, dan rekomendasi tanam dari dashboard petani.
                </p>
            </div>

            {status ? (
                <div className="mt-6 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700 ring-1 ring-green-100">
                    {status}
                </div>
            ) : null}

            <form onSubmit={submit} className="mt-8 space-y-5">
                <div>
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-2 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-green-500 focus:ring-green-500"
                        autoComplete="username"
                        autoFocus
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div>
                    <div className="flex items-center justify-between gap-3">
                        <label htmlFor="password" className="text-sm font-medium text-gray-700">
                            Password
                        </label>
                        {canResetPassword ? (
                            <Link
                                href={route('password.request')}
                                className="text-sm font-semibold text-green-700 hover:text-green-800"
                            >
                                Lupa password?
                            </Link>
                        ) : null}
                    </div>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-2 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-green-500 focus:ring-green-500"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <label className="flex items-center">
                    <Checkbox
                        name="remember"
                        checked={data.remember}
                        className="text-green-600 focus:ring-green-500"
                        onChange={(e) => setData('remember', e.target.checked)}
                    />
                    <span className="ms-2 text-sm text-gray-600">
                        Ingat saya di perangkat ini
                    </span>
                </label>

                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                    Masuk Dashboard
                    <ArrowRightIcon className="h-4 w-4" />
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
                Belum punya akun?{' '}
                <Link href={route('register')} className="font-semibold text-green-700 hover:text-green-800">
                    Daftar sebagai petani
                </Link>
            </p>
            <p className="mt-3 text-center text-sm text-gray-600">
                Akses pengelola?{' '}
                <Link href={route('admin.login')} className="font-semibold text-gray-900 hover:text-green-700">
                    Login admin
                </Link>
            </p>
        </GuestLayout>
    );
}
