import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { PageProps } from '@/types';

export default function FlashMessage() {
    const { flash } = usePage<PageProps>().props;

    useEffect(() => {
        if (flash?.success || flash?.error) {
            const timer = setTimeout(() => {}, 4000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    if (!flash?.success && !flash?.error) {
        return null;
    }

    return (
        <div className="space-y-3">
            {flash.success ? (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                    {flash.success}
                </div>
            ) : null}
            {flash.error ? (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {flash.error}
                </div>
            ) : null}
        </div>
    );
}
