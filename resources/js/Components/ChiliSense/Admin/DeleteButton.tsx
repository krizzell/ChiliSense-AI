import DangerButton from '@/Components/DangerButton';
import Modal from '@/Components/Modal';
import SecondaryButton from '@/Components/SecondaryButton';
import { useForm } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';

type DeleteButtonProps = PropsWithChildren<{
    href: string;
    title?: string;
}>;

export default function DeleteButton({
    href,
    title = 'Hapus data ini?',
    children = 'Hapus',
}: DeleteButtonProps) {
    const [open, setOpen] = useState(false);
    const { delete: destroy, processing } = useForm();

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="text-sm font-semibold text-red-600 hover:text-red-700"
            >
                {children}
            </button>

            <Modal show={open} onClose={() => setOpen(false)}>
                <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-950">{title}</h3>
                    <p className="mt-2 text-sm text-gray-600">
                        Tindakan ini tidak dapat dibatalkan.
                    </p>
                    <div className="mt-6 flex justify-end gap-3">
                        <SecondaryButton onClick={() => setOpen(false)}>
                            Batal
                        </SecondaryButton>
                        <DangerButton
                            disabled={processing}
                            onClick={() => destroy(href, { onFinish: () => setOpen(false) })}
                        >
                            Hapus
                        </DangerButton>
                    </div>
                </div>
            </Modal>
        </>
    );
}
