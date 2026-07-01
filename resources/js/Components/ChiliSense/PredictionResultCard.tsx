import { ComponentType } from 'react';

type PredictionResultCardProps = {
    title: string;
    value: string;
    description?: string;
    icon: ComponentType<{ className?: string }>;
};

export default function PredictionResultCard({
    title,
    value,
    description,
    icon: Icon,
}: PredictionResultCardProps) {
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-4">
                <div className="rounded-lg bg-green-50 p-3 text-green-700 ring-1 ring-green-100">
                    <Icon className="h-6 w-6" />
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <p className="mt-2 text-xl font-semibold text-gray-950">{value}</p>
                    {description ? (
                        <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
                    ) : null}
                </div>
            </div>
        </div>
    );
}
