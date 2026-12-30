<?php

namespace Database\Seeders;

use App\Models\Tag;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TagSeeder extends Seeder
{
    public function run(): void
    {
        $tags = [
            'Undang-Undang & PP',
            'Permenaker',
            'Kepmenaker',
            'SKKNI',
            'KKNI & JKNI',
            'SNI',
            'SMK3',
            'Lingkungan Kerja',
            'Nilai Ambang Batas',
            'Bahan Kimia Berbahaya',
            'Kebakaran',
            'Pesawat Angkat Angkut',
            'Pesawat Tenaga Produksi',
            'Bejana Tekanan',
            'Listrik',
            'Penyalur Petir',
            'Konstruksi & Ketinggian',
            'Ruang Terbatas',
            'Alat Pelindung Diri',
            'Ergonomi',
            'Psikologi Kerja',
            'Kesehatan Kerja',
            'Penyakit Akibat Kerja',
            'P3K',
            'Bulan K3 Nasional',
            'Penguji K3',
            'Pengujian K3',
            'Kelembagaan & OTK',
            'Balai K3',
        ];

        foreach ($tags as $name) {
            Tag::query()->updateOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name],
            );
        }
    }
}
