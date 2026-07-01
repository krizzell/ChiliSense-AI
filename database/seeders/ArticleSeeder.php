<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('role', 'admin')->first();

        $articles = [
            [
                'title' => 'Jarak Tanam Ideal untuk Cabai Rawit',
                'category' => 'Teknik Budidaya',
                'status' => 'published',
                'content' => "Jarak tanam yang tepat sangat mempengaruhi pertumbuhan dan hasil panen cabai rawit.\n\nUntuk cabai rawit, disarankan jarak tanam 50x50 cm atau 60x40 cm agar sirkulasi udara tetap baik dan risiko penyakit berkurang.\n\nPastikan bedengan dibuat dengan drainase yang baik, terutama saat musim hujan.",
            ],
            [
                'title' => 'Pengendalian Thrips pada Tanaman Cabai',
                'category' => 'Pengendalian Hama',
                'status' => 'published',
                'content' => "Thrips adalah hama umum pada tanaman cabai yang dapat menurunkan kualitas buah.\n\nLakukan pemantauan rutin setiap 3-4 hari, terutama pada fase vegetatif hingga generatif.\n\nGunakan pestisida selektif sesuai dosis anjuran dan rotasi bahan aktif untuk mencegah resistensi.",
            ],
            [
                'title' => 'Tips Sortasi Cabai untuk Harga Jual Lebih Baik',
                'category' => 'Tips Panen',
                'status' => 'published',
                'content' => "Sortasi yang baik dapat meningkatkan nilai jual cabai hingga 10-15%.\n\nPisahkan cabai berdasarkan ukuran, warna, dan tingkat kerusakan.\n\nSegera lakukan sortasi setelah panen dan simpan di tempat teduh dengan sirkulasi udara yang cukup.",
            ],
            [
                'title' => 'Strategi Menjual Cabai saat Harga Volatil',
                'category' => 'Pemasaran',
                'status' => 'published',
                'content' => "Harga cabai sering mengalami fluktuasi tajam akibat pasokan dan musim.\n\nManfaatkan data harga historis untuk menentukan waktu panen terbaik.\n\nPertimbangkan kerjasama dengan koperasi atau offtaker untuk mengurangi risiko harga jatuh saat panen raya.",
            ],
            [
                'title' => 'Pemupukan Berimbang pada Fase Generatif',
                'category' => 'Teknik Budidaya',
                'status' => 'draft',
                'content' => "Pada fase generatif, kebutuhan kalium dan fosfor meningkat untuk mendukung pembentukan buah.\n\nKurangi dosis nitrogen berlebih agar tanaman tidak terlalu rimbun.\n\nLakukan pemupukan susulan berdasarkan kondisi tanaman dan analisis tanah jika memungkinkan.",
            ],
        ];

        foreach ($articles as $article) {
            Article::updateOrCreate(
                ['slug' => Str::slug($article['title'])],
                [
                    ...$article,
                    'user_id' => $admin?->id,
                ],
            );
        }
    }
}
