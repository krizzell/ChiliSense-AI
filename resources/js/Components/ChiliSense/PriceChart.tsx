type PriceChartProps = {
    points?: number[];
    labels?: string[];
    title?: string;
    description?: string;
};

const defaultPoints = [38, 42, 40, 48, 45, 52, 50, 56, 53, 58, 61, 57];

export default function PriceChart({
    points = defaultPoints,
    labels,
    title = 'Grafik Harga Cabai',
    description = 'Tren harga 12 pekan terakhir dan proyeksi panen.',
}: PriceChartProps) {
    const chartPoints = points.length > 1 ? points : defaultPoints;
    const max = Math.max(...chartPoints);
    const min = Math.min(...chartPoints);
    const range = max - min || 1;

    const coordinates = chartPoints
        .map((point, index) => {
            const x = (index / (chartPoints.length - 1)) * 100;
            const y = 100 - ((point - min) / range) * 76 - 12;

            return `${x},${y}`;
        })
        .join(' ');

    return (
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-950">
                        {title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        {description}
                    </p>
                </div>
                {labels && labels.length > 0 ? (
                    <div className="text-sm text-gray-500">
                        {labels[0]} – {labels[labels.length - 1]}
                    </div>
                ) : (
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                        <span className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                            Aktual
                        </span>
                    </div>
                )}
            </div>

            <div className="mt-6 h-72">
                <svg
                    className="h-full w-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    role="img"
                    aria-label="Grafik harga cabai"
                >
                    {[20, 40, 60, 80].map((line) => (
                        <line
                            key={line}
                            x1="0"
                            x2="100"
                            y1={line}
                            y2={line}
                            stroke="#E5E7EB"
                            strokeWidth="0.4"
                        />
                    ))}
                    <polyline
                        points={coordinates}
                        fill="none"
                        stroke="#16A34A"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
        </div>
    );
}
