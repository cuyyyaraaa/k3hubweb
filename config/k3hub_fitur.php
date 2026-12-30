<?php

/*
 * Peta fitur K3 Hub yang belum / sedang dikembangkan (mengacu Bagan Fitur K3 Hub, Desember 2026).
 *
 * status: belum | progres | selesai. Sub tanpa 'status' dianggap 'belum'.
 * Ubah nilai status di sini, lencana di menu dan halaman ikut berubah.
 */

return [
    'layanan' => [
        [
            'no' => '2.1',
            'slug' => 'pengujian-k3',
            'label' => 'Pengujian K3',
            'description' => 'Pengesahan gambar, penyelidikan bahan & surat keterangan',
            'status' => 'belum',
            'temank3' => true,
            'children' => [
                ['no' => '2.1.1', 'label' => 'Pengesahan Gambar Rencana (PGR)'],
                ['no' => '2.1.2', 'label' => 'Penyelidikan Bahan (PB)'],
                ['no' => '2.1.3', 'label' => 'Permohonan WPS / PQR Deskripsi'],
                ['no' => '2.1.4', 'label' => 'Surat Keterangan K3'],
            ],
        ],
        [
            'no' => '2.2',
            'slug' => 'lembaga-k3',
            'label' => 'Lembaga K3',
            'description' => 'Pendaftaran K/L/D/I, PJK3 & lembaga audit',
            'status' => 'belum',
            'temank3' => true,
            'children' => [
                ['no' => '2.2.1', 'label' => 'Pendaftaran K/L/D/I'],
                ['no' => '2.2.2', 'label' => 'Pendaftaran PJK3'],
                ['no' => '2.2.3', 'label' => 'Pendaftaran Lembaga Audit'],
            ],
        ],
        [
            'no' => '2.3',
            'slug' => 'audit-smk3',
            'label' => 'Layanan Audit dan Informasi SMK3',
            'description' => 'Data lembaga audit & penerima sertifikat SMK3',
            'status' => 'belum',
            'children' => [
                ['no' => '2.3.1', 'label' => 'Data Lembaga Audit SMK3'],
                ['no' => '2.3.2', 'label' => 'Data Perusahaan Penerima Sertifikat SMK3'],
            ],
        ],
        [
            'no' => '2.4',
            'slug' => 'personel-k3',
            'label' => 'Personel K3',
            'description' => 'Pendaftaran, perpanjangan lisensi / SKP & data personel',
            'status' => 'belum',
            'temank3' => true,
            'children' => [
                ['no' => '2.4.1', 'label' => 'Pendaftaran Personel Mandiri dan Dokter'],
                ['no' => '2.4.2', 'label' => 'Permohonan Perpanjangan Lisensi / SKP'],
                [
                    'no' => '2.4.3',
                    'label' => 'Data Personel K3',
                    'children' => [
                        ['no' => '2.4.3.1', 'label' => 'Data Sertifikat / Lisensi'],
                        ['no' => '2.4.3.2', 'label' => 'Data SKP / Kartu Kewenangan Ahli K3'],
                        ['no' => '2.4.3.3', 'label' => 'Data SKP / Kartu Kewenangan Auditor'],
                        ['no' => '2.4.3.4', 'label' => 'Data SKP Dokter'],
                    ],
                ],
            ],
        ],
        [
            'no' => '2.5',
            'slug' => 'pemeriksaan-k3',
            'label' => 'Pemeriksaan K3',
            'description' => 'Objek K3, kesehatan kerja & data hasil riksa uji',
            'status' => 'belum',
            'children' => [
                ['no' => '2.5.1', 'label' => 'Pemeriksaan Objek K3'],
                ['no' => '2.5.2', 'label' => 'Pengujian Objek K3'],
                ['no' => '2.5.3', 'label' => 'Data Objek K3'],
                ['no' => '2.5.4', 'label' => 'Pelaporan MCU'],
                ['no' => '2.5.5', 'label' => 'Pelaporan P2HIV/AIDS'],
                ['no' => '2.5.6', 'label' => 'Pelaporan Skrining Tuberkulosis'],
                ['no' => '2.5.7', 'label' => 'Data Hasil Riksa Uji Keselamatan Kerja'],
                ['no' => '2.5.8', 'label' => 'Data Hasil Riksa Uji HIBB'],
                ['no' => '2.5.9', 'label' => 'Data Hasil Riksa Uji Ergonomi dan Psikologi Kerja'],
            ],
        ],
        [
            'no' => '2.6',
            'slug' => 'risiko-k3',
            'label' => 'Risiko K3',
            'description' => 'Informasi risiko keselamatan & kesehatan kerja',
            'status' => 'belum',
            'children' => [],
        ],
        [
            'no' => '2.7',
            'slug' => 'pelaporan-k3',
            'label' => 'Pelaporan K3',
            'description' => 'Kecelakaan kerja, PAK, PJK3, P2K3, UPTP / UPTD & daerah',
            'status' => 'belum',
            'children' => [
                ['no' => '2.7.1', 'label' => 'Pelaporan Kecelakaan Kerja (KK)'],
                ['no' => '2.7.2', 'label' => 'Pelaporan Penyakit Akibat Kerja (PAK)'],
                ['no' => '2.7.3', 'label' => 'Pelaporan PJK3'],
                ['no' => '2.7.4', 'label' => 'Pelaporan P2K3'],
                ['no' => '2.7.5', 'label' => 'Pelaporan UPTP'],
                ['no' => '2.7.6', 'label' => 'Pelaporan UPTD'],
                ['no' => '2.7.7', 'label' => 'Pelaporan Pemda'],
                ['no' => '2.7.8', 'label' => 'Pelaporan Disnaker'],
            ],
        ],
        [
            'no' => '2.8',
            'slug' => 'psikososial',
            'label' => 'Psikososial',
            'description' => 'Form, hasil & dasbor asesmen psikososial',
            'status' => 'belum',
            'children' => [
                ['no' => '2.8.1', 'label' => 'Form Asesmen'],
                ['no' => '2.8.2', 'label' => 'Hasil Asesmen'],
                ['no' => '2.8.3', 'label' => 'Dasbor Psikososial'],
            ],
        ],
        [
            'no' => '2.9',
            'slug' => 'riset-k3',
            'label' => 'Riset dan Surveilans K3',
            'description' => 'Riset & dasbor surveilans K3',
            'status' => 'belum',
            'children' => [
                ['no' => '2.9.1', 'label' => 'Riset K3'],
                ['no' => '2.9.2', 'label' => 'Dasbor K3'],
            ],
        ],
        [
            'no' => '2.10',
            'slug' => 'konsultasi-norma',
            'label' => 'Konsultasi Norma',
            'description' => 'Konsultasi penerapan norma K3',
            'status' => 'belum',
            'children' => [],
        ],
    ],

    'data_hasil_pengujian' => [
        'no' => '4',
        'slug' => 'data-hasil-pengujian',
        'label' => 'Data Hasil Pengujian',
        'description' => 'Penyajian data hasil pengujian K3 dalam bentuk visual',
        'status' => 'belum',
        'children' => [
            ['no' => '4.1', 'label' => 'Dashboard Visualisasi Data Hasil Pengujian'],
        ],
    ],
];
