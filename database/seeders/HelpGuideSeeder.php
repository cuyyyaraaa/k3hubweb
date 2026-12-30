<?php

namespace Database\Seeders;

use App\Models\HelpGuide;
use Illuminate\Database\Seeder;

class HelpGuideSeeder extends Seeder
{
    public function run(): void
    {
        $guides = [
            [
                'category' => 'Memulai K3 Hub',
                'title' => 'Mengenal Navigasi dan Fitur Publik K3 Hub Kemnaker',
                'slug' => 'mengenal-navigasi-dan-fitur-publik-k3-hub',
                'summary' => 'Panduan ringkas memahami struktur menu utama, pencarian cepat di Beranda, hingga akses informasi resmi Kementerian Ketenagakerjaan.',
                'estimated_minutes' => 3,
                'sort_order' => 1,
                'steps' => [
                    [
                        'title' => 'Gunakan Bilah Pencarian Cepat di Beranda',
                        'description' => 'Ketik judul, nomor regulasi, atau topik K3 di kotak pencarian pada bagian atas Beranda, lalu klik Cari.',
                    ],
                    [
                        'title' => 'Pilih Bidang Substansi K3 yang Sesuai',
                        'description' => 'Klik salah satu dari 4 kartu bidang (Keselamatan Kerja, Kesehatan Kerja, Higiene Industri & B3, atau Ergonomi & Psikologi Kerja) untuk menyaring repositori.',
                    ],
                    [
                        'title' => 'Jelajahi Menu Bantuan & Kontak',
                        'description' => 'Buka menu Bantuan & Kontak di bagian atas halaman untuk mengakses Hubungi Kami, Bantuan Penggunaan Sistem, FAQ, Tentang Kemnaker, dan Struktur Kementerian.',
                    ],
                ],
                'content' => '<p>Portal <strong>K3 Hub</strong> dirancang agar pengguna dari kalangan pekerja, perusahaan, PJK3, maupun masyarakat umum dapat menemukan regulasi dan informasi K3 secara cepat tanpa perlu masuk akun.</p><p>Selain pencarian dokumen di halaman <strong>Dokumen K3</strong>, Anda dapat memantau informasi terbaru pada bilah <em>Kabar terbaru</em> di bagian paling atas halaman serta melihat agenda kegiatan K3 nasional di halaman <strong>Artikel &amp; Agenda</strong>.</p>',
            ],
            [
                'category' => 'Pencarian & Unduh Dokumen',
                'title' => 'Cara Menyaring Regulasi, SKKNI, dan Status Hukum Dokumen',
                'slug' => 'cara-menyaring-regulasi-skkni-dan-status-hukum',
                'summary' => 'Pelajari cara memakai filter berlapis di repositori agar Anda hanya membaca aturan K3 yang masih berlaku.',
                'estimated_minutes' => 4,
                'sort_order' => 2,
                'steps' => [
                    [
                        'title' => 'Buka Halaman Dokumen K3',
                        'description' => 'Klik menu Dokumen K3 pada navigasi atas atau tautan Jelajahi Repositori di Beranda.',
                    ],
                    [
                        'title' => 'Atur Filter Jenis, Bidang, dan Tahun',
                        'description' => 'Pilih Jenis Dokumen (misalnya Regulasi K3 atau SKKNI K3), pilih Bidang terkait, dan tentukan tahun terbit bila diperlukan.',
                    ],
                    [
                        'title' => 'Pastikan Status Hukum Dokumen',
                        'description' => 'Gunakan filter Status Hukum untuk memprioritaskan dokumen berstatus Berlaku. Jika berstatus Dicabut atau Diubah, klik tautan dokumen pengganti pada halaman detail.',
                    ],
                    [
                        'title' => 'Pratinjau atau Unduh PDF',
                        'description' => 'Pada halaman detail dokumen, gunakan tombol Pratinjau / Unduh PDF untuk membaca dokumen secara langsung.',
                    ],
                ],
                'content' => '<p>Repositori dokumen K3 Hub mendukung pengurutan berdasarkan <strong>Terbaru</strong>, <strong>Paling Banyak Diakses</strong>, dan <strong>Terlama</strong>, serta pencarian lintas judul, nomor peraturan, dan ringkasan abstrak.</p><p>Anda juga dapat mengeklik tag topik (misalnya <em>#SMK3</em> atau <em>#RuangTerbatas</em>) untuk melihat seluruh dokumen dan artikel terkait dalam satu topik yang sama.</p>',
            ],
            [
                'category' => 'Integrasi TemanK3 & SNI BSN',
                'title' => 'Akses Layanan Perizinan TemanK3 dan Standar SNI BSN',
                'slug' => 'akses-layanan-perizinan-temank3-dan-sni-bsn',
                'summary' => 'Penjelasan alur pengalihan ke portal resmi TemanK3 untuk perizinan PJK3/personel serta ke Portal BSN untuk dokumen SNI.',
                'estimated_minutes' => 3,
                'sort_order' => 3,
                'steps' => [
                    [
                        'title' => 'Identifikasi Kebutuhan Layanan Anda',
                        'description' => 'Untuk referensi regulasi dan SKKNI tetap berada di K3 Hub, sedangkan untuk pengajuan perizinan PJK3, Riksa Uji, atau SKP gunakan TemanK3.',
                    ],
                    [
                        'title' => 'Klik Tautan Resmi TemanK3',
                        'description' => 'Tersedia di bilah atas, menu navigasi utama, serta bagian Ekosistem Web di footer portal.',
                    ],
                    [
                        'title' => 'Akses Teks SNI melalui Portal BSN',
                        'description' => 'Saat membuka dokumen bertipe SNI K3 di K3 Hub, klik tombol Buka di Portal SNI BSN untuk membaca dokumen resmi sesuai ketentuan hak cipta BSN.',
                    ],
                ],
                'content' => '<p>K3 Hub bekerja terintegrasi dengan ekosistem digital Kemnaker dan lembaga standar nasional. Tautan eksternal resmi selalu ditandai dengan ikon tautan keluar agar pengguna yakin mengakses domain pemerintah yang sah.</p>',
            ],
            [
                'category' => 'Panduan Pegawai & Admin',
                'title' => 'Pendaftaran Akun Pegawai, Verifikasi, dan Akses Dokumen Internal',
                'slug' => 'pendaftaran-akun-pegawai-verifikasi-dan-dokumen-internal',
                'summary' => 'Langkah registrasi bagi pegawai internal Kemnaker & UPTP Balai K3 untuk mengakses Kajian Internal dan Acara Rutin.',
                'estimated_minutes' => 4,
                'sort_order' => 4,
                'steps' => [
                    [
                        'title' => 'Daftarkan Akun dengan NIP/NIK dan Unit Kerja',
                        'description' => 'Buka halaman Daftar (/register), isi nama lengkap, email kedinasan, NIP/NIK yang valid, serta pilih unit kerja Anda.',
                    ],
                    [
                        'title' => 'Tunggu Persetujuan Administrator',
                        'description' => 'Selama proses verifikasi berlangsung, halaman Status Akun akan menampilkan status Menunggu Persetujuan.',
                    ],
                    [
                        'title' => 'Akses Dasbor Pegawai & Acara Rutin',
                        'description' => 'Setelah disetujui, masuk ke Dasbor Pegawai untuk melihat dokumen internal, menandai dokumen favorit, serta mengakses materi dan rekaman Acara Rutin.',
                    ],
                ],
                'content' => '<p>Untuk keamanan informasi internal, setiap akses dan unduhan pada dokumen bertanda <strong>Internal</strong> dicatat otomatis ke dalam Log Aktivitas sistem. Pegawai disarankan mengaktifkan autentikasi dua faktor (2FA) atau Passkey pada menu Pengaturan Keamanan.</p>',
            ],
            [
                'category' => 'Memulai K3 Hub',
                'title' => 'Cara Mengirim Pertanyaan atau Laporan Kendala ke Kemnaker',
                'slug' => 'cara-mengirim-pertanyaan-atau-laporan-kendala',
                'summary' => 'Panduan menggunakan formulir Hubungi Kami atau kanal resmi Halo Kemnaker 1500630.',
                'estimated_minutes' => 2,
                'sort_order' => 5,
                'steps' => [
                    [
                        'title' => 'Cek Halaman FAQ Terlebih Dahulu',
                        'description' => 'Sebagian besar pertanyaan umum seputar regulasi, SNI, dan TemanK3 sudah terjawab di halaman FAQ.',
                    ],
                    [
                        'title' => 'Buka Halaman Hubungi Kami',
                        'description' => 'Pilih topik yang paling sesuai pada formulir Hubungi Kami, tuliskan subjek yang spesifik, dan jelaskan kebutuhan Anda secara ringkas.',
                    ],
                    [
                        'title' => 'Simpan Nomor Referensi Pesan',
                        'description' => 'Setelah pesan terkirim, simpan nomor referensi yang muncul di layar atau hubungi Halo Kemnaker 1500630 untuk kebutuhan mendesak.',
                    ],
                ],
                'content' => '<p>Seluruh pesan yang masuk melalui halaman <strong>Hubungi Kami</strong> diteruskan ke panel pengelolaan untuk ditindaklanjuti oleh tim pengelola sesuai topik pertanyaan Anda.</p>',
            ],
        ];

        foreach ($guides as $guide) {
            HelpGuide::query()->updateOrCreate(
                ['slug' => $guide['slug']],
                [
                    'category' => $guide['category'],
                    'title' => $guide['title'],
                    'summary' => $guide['summary'],
                    'content' => $guide['content'],
                    'steps' => $guide['steps'],
                    'estimated_minutes' => $guide['estimated_minutes'],
                    'sort_order' => $guide['sort_order'],
                    'is_published' => true,
                ],
            );
        }
    }
}
