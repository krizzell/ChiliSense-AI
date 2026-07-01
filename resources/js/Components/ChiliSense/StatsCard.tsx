type StatsCardProps = {
    label: string;
    value: string;
};

export default function StatsCard({ label, value }: StatsCardProps) {
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-5 text-center shadow-sm">
            <p className="text-3xl font-semibold text-gray-950">{value}</p>
            <p className="mt-2 text-sm text-gray-500">{label}</p>
        </div>
    );
}
