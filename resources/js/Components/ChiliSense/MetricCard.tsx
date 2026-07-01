import { ComponentType } from 'react';

type MetricCardProps = {
    title: string;
    value: string;
    description?: string;
    icon: ComponentType<{ className?: string }>;
    tone?: 'green' | 'emerald' | 'amber' | 'gray';
};

const toneClasses = {
    green: 'bg-green-50 text-green-700 ring-green-100',
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    amber: 'bg-amber-50 text-amber-700 ring-amber-100',
    gray: 'bg-gray-50 text-gray-700 ring-gray-100',
};

export default function MetricCard({
    title,
    value,
    description,
    icon: Icon,
    tone = 'green',
}: MetricCardProps) {
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <p className="mt-3 text-2xl font-semibold text-gray-950">
                        {value}
                    </p>
                </div>
                <div className={`rounded-lg p-3 ring-1 ${toneClasses[tone]}`}>
                    <Icon className="h-6 w-6" />
                </div>
            </div>
            {description ? (
                <p className="mt-4 text-sm leading-6 text-gray-600">
                    {description}
                </p>
            ) : null}
        </div>
    );
}
