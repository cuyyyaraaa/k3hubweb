<?php

return [
    'brand' => 'K3 Hub',
    'directorate' => 'Direktorat Pengujian Promosi dan Pengendalian Keselamatan dan Kesehatan Kerja',
    'ministry' => 'Kementerian Ketenagakerjaan Republik Indonesia',

    'contact' => [
        'address' => 'Jl. Jenderal Gatot Subroto Kav. 51, Kuningan Timur, Setiabudi, Jakarta Selatan 12950',
        'call_center' => env('K3HUB_CONTACT_CALL_CENTER', '1500630'),
        'call_center_label' => 'Halo Kemnaker',
        'phone' => env('K3HUB_CONTACT_PHONE', '(021) 5255733'),
        'email' => env('K3HUB_CONTACT_EMAIL', 'persuratan@kemnaker.go.id'),
        'service_hours' => env('K3HUB_SERVICE_HOURS', 'Senin–Jumat, 08.00–16.00 WIB'),
        'maps_url' => 'https://maps.google.com/?q=Kementerian+Ketenagakerjaan+RI+Jl+Jend+Gatot+Subroto+Kav+51+Jakarta',
        'maps_embed_label' => 'Kemnaker RI — Gatot Subroto',
    ],

    'admin_seed_password' => env('K3HUB_ADMIN_PASSWORD'),

    'external_links' => [
        'temank3' => [
            'label' => 'TemanK3 Kemnaker',
            'url' => env('K3HUB_TEMANK3_URL', 'https://temank3.kemnaker.go.id'),
            'description' => 'Portal layanan perizinan PJK3, Riksa Uji, dan lisensi ahli/penguji K3',
        ],
        'bsn_sni' => [
            'label' => 'Portal SNI Resmi (BSN)',
            'url' => 'https://akses-sni.bsn.go.id/',
            'description' => 'Akses teks resmi Standar Nasional Indonesia bidang K3 dari Badan Standardisasi Nasional',
        ],
        'kemnaker' => [
            'label' => 'Portal Resmi Kemnaker RI',
            'url' => 'https://kemnaker.go.id',
        ],
    ],

    'social_links' => [
        'instagram' => env('K3HUB_SOCIAL_INSTAGRAM', 'https://www.instagram.com/kemnaker'),
        'youtube' => env('K3HUB_SOCIAL_YOUTUBE', 'https://www.youtube.com/@KemnakerRI'),
        'facebook' => env('K3HUB_SOCIAL_FACEBOOK', 'https://www.facebook.com/KemnakerRI'),
    ],

    'contact_topics' => [
        'Informasi Regulasi & Standar K3',
        'Kendala Teknis Portal K3 Hub',
        'Layanan Perizinan TemanK3',
        'Permintaan Data & Kerjasama',
        'Lainnya',
    ],

    'faq_categories' => [
        'Umum & K3 Hub',
        'Dokumen & Regulasi K3',
        'Layanan TemanK3',
        'Akun & Akses Internal',
    ],

    'help_categories' => [
        'Memulai K3 Hub',
        'Pencarian & Unduh Dokumen',
        'Integrasi TemanK3 & SNI BSN',
        'Panduan Pegawai & Admin',
    ],

    'unit_kerja_options' => [
        'Subbagian Tata Usaha',
        'Bidang Keselamatan Kerja',
        'Bidang Kesehatan Kerja',
        'Bidang Higiene Industri dan Bahan Berbahaya',
        'Bidang Ergonomi dan Psikologi Kerja',
        'Balai Besar K3 Jakarta',
        'Balai K3 Medan',
        'Balai K3 Bandung',
        'Balai K3 Samarinda',
        'Balai K3 Makassar',
    ],

    'uploads' => [
        'pdf_max_kb' => (int) env('K3HUB_PDF_MAX_KB', 61440), // 60 MB
        'image_max_kb' => (int) env('K3HUB_IMAGE_MAX_KB', 5120), // 5 MB
        // Unggah video butuh disk lokal. Matikan di hosting serverless, pakai tautan YouTube.
        'video_enabled' => (bool) env('K3HUB_VIDEO_UPLOAD', true),
        'video_max_kb' => 409600, // 400 MB
        'video_chunk_mb' => 5,
    ],
];
