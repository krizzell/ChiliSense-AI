const points = [38, 42, 40, 48, 45, 52, 50, 56, 53, 58, 61, 57];

export default function PriceChart() {
    const max = Math.max(...points);
    const min = Math.min(...points);
    const coordinates = points
        .map((point, index) => {
            const x = (index / (points.length - 1)) * 100;
            const y = 100 - ((point - min) / (max - min)) * 76 - 12;

            return `${x},${y}`;
        })
        .join(' ');

    return (
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-950">
                        Grafik Harga Cabai
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Tren harga 12 pekan terakhir dan proyeksi panen.
                    </p>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                        Aktual
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        Prediksi
                    </span>
                </div>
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
                    <polyline
                        points="72,38 82,31 92,27 100,22"
                        fill="none"
                        stroke="#10B981"
                        strokeDasharray="4 3"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                    />
                </svg>
            </div>
        </div>
    );
}
