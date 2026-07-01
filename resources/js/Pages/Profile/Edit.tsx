import FarmerLayout from '@/Layouts/FarmerLayout';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
    return (
        <FarmerLayout>
            <Head title="Profile" />

            <div className="space-y-6">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-600">
                        Profil Pengguna
                    </p>
                    <h2 className="mt-2 text-3xl font-semibold text-gray-950">
                        Kelola akun ChiliSense AI.
                    </h2>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-600">
                        Perbarui informasi akun, kata sandi, dan pengaturan keamanan pengguna.
                    </p>
                </div>

                <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
                    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-2xl"
                        />
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                            <UpdatePasswordForm className="max-w-2xl" />
                        </div>

                        <div className="rounded-lg border border-red-100 bg-white p-5 shadow-sm sm:p-6">
                            <DeleteUserForm className="max-w-2xl" />
                        </div>
                    </div>
                </div>
            </div>
        </FarmerLayout>
    );
}
