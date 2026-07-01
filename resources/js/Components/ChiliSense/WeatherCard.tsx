import { ComponentType } from 'react';

type WeatherCardProps = {
    label: string;
    value: string;
    icon: ComponentType<{ className?: string }>;
};

export default function WeatherCard({ label, value, icon: Icon }: WeatherCardProps) {
    return (
        <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
            <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white p-2 text-green-700 ring-1 ring-gray-200">
                    <Icon className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium text-gray-600">{label}</p>
            </div>
            <p className="text-base font-semibold text-gray-950">{value}</p>
        </div>
    );
}
