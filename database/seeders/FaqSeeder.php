<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'category' => 'Umum & K3 Hub',
                'question' => 'Apa itu K3 Hub Kementerian Ketenagakerjaan dan hubungannya dengan TemanK3?',
                'answer' => '<p><strong>K3 Hub</strong> adalah portal informasi, repositori regulasi, standar teknis, serta pusat publikasi Keselamatan dan Kesehatan Kerja (K3) resmi di bawah <strong>Kementerian Ketenagakerjaan Republik Indonesia</strong>.</p><p>Portal ini menjadi pengembangan ekosistem informasi yang melengkapi portal layanan perizinan <strong>TemanK3</strong> (<a href="https://temank3.kemnaker.go.id" target="_blank" rel="noopener noreferrer">temank3.kemnaker.go.id</a>). Seluruh pengajuan perizinan PJK3, Riksa Uji, dan SKP tetap diproses melalui TemanK3.</p>',
                'sort_order' => 1,
            ],
            [
                'category' => 'Umum & K3 Hub',
                'question' => 'Apakah masyarakat umum dapat mengakses portal K3 Hub tanpa login?',
                'answer' => '<p>Ya. Seluruh regulasi K3 publik, SKKNI, rujukan SNI, panduan teknis, berita, agenda kegiatan, profil Kemnaker, serta halaman bantuan &amp; FAQ dapat diakses secara gratis oleh masyarakat umum, pekerja, perusahaan, dan akademisi tanpa perlu mendaftar akun.</p>',
                'sort_order' => 2,
            ],
            [
                'category' => 'Dokumen & Regulasi K3',
                'question' => 'Bagaimana cara mencari dan mengunduh dokumen regulasi atau SKKNI K3?',
                'answer' => '<p>Buka menu <strong>Dokumen K3</strong> atau gunakan kolom pencarian di Beranda. Anda dapat menyaring dokumen berdasarkan <strong>Bidang K3</strong>, <strong>Jenis Dokumen</strong> (Regulasi, SKKNI, SNI, Panduan, Edukasi), <strong>Tahun</strong>, dan <strong>Status Hukum</strong>. Untuk berkas PDF publik, pratinjau dan unduhan tersedia langsung pada halaman detail dokumen.</p>',
                'sort_order' => 3,
            ],
            [
                'category' => 'Dokumen & Regulasi K3',
                'question' => 'Mengapa dokumen Standar Nasional Indonesia (SNI) diarahkan ke Portal SNI BSN?',
                'answer' => '<p>Hak cipta teks lengkap Standar Nasional Indonesia (SNI) dimiliki oleh <strong>Badan Standardisasi Nasional (BSN)</strong>. K3 Hub menyediakan metadata resmi, nomor SNI, dan ringkasan relevansinya, lalu mengarahkan Anda ke portal resmi <a href="https://akses-sni.bsn.go.id/" target="_blank" rel="noopener noreferrer">akses-sni.bsn.go.id</a> agar kepatuhan lisensi dan pembaruan standar tetap terjaga.</p>',
                'sort_order' => 4,
            ],
            [
                'category' => 'Dokumen & Regulasi K3',
                'question' => 'Bagaimana mengetahui apakah suatu peraturan K3 masih berlaku atau sudah dicabut?',
                'answer' => '<p>Setiap dokumen regulasi di K3 Hub memiliki lencana status hukum: <strong>Berlaku</strong>, <strong>Diubah Sebagian</strong>, atau <strong>Dicabut</strong>. Jika suatu regulasi telah dicabut atau diubah, halaman detail dokumen menampilkan kotak peringatan beserta tautan langsung menuju peraturan penggantinya.</p>',
                'sort_order' => 5,
            ],
            [
                'category' => 'Layanan TemanK3',
                'question' => 'Di mana saya mengurus perizinan PJK3, Riksa Uji, atau lisensi Ahli K3 / Penguji?',
                'answer' => '<p>Layanan perizinan operasional seperti pendaftaran PJK3, pengajuan pemeriksaan dan pengujian objek K3 (Riksa Uji), serta penerbitan atau perpanjangan SKP/lisensi personel K3 tetap dilayani melalui portal resmi <strong>TemanK3 Kemnaker</strong> melalui tautan <em>TemanK3</em> pada bilah navigasi atas.</p>',
                'sort_order' => 6,
            ],
            [
                'category' => 'Layanan TemanK3',
                'question' => 'Bagaimana jika terdapat kendala teknis atau pertanyaan terkait layanan K3 Kemnaker?',
                'answer' => '<p>Anda dapat mengirim pertanyaan langsung melalui formulir pada halaman <strong>Hubungi Kami</strong>, atau menghubungi layanan informasi resmi Kementerian Ketenagakerjaan melalui <strong>Halo Kemnaker 1500630</strong> pada hari kerja (Senin–Jumat, 08.00–16.00 WIB).</p>',
                'sort_order' => 7,
            ],
            [
                'category' => 'Akun & Akses Internal',
                'question' => 'Siapa saja yang dapat mendaftar akun pada portal K3 Hub?',
                'answer' => '<p>Pendaftaran akun ditujukan khusus bagi <strong>pegawai dan penguji K3 internal</strong> di lingkungan Kementerian Ketenagakerjaan dan UPTP Balai K3 untuk mengakses dokumen kajian/riset internal serta arsip materi Acara Rutin. Masyarakat umum tidak memerlukan akun untuk memanfaatkan layanan informasi publik.</p>',
                'sort_order' => 8,
            ],
            [
                'category' => 'Akun & Akses Internal',
                'question' => 'Mengapa akun yang baru didaftarkan berstatus Menunggu Persetujuan?',
                'answer' => '<p>Setiap pendaftar baru akan melalui proses verifikasi NIP/NIK dan unit kerja oleh Administrator pengelola K3 Hub untuk menjaga keamanan dokumen kajian internal. Setelah disetujui, status akun otomatis aktif dan dapat masuk ke Dasbor Pegawai.</p>',
                'sort_order' => 9,
            ],
        ];

        foreach ($items as $item) {
            Faq::query()->updateOrCreate(
                ['question' => $item['question']],
                [
                    'category' => $item['category'],
                    'answer' => $item['answer'],
                    'sort_order' => $item['sort_order'],
                    'is_published' => true,
                ],
            );
        }
    }
}
