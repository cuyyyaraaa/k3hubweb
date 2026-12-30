<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class OrganizationStructureController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('struktur-organisasi', [
            'regulationBasis' => 'Permenaker Nomor 14 Tahun 2026 tentang Organisasi dan Tata Kerja Kementerian Ketenagakerjaan',
            'leadership' => [
                [
                    'code' => 'MENAKER',
                    'title' => 'Menteri Ketenagakerjaan Republik Indonesia',
                    'role' => 'Pimpinan Kementerian',
                    'description' => 'Memimpin perumusan, penetapan, dan pelaksanaan kebijakan ketenagakerjaan nasional.',
                ],
                [
                    'code' => 'WAMENAKER',
                    'title' => 'Wakil Menteri Ketenagakerjaan Republik Indonesia',
                    'role' => 'Wakil Pimpinan Kementerian',
                    'description' => 'Membantu Menteri dalam perumusan kebijakan serta koordinasi pelaksanaan program kementerian.',
                ],
            ],
            'secretariatAndInspection' => [
                [
                    'code' => 'SETJEN',
                    'title' => 'Sekretariat Jenderal',
                    'category' => 'Unsur Pembantu Pimpinan',
                    'description' => 'Koordinasi pelaksanaan tugas, pembinaan, dan pemberian dukungan administrasi kepada seluruh unsur organisasi di lingkungan Kementerian.',
                ],
                [
                    'code' => 'ITJEN',
                    'title' => 'Inspektorat Jenderal',
                    'category' => 'Unsur Pengawasan Internal',
                    'description' => 'Penyelenggaraan pengawasan intern di lingkungan Kementerian Ketenagakerjaan.',
                ],
            ],
            'directoratesGeneral' => [
                [
                    'code' => 'BINALAVOTAS',
                    'title' => 'Ditjen Pembinaan Pelatihan Vokasi dan Produktivitas',
                    'shortTitle' => 'Ditjen Binalavotas',
                    'category' => 'Unsur Pelaksana (Eselon I)',
                    'isK3Focus' => false,
                    'description' => 'Perumusan dan pelaksanaan kebijakan di bidang pelatihan vokasi, pemagangan, standardisasi kompetensi, serta peningkatan produktivitas.',
                    'k3Scope' => [],
                    'uptList' => [],
                ],
                [
                    'code' => 'BINAPENTA & PKK',
                    'title' => 'Ditjen Pembinaan Penempatan Tenaga Kerja dan Perluasan Kesempatan Kerja',
                    'shortTitle' => 'Ditjen Binapenta & PKK',
                    'category' => 'Unsur Pelaksana (Eselon I)',
                    'isK3Focus' => false,
                    'description' => 'Perumusan dan pelaksanaan kebijakan di bidang penempatan tenaga kerja dalam dan luar negeri serta perluasan kesempatan kerja.',
                    'k3Scope' => [],
                    'uptList' => [],
                ],
                [
                    'code' => 'PHI & JSK',
                    'title' => 'Ditjen Pembinaan Hubungan Industrial dan Jaminan Sosial Tenaga Kerja',
                    'shortTitle' => 'Ditjen PHI & JSK',
                    'category' => 'Unsur Pelaksana (Eselon I)',
                    'isK3Focus' => false,
                    'description' => 'Perumusan dan pelaksanaan kebijakan di bidang syarat kerja, pengupahan, jaminan sosial tenaga kerja, kelembagaan, dan penyelesaian perselisihan.',
                    'k3Scope' => [],
                    'uptList' => [],
                ],
                [
                    'code' => 'BINWASNAKER & K3',
                    'title' => 'Ditjen Pembinaan Pengawasan Ketenagakerjaan dan Keselamatan dan Kesehatan Kerja',
                    'shortTitle' => 'Ditjen Binwasnaker & K3',
                    'category' => 'Pengampu Kebijakan Pengawasan & K3 Nasional',
                    'isK3Focus' => true,
                    'description' => 'Menyelenggarakan perumusan dan pelaksanaan kebijakan di bidang pembinaan pengawasan ketenagakerjaan serta keselamatan dan kesehatan kerja (K3) secara nasional.',
                    'k3Scope' => [
                        'Perumusan Norma, Standar, Prosedur, dan Kriteria (NSPK) Pengawasan & K3',
                        'Pembinaan pemeriksaan norma ketenagakerjaan dan kelembagaan K3 / SMK3',
                        'Pembinaan pengujian keselamatan kerja, kesehatan kerja, higiene industri, dan ergonomi',
                        'Pembinaan pengawas ketenagakerjaan dan penguji K3',
                        'Koordinasi layanan perizinan PJK3, Riksa Uji, dan ekosistem K3 Hub / TemanK3',
                    ],
                    'uptList' => [
                        'Balai Besar K3 Jakarta',
                        'Balai K3 Medan',
                        'Balai K3 Bandung',
                        'Balai K3 Samarinda',
                        'Balai K3 Makassar',
                    ],
                ],
            ],
            'supportingUnits' => [
                [
                    'code' => 'BARENBANG',
                    'title' => 'Badan Perencanaan dan Pengembangan Ketenagakerjaan',
                    'category' => 'Unsur Pendukung (Eselon I)',
                    'description' => 'Penyusunan kebijakan teknis, perencanaan, pengembangan data dan informasi, serta kajian ketenagakerjaan.',
                    'items' => [],
                ],
                [
                    'code' => 'STAF AHLI',
                    'title' => 'Staf Ahli Menteri Ketenagakerjaan',
                    'category' => 'Unsur Staf Ahli',
                    'description' => 'Memberikan rekomendasi terhadap isu-isu strategis di bidang ketenagakerjaan kepada Menteri.',
                    'items' => [
                        'Bidang Ekonomi Ketenagakerjaan',
                        'Bidang Hubungan Internasional',
                        'Bidang Hubungan Antar Lembaga',
                        'Bidang Sosial, Politik, dan Kebijakan Publik',
                    ],
                ],
                [
                    'code' => 'PUSAT',
                    'title' => 'Pusat-Pusat Penunjang',
                    'category' => 'Unit Kerja Penunjang',
                    'description' => 'Unit kerja penunjang di bidang pengembangan SDM aparatur dan layanan pasar kerja nasional.',
                    'items' => [
                        'Pusat Pengembangan Sumber Daya Manusia Ketenagakerjaan (PPSDM)',
                        'Pusat Pasar Kerja',
                    ],
                ],
            ],
        ]);
    }
}
