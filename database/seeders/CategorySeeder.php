<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $bidangList = [
            [
                'name' => 'Bidang Keselamatan Kerja',
                'slug' => 'keselamatan-kerja',
                'description' => 'Regulasi, standar kompetensi, dan pengujian keselamatan bejana tekanan, pesawat angkat-angkut, pesawat tenaga & produksi, listrik, penyalur petir, kebakaran, konstruksi, ruang terbatas, serta tata kelola SMK3 dan promosi K3.',
                'sort_order' => 1,
                'children' => [
                    ['name' => 'Pesawat Uap, Bejana Tekanan & Tangki Timbun', 'slug' => 'pesawat-uap-bejana-tekanan', 'sort_order' => 1],
                    ['name' => 'Pesawat Angkat, Angkut, Tenaga & Produksi', 'slug' => 'pesawat-angkat-tenaga-produksi', 'sort_order' => 2],
                    ['name' => 'Instalasi Listrik & Penyalur Petir', 'slug' => 'instalasi-listrik-petir', 'sort_order' => 3],
                    ['name' => 'Penanggulangan Kebakaran', 'slug' => 'penanggulangan-kebakaran', 'sort_order' => 4],
                    ['name' => 'Konstruksi, Ketinggian & Ruang Terbatas', 'slug' => 'konstruksi-ketinggian-ruang-terbatas', 'sort_order' => 5],
                    ['name' => 'Kelembagaan, SMK3, Kompetensi & Promosi K3', 'slug' => 'kelembagaan-smk3-promosi', 'sort_order' => 6],
                ],
            ],
            [
                'name' => 'Bidang Kesehatan Kerja',
                'slug' => 'kesehatan-kerja',
                'description' => 'Pemeriksaan dan pelayanan kesehatan tenaga kerja, kompetensi dokter & paramedis hiperkes, pelaporan penyakit akibat kerja (PAK), penyelenggaraan P3K, serta penanggulangan TBC, HIV/AIDS, dan P4GN di tempat kerja.',
                'sort_order' => 2,
                'children' => [
                    ['name' => 'Pemeriksaan & Pelayanan Kesehatan Kerja', 'slug' => 'pemeriksaan-kesehatan-tk', 'sort_order' => 1],
                    ['name' => 'Penyakit Akibat Kerja (PAK) & Surveilans Medis', 'slug' => 'penyakit-akibat-kerja', 'sort_order' => 2],
                    ['name' => 'P3K, Penanggulangan TBC, HIV/AIDS & P4GN', 'slug' => 'p3k-pencegahan-penyakit', 'sort_order' => 3],
                ],
            ],
            [
                'name' => 'Bidang Higiene Industri dan Bahan Berbahaya',
                'slug' => 'higiene-industri-b3',
                'description' => 'Pengujian dan pengendalian faktor fisika, kimia, biologi, dan sanitasi lingkungan kerja, Nilai Ambang Batas (NAB), alat pelindung diri (APD), serta pengendalian bahan kimia berbahaya, asbes, pestisida, dan gas H2S.',
                'sort_order' => 3,
                'children' => [
                    ['name' => 'Faktor Fisika, Kimia & Lingkungan Kerja (NAB)', 'slug' => 'faktor-fisika-kimia', 'sort_order' => 1],
                    ['name' => 'Bahan Kimia Berbahaya, Asbes, Pestisida & Gas H2S', 'slug' => 'bahan-kimia-berbahaya', 'sort_order' => 2],
                    ['name' => 'Alat Pelindung Diri (APD)', 'slug' => 'alat-pelindung-diri', 'sort_order' => 3],
                ],
            ],
            [
                'name' => 'Bidang Ergonomi dan Psikologi Kerja',
                'slug' => 'ergonomi-psikologi-kerja',
                'description' => 'Pengukuran dan pengendalian potensi bahaya ergonomi, antropometri, biomekanika beban kerja fisik, iklim kerja panas, getaran, serta asesmen faktor psikososial dan kesehatan mental kerja.',
                'sort_order' => 4,
                'children' => [
                    ['name' => 'Ergonomi Tempat Kerja & Beban Kerja Fisik', 'slug' => 'ergonomi-tempat-kerja', 'sort_order' => 1],
                    ['name' => 'Psikologi Kerja & Faktor Psikososial', 'slug' => 'psikologi-kerja', 'sort_order' => 2],
                ],
            ],
        ];

        foreach ($bidangList as $bidang) {
            $parent = Category::query()->updateOrCreate(
                ['slug' => $bidang['slug']],
                [
                    'parent_id' => null,
                    'name' => $bidang['name'],
                    'description' => $bidang['description'],
                    'sort_order' => $bidang['sort_order'],
                ],
            );

            foreach ($bidang['children'] as $child) {
                Category::query()->updateOrCreate(
                    ['slug' => $child['slug']],
                    [
                        'parent_id' => $parent->id,
                        'name' => $child['name'],
                        'description' => null,
                        'sort_order' => $child['sort_order'],
                    ],
                );
            }
        }
    }
}
