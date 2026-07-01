import PageHeader from '@/Components/ChiliSense/PageHeader';
import FarmerLayout from '@/Layouts/FarmerLayout';
import { Head } from '@inertiajs/react';

const histories = [
    ['Cabai Rawit Merah', 'Garut, Jawa Barat', 'Rp 55.000/kg', 'Rendah'],
    ['Cabai Merah Besar', 'Kediri, Jawa Timur', 'Rp 52.000/kg', 'Rendah'],
    ['Cabai Keriting', 'Sleman, DI Yogyakarta', 'Rp 49.000/kg', 'Sedang'],
];

export default function History() {
    return (
        <FarmerLayout>
            <Head title="Riwayat Prediksi" />
            <div className="space-y-6">
                <PageHeader
                    eyebrow="Riwayat Prediksi"
                    title="Catatan simulasi prediksi harga."
                    description="Daftar dummy prediksi yang pernah dibuat oleh petani."
                />
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50 text-left text-gray-500">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Jenis Cabai</th>
                                    <th className="px-5 py-3 font-semibold">Lokasi</th>
                                    <th className="px-5 py-3 font-semibold">Prediksi Harga</th>
                                    <th className="px-5 py-3 font-semibold">Risiko</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {histories.map(([type, location, price, risk]) => (
                                    <tr key={`${type}-${location}`}>
                                        <td className="px-5 py-4 font-medium text-gray-950">{type}</td>
                                        <td className="px-5 py-4 text-gray-600">{location}</td>
                                        <td className="px-5 py-4 font-semibold text-green-700">{price}</td>
                                        <td className="px-5 py-4 text-gray-600">{risk}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </FarmerLayout>
    );
}
