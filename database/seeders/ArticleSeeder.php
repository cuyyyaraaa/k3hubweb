<?php

namespace Database\Seeders;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Models\Article;
use App\Models\Category;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->where('email', 'admin@k3hub.kemnaker.go.id')->first();

        /** @var array<string, int> $categories */
        $categories = Category::query()->pluck('id', 'slug')->all();

        /** @var array<string, int> $tagMap */
        $tagMap = Tag::query()->pluck('id', 'slug')->all();

        // Remove obsolete sample/placeholder slugs from initial prototype seed
        Article::query()
            ->whereIn('slug', [
                'penguatan-mandat-direktorat-pengujian-promosi-dan-pengendalian-k3-permenaker-14-2026',
                'harmonisasi-standar-pengujian-k3-direktorat-dan-balai-2026',
                'implementasi-program-promotif-dan-implementatif-bulan-k3-nasional-2026',
                'lesson-learned-pengujian-bejana-tekanan-dan-ventilasi-ruang-terbatas',
                'lesson-learned-riksa-uji-pesawat-angkat-angkut-dan-integritas-alat-bantu-angkat',
                'lesson-learned-pengukuran-ergonomi-dan-iklim-kerja-panas-industri',
                'rakornis-penguji-k3-dan-bimtek-ergonomi-kerja-2026',
                'sosialisasi-pedoman-pengujian-instalasi-penyalur-petir-industri',
                'sharing-session-radar-82-pengujian-paparan-bahan-kimia-berbahaya',
            ])
            ->each(function (Article $obsolete): void {
                $obsolete->tags()->detach();
                $obsolete->delete();
            });

        $articles = [
            // =========================================================================
            // 01. BERITA RESMI KEMNAKER, BALAI BESAR K3 JAKARTA & DIREKTORAT BPK3
            // =========================================================================
            [
                'slug' => 'tingkatkan-pelayanan-publik-kemnaker-jaring-masukan-pengguna-balai-k3-jakarta',
                'category' => 'keselamatan-kerja',
                'type' => ArticleType::News,
                'title' => 'Tingkatkan Pelayanan Publik, Kemnaker Jaring Masukan Pengguna Balai K3 Jakarta',
                'excerpt' => 'Kemnaker melalui Balai Besar K3 Jakarta menggelar Forum Konsultasi Publik untuk meningkatkan standar pelayanan pengujian dan pemeriksaan kesehatan kerja.',
                'content' => "Kementerian Ketenagakerjaan (Kemnaker) melalui Balai Besar Keselamatan dan Kesehatan Kerja (BBK3) Jakarta menggelar Forum Konsultasi Publik secara virtual guna menjaring masukan langsung dari para pengguna layanan pengujian K3, sejalan dengan amanat Undang-Undang Nomor 25 Tahun 2009 tentang Pelayanan Publik dan PermenPANRB Nomor 16 Tahun 2017.\n\nSekretaris Direktorat Jenderal Pembinaan Pengawasan Ketenagakerjaan dan K3 (Sesditjen Binwasnaker & K3) Trisko Defriyansa menekankan bahwa prioritas pembenahan layanan mencakup kemudahan persyaratan, transparansi biaya, kepastian waktu penyelesaian layanan, akuntabilitas hasil pengujian, penanganan pengaduan masyarakat, serta penguatan aksesibilitas layanan bagi penyandang disabilitas.\n\nSeluruh masukan pemangku kepentingan pada forum ini dirumuskan ke dalam rencana tindak lanjut yang terukur guna memastikan pelayanan laboratorium pengujian dan kesehatan kerja semakin cepat, profesional, dan akuntabel.\n\nSumber resmi: https://kemnaker.go.id/news/detail/tingkatkan-pelayanan-publik-kemnaker-jaring-masukan-pengguna-balai-k3-jakarta",
                'published_at' => '2026-11-23 10:00:00',
                'tags' => ['balai-k3', 'pengujian-k3', 'kelembagaan-otk'],
            ],
            [
                'slug' => 'delegasi-penguji-k3-bpk3-pada-third-country-training-program-2026-malaysia',
                'category' => 'keselamatan-kerja',
                'type' => ArticleType::News,
                'title' => 'Penguji K3 Direktorat Bina Pengujian K3 Ikuti Third Country Training Program (TCTP) 2026 di Malaysia',
                'excerpt' => 'Penguji K3 Ahli Muda Direktorat Bina Pengujian K3 mewakili Indonesia pada forum pelatihan internasional Occupational Safety and Health for Asian Countries di Malaysia.',
                'content' => "Direktorat Bina Pengujian K3 mengirimkan delegasi Penguji K3 Ahli Muda, Neni Julyatri Sagala, S.K.M., M.K.K.K., untuk mewakili Indonesia pada ajang Third Country Training Program (TCTP) 2026: Occupational Safety and Health for Asian Countries yang berlangsung pada 3–14 Agustus 2026 di Malaysia.\n\nForum yang melibatkan praktisi dan profesional K3 dari berbagai negara Asia bersama Department of Occupational Safety and Health (DOSH) Malaysia ini menjadi ruang pertukaran pengalaman teknis terkait tata kelola manajemen K3, strategi pengendalian risiko di tempat kerja, serta pengembangan sistem pengujian keselamatan dan kesehatan kerja.\n\nPartisipasi aktif pejabat fungsional Penguji K3 pada forum internasional diharapkan memperkaya perspektif dan inovasi penguatan budaya K3 nasional.\n\nSumber resmi: https://www.instagram.com/binapengujiank3/p/DdIsvpVGjPn/",
                'published_at' => '2026-09-11 05:51:00',
                'tags' => ['penguji-k3', 'pengujian-k3', 'smk3'],
            ],
            [
                'slug' => 'sampling-pelayanan-laboratorium-bbk3-jakarta-pt-obsidian-stainless-steel',
                'category' => 'higiene-industri-b3',
                'type' => ArticleType::News,
                'title' => 'Sampling Kegiatan Pelayanan Laboratorium BBK3 Jakarta ke PT Obsidian Stainless Steel',
                'excerpt' => 'Tim Laboratorium Balai Besar K3 Jakarta melaksanakan sampling pengujian faktor fisika, kimia, dan ergonomi lingkungan kerja di sektor industri pengolahan logam.',
                'content' => "Tim Laboratorium Balai Besar K3 (BBK3) Jakarta melaksanakan kegiatan sampling dan pemantauan lapangan untuk mengevaluasi kelayakan lingkungan kerja operasional di PT Obsidian Stainless Steel, Kabupaten Konawe.\n\nEvaluasi lapangan mencakup tiga kelompok parameter utama: faktor fisika (pengukuran intensitas kebisingan dan tekanan iklim kerja), faktor kimia (pengujian paparan debu dan emisi gas berbahaya di udara kerja), serta faktor ergonomi (tinjauan postur dan beban kerja fisik tenaga kerja).\n\nPemetaan potensi bahaya secara terukur tersebut menjadi dasar perumusan pengendalian risiko yang tepat sasaran guna memenuhi kepatuhan terhadap peraturan perundang-undangan sekaligus mencegah Penyakit Akibat Kerja (PAK) dan Kecelakaan Kerja (KAK).\n\nSumber resmi: https://balaibesark3jakarta.kemnaker.go.id/berita/sampling-kegiatan-pelayanan-laboratorium-bbk-jakarta-ke-pt-obsidian-stainless-steel",
                'published_at' => '2026-08-20 09:30:00',
                'tags' => ['balai-k3', 'lingkungan-kerja', 'pengujian-k3', 'ergonomi'],
            ],
            [
                'slug' => 'sampling-pengujian-pesawat-angkat-angkut-bbk3-jakarta-pt-gapura-angkasa',
                'category' => 'keselamatan-kerja',
                'type' => ArticleType::News,
                'title' => 'Sampling Pengujian Pesawat Angkat dan Pesawat Angkut BBK3 Jakarta di PT Gapura Angkasa Bandara Soekarno-Hatta',
                'excerpt' => 'Balai Besar K3 Jakarta melakukan pemeriksaan dan pengujian peralatan pesawat angkat serta pesawat angkut di area operasional bandara.',
                'content' => "Balai Besar K3 (BBK3) Jakarta melaksanakan sampling pengujian pesawat angkat dan pesawat angkut di PT Gapura Angkasa, Bandara Internasional Soekarno-Hatta, sebagai bagian dari pengawasan dan peningkatan implementasi K3 di sektor kebandarudaraan.\n\nPengujian teknis ini memastikan seluruh peralatan angkat dan angkut yang beroperasi di lapangan berada dalam kondisi laik, memenuhi syarat keselamatan kerja, serta sesuai ketentuan peraturan K3 yang berlaku guna meminimalkan risiko kecelakaan kerja.\n\nSumber resmi: https://balaibesark3jakarta.kemnaker.go.id/berita/sampling-kegiatan-pelayanan-bbk3-jakarta-pengujian-pesawat-angkat-pesawat-angkut-pt-gapura-angkasa-bandara-internasional-soekarno-hatta",
                'published_at' => '2026-08-20 09:00:00',
                'tags' => ['balai-k3', 'pesawat-angkat-angkut', 'pengujian-k3'],
            ],
            [
                'slug' => 'menaker-dorong-optimalisasi-laboratorium-dan-klinik-pratama-bbk3-jakarta',
                'category' => 'kesehatan-kerja',
                'type' => ArticleType::News,
                'title' => 'Menteri Ketenagakerjaan RI Dorong Optimalisasi Laboratorium dan Klinik Pratama di Balai Besar K3 Jakarta',
                'excerpt' => 'Menaker Yassierli meninjau fasilitas laboratorium pengujian lingkungan kerja dan Klinik Pratama pemeriksaan kesehatan kerja di Balai Besar K3 Jakarta.',
                'content' => "Menteri Ketenagakerjaan RI Prof. Ir. Yassierli, S.T., M.T., Ph.D. melaksanakan kunjungan kerja ke Balai Besar K3 (BBK3) Jakarta untuk meninjau secara langsung fasilitas laboratorium pengujian lingkungan kerja dan layanan Klinik Pratama pemeriksaan kesehatan tenaga kerja.\n\nDalam arahannya, Menaker mendorong agar kapasitas laboratorium dimaksimalkan untuk menghadirkan hasil pengujian yang akurat, terpercaya, dan sesuai standar nasional maupun internasional. Selain aspek pengujian, BBK3 Jakarta juga didorong memperkuat fungsi preventif dan promotif melalui pemeriksaan kesehatan berkala, pembaruan teknologi alat uji, peningkatan kompetensi SDM, serta penguatan sinergi bersama pelaku industri.\n\nSumber resmi: https://balaibesark3jakarta.kemnaker.go.id/berita/menteri-ketenagakerjaan-ri-dorong-optimalisasi-laboratorium-dan-klinik-pratama-di-balai-besar-k3-jakarta",
                'published_at' => '2026-04-17 14:00:00',
                'tags' => ['balai-k3', 'kesehatan-kerja', 'pengujian-k3'],
            ],
            [
                'slug' => 'bulan-k3-2026-dimulai-menaker-pekerja-harus-pulang-dengan-selamat',
                'category' => 'keselamatan-kerja',
                'type' => ArticleType::News,
                'title' => 'Bulan K3 2026 Dimulai, Menaker: Pekerja Harus Pulang dengan Selamat',
                'excerpt' => 'Pencanangan Bulan K3 Nasional Tahun 2026 mengusung penguatan ekosistem pengelolaan K3 yang profesional, andal, dan kolaboratif serta peran aktif Balai K3.',
                'content' => "Menteri Ketenagakerjaan Yassierli memimpin Apel Hari K3 dan Pencanangan Bulan K3 Nasional Tahun 2026 di Bekasi dengan mengusung tema \"Membangun Ekosistem Pengelolaan K3 Nasional yang Profesional, Andal, dan Kolaboratif\".\n\nMenaker memaparkan bahwa berdasarkan data ketenagakerjaan terdapat 319.224 kasus kecelakaan kerja terlapor pada tahun 2024, sehingga K3 harus dipandang sebagai nilai dan hak dasar agar setiap pekerja dapat pulang dengan selamat. Agenda aksi K3 tahun 2026 diarahkan pada penyempurnaan standar dan regulasi, transformasi digitalisasi layanan K3, penguatan peran Balai K3 sebagai motor penggerak promotif dan preventif di daerah, sertifikasi Ahli K3 melalui LSP, serta sosialisasi SMK3 dan Norma 100.\n\nSumber resmi: https://kemnaker.go.id/news/detail/bulan-k3-2026-dimulai-menaker-pekerja-harus-pulang-dengan-selamat",
                'published_at' => '2026-01-12 10:00:00',
                'tags' => ['bulan-k3-nasional', 'smk3', 'balai-k3', 'kepmenaker'],
            ],
            [
                'slug' => 'menaker-aktifkan-balai-k3-surabaya-perkuat-layanan-pengujian-k3',
                'category' => 'higiene-industri-b3',
                'type' => ArticleType::News,
                'title' => 'Menaker Aktifkan Balai K3 Surabaya, Perkuat Layanan Pengujian K3 di Jawa Timur hingga NTT',
                'excerpt' => 'Aktivasi Balai K3 Surabaya menjadi UPTP K3 ke-6 di bawah Kemnaker untuk memperluas layanan pengujian dan pembinaan K3 di kawasan timur Indonesia.',
                'content' => "Menteri Ketenagakerjaan Yassierli meresmikan aktivasi Balai K3 Surabaya pada 5 Januari 2026 (sebelumnya Balai Hiperkes dan K2 Surabaya yang dikelola bersama Disnakertrans Provinsi Jawa Timur) menjadi unit pelaksana teknis di bawah pengelolaan penuh Kementerian Ketenagakerjaan.\n\nPengelolaan penuh tersebut dibarengi penguatan sumber daya manusia, anggaran, program kerja, peralatan laboratorium, dan penataan struktur organisasi. Balai K3 Surabaya melengkapi lima Balai K3 Kemnaker sebelumnya (Jakarta, Bandung, Samarinda, Makassar, dan Medan) untuk menjangkau layanan pengujian K3 dan pelatihan K3 bagi lebih dari 1,4 juta objek perusahaan di wilayah Jawa Timur, Bali, NTB, dan NTT.\n\nSumber resmi: https://kemnaker.go.id/news/detail/menaker-aktifkan-balai-k3-surabaya-ini-dampaknya-buat-pekerja-dan-pengusaha",
                'published_at' => '2026-01-06 11:00:00',
                'tags' => ['balai-k3', 'pengujian-k3', 'kelembagaan-otk'],
            ],
            [
                'slug' => 'menaker-transformasi-pengujian-k3-kunci-keselamatan-kerja-lebih-baik',
                'category' => 'keselamatan-kerja',
                'type' => ArticleType::News,
                'title' => 'Menaker: Transformasi Pengujian K3 Kunci Keselamatan Kerja yang Lebih Baik',
                'excerpt' => 'FGD Nasional Pengujian K3 menyoroti transformasi tata kelola pengujian K3 serta kejelasan peran antara Pengawas Ketenagakerjaan Spesialis dan Penguji K3.',
                'content' => "Dalam Forum Group Discussion (FGD) Nasional Pengujian K3 di Ruang Tridharma Kemnaker, Jakarta, Menteri Ketenagakerjaan Yassierli menegaskan pentingnya transformasi penyelenggaraan pengujian K3 guna memastikan pelindungan tenaga kerja di seluruh sektor industri.\n\nMenaker menguraikan pembedaan antara Pengujian Norma K3 dan Pengujian K3 teknis serta menekankan urgensi kejelasan regulasi, pembagian peran, dan kewenangan antara Jabatan Fungsional Pengawas Ketenagakerjaan Spesialis (PermenPANRB Nomor 30 Tahun 2020) dan Penguji K3 (PermenPANRB Nomor 31 Tahun 2020). Plt. Dirjen Binwasnaker & K3 Fahrurozi menyampaikan bahwa hasil diskusi menjadi bahan perumusan kebijakan pembinaan dan pembaruan regulasi pengawasan ketenagakerjaan dan K3.\n\nSumber resmi: https://kemnaker.go.id/news/detail/menaker-transformasi-pengujian-k3-kunci-keselamatan-kerja-yang-lebih-baik",
                'published_at' => '2025-02-27 13:00:00',
                'tags' => ['penguji-k3', 'pengujian-k3', 'kelembagaan-otk'],
            ],

            // =========================================================================
            // 02. EDUKASI TEKNIS & LESSON LEARNED K3 (@binapengujiank3 & BINWASNAKER K3)
            // =========================================================================
            [
                'slug' => 'edukasi-k3-kebakaran-bukan-selalu-berawal-dari-api-waspada-instalasi-listrik',
                'category' => 'keselamatan-kerja',
                'type' => ArticleType::LessonLearned,
                'title' => 'Kebakaran Bukan Selalu Berawal dari Api: Waspada Korsleting & Instalasi Listrik Tidak Aman',
                'excerpt' => 'Pembelajaran keselamatan kelistrikan dari kampanye resmi @binapengujiank3 dan @ditjenbinwasnakerdank3 tentang risiko kabel rusak, sambungan longgar, dan beban berlebih.',
                'content' => "Listrik yang digunakan setiap hari di tempat kerja maupun fasilitas umum dapat menjadi pemicu kebakaran apabila instalasi dan pemanfaatannya tidak memenuhi standar K3 listrik.\n\nBerdasarkan publikasi edukasi K3 resmi Direktorat Bina Pengujian K3 bersama Ditjen Binwasnaker & K3, titik kritis pemicu kebakaran kelistrikan yang wajib diwaspadai meliputi:\n1. Instalasi listrik yang tidak aman atau tidak diperiksa dan diuji secara berkala sesuai standar PUIL 2020 dan Permenaker Nomor 12 Tahun 2015 jo. Nomor 33 Tahun 2015.\n2. Kabel listrik yang rusak atau terkelupas serta sambungan penghantar yang longgar sehingga menimbulkan pemanasan berlebih (overheating) dan percikan api.\n3. Penggunaan peralatan listrik melebihi kapasitas beban rangkaian.\n\nPencegahan kebakaran bukan hanya tanggung jawab pemilik bangunan, melainkan kewajiban bersama pengelola, pekerja, penghuni, dan pemangku kepentingan terkait — mulai dari memastikan instalasi aman, mengenali tanda bahaya dini, hingga memahami jalur evakuasi.\n\nSumber resmi: https://www.instagram.com/binapengujiank3/p/DgZ0Gi5HzFI/",
                'published_at' => '2026-12-01 17:55:00',
                'tags' => ['listrik', 'kebakaran', 'sni'],
            ],
            [
                'slug' => 'edukasi-k3-peringatan-hari-aids-sedunia-pencegahan-hiv-aids-di-tempat-kerja',
                'category' => 'kesehatan-kerja',
                'type' => ArticleType::LessonLearned,
                'title' => 'Peringatan Hari AIDS Sedunia 2026: Edukasi, Deteksi Dini, dan Pencegahan Stigma HIV/AIDS di Tempat Kerja',
                'excerpt' => 'Kampanye Hari AIDS Sedunia 1 Desember 2026 oleh Direktorat Bina Pengujian K3 untuk mendorong tempat kerja yang sehat, inklusif, dan bebas diskriminasi.',
                'content' => "Memperingati Hari AIDS Sedunia pada 1 Desember 2026, Direktorat Bina Pengujian K3 mengajak seluruh perusahaan dan pekerja memperkuat langkah edukasi serta pencegahan HIV/AIDS di lingkungan kerja sejalan dengan ketentuan Kepmenakertrans Nomor KEP.68/MEN/IV/2004.\n\nPoin pembelajaran utama bagi pengelola K3, P2K3, dan pelayanan kesehatan kerja meliputi:\n1. Mengedepankan edukasi informasi kesehatan yang benar mengenai cara pencegahan penularan HIV.\n2. Mendorong kesadaran deteksi dini dan akses layanan konseling maupun pemeriksaan sukarela.\n3. Menghentikan stigma dan perlakuan diskriminatif terhadap pekerja dengan HIV/AIDS serta menjaga kerahasiaan data medis tenaga kerja.\n\nSumber resmi: https://www.instagram.com/binapengujiank3/p/DgZlTPDJEbL/",
                'published_at' => '2026-12-01 15:46:00',
                'tags' => ['kesehatan-kerja', 'kepmenaker'],
            ],
            [
                'slug' => 'klik-literasi-k3-psychological-first-aid-pfa-di-tempat-kerja',
                'category' => 'ergonomi-psikologi-kerja',
                'type' => ArticleType::LessonLearned,
                'title' => 'KLIK Literasi K3: Tiga Langkah Psychological First Aid (PFA) di Tempat Kerja',
                'excerpt' => 'Panduan literasi psikologi kerja dari @binapengujiank3 tentang cara memberikan dukungan awal yang manusiawi saat rekan kerja mengalami tekanan emosional atau panik.',
                'content' => "Ketika rekan kerja tiba-tiba mengalami kepanikan atau tekanan psikologis berat di tempat kerja, respons awal dari rekan di sekitarnya sangat menentukan kondisi pemulihan sesaat.\n\nMelalui seri KLIK (Literasi Informasi K3), Direktorat Bina Pengujian K3 memperkenalkan konsep Psychological First Aid (PFA) sebagai bentuk dukungan awal yang sederhana, praktis, dan manusiawi — tanpa mengharuskan pemberi bantuan berprofesi sebagai tenaga ahli kesehatan mental:\n1. Amati situasi dengan tenang, pastikan keselamatan fisik rekan kerja terlebih dahulu, dan beri ruang yang aman.\n2. Dengarkan keluhan atau kebutuhannya dengan penuh empati tanpa menghakimi atau memaksanya langsung bercerita.\n3. Hubungkan dengan dukungan lanjutan yang tepat apabila dibutuhkan, seperti atasan langsung, petugas P3K, atau layanan kesehatan kerja perusahaan.\n\nPenerapan PFA mendukung pengelolaan faktor psikologi kerja sebagaimana diatur dalam Permenaker Nomor 5 Tahun 2018.\n\nSumber resmi: https://www.instagram.com/binapengujiank3/p/Dd5dWpAmkxJ/",
                'published_at' => '2026-09-30 11:18:00',
                'tags' => ['psikologi-kerja', 'kesehatan-kerja', 'p3k'],
            ],

            // =========================================================================
            // 03. AGENDA & KEGIATAN RESMI DIREKTORAT (@binapengujiank3 & BBK3 JAKARTA)
            // =========================================================================
            [
                'slug' => 'sharing-session-radar-human-centered-safety-ergonomi-dan-rekayasa-k3',
                'category' => 'ergonomi-psikologi-kerja',
                'type' => ArticleType::Agenda,
                'title' => 'Sharing Session RADAR: Human-Centered Safety — Ergonomi dan Rekayasa K3',
                'excerpt' => 'Sharing Session RADAR Direktorat Bina Pengujian K3 membahas pendekatan Human-Centered Safety, ergonomi industri, dan rekayasa K3 bersama Guru Besar Teknik Industri UBAYA.',
                'content' => "Direktorat Bina Pengujian K3 menyelenggarakan Sharing Session RADAR bertema \"Human-Centered Safety | Ergonomi dan Rekayasa K3\".\n\nDetail Pelaksanaan:\n- Hari / Tanggal: Rabu, 23 Desember 2026\n- Waktu: Pukul 08.30 WIB s.d. selesai\n- Media: Zoom Meeting (https://us06web.zoom.us/j/86290429199 | Meeting ID: 862 9042 9199)\n- Narasumber: Prof. Ir. Markus Hartono, S.T., M.Sc., Ph.D., DTPC, CHFP, IPU, ASEAN Eng., GRI CSP. (Dean for the Faculty of Creative Industries & Full Professor of Industrial Engineering, University of Surabaya / UBAYA)\n\nMateri paparan resmi tersedia pada halaman detail sesi Edukasi K3.\n\nSumber resmi: Folder MATERI RADAR Direktorat Bina Pengujian K3 (https://drive.google.com/drive/folders/1E0igbdpy7m2ua9mQCVmCIAz9g7uojQsF)",
                'event_date' => '2026-12-23',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'published_at' => '2026-12-23 00:13:00',
                'tags' => ['ergonomi', 'pengujian-k3', 'balai-k3'],
            ],
            [
                'slug' => 'sharing-session-radar-work-smart-work-safe-lingkungan-kerja-sehat',
                'category' => 'higiene-industri-b3',
                'type' => ArticleType::Agenda,
                'title' => 'Sharing Session RADAR: Work Smart, Work Safe — Menciptakan Lingkungan Kerja Sehat untuk Karier Berkelanjutan',
                'excerpt' => 'Sharing Session RADAR membahas pengelolaan lingkungan kerja yang sehat, produktif, dan berkelanjutan bersama praktisi industri.',
                'content' => "Direktorat Bina Pengujian K3 menyelenggarakan Sharing Session RADAR bertema \"Work Smart, Work Safe: Menciptakan Lingkungan Kerja Sehat untuk Karier Berkelanjutan\".\n\nDetail Pelaksanaan:\n- Hari / Tanggal: Rabu, 16 Desember 2026\n- Waktu: Pukul 08.30 WIB s.d. selesai\n- Media: Zoom Meeting (https://us06web.zoom.us/j/86290429199 | Meeting ID: 862 9042 9199)\n- Narasumber: Edo Nur Yusuf, S.T., M.K.K.K. (Head of Environment & Food Division PT Carsurin Tbk)\n- Fasilitas: Gratis E-Certificate dan E-Modul\n\nSumber resmi: https://www.instagram.com/p/Dg87G6FJ_YB/",
                'event_date' => '2026-12-16',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'published_at' => '2026-12-14 09:10:00',
                'tags' => ['lingkungan-kerja', 'kesehatan-kerja', 'pengujian-k3'],
            ],
            [
                'slug' => 'sharing-session-radar-saat-otak-paling-rawan-salah-irama-sirkadian',
                'category' => 'ergonomi-psikologi-kerja',
                'type' => ArticleType::Agenda,
                'title' => 'Sharing Session RADAR: Saat Otak Paling Rawan Salah — Membaca Irama Sirkadian untuk Mencegah Kecelakaan Kerja',
                'excerpt' => 'Sharing Session RADAR mengupas peran irama sirkadian, fisiologi kerja, dan kewaspadaan kognitif dalam pencegahan kecelakaan kerja.',
                'content' => "Direktorat Bina Pengujian K3 menyelenggarakan Sharing Session RADAR bertema \"Saat Otak Paling Rawan Salah : Membaca Irama Sirkadian untuk Mencegah Kecelakaan Kerja\".\n\nDetail Pelaksanaan:\n- Hari / Tanggal: Rabu, 9 Desember 2026\n- Waktu: Pukul 08.30 WIB s.d. selesai\n- Media: Zoom Meeting (https://us06web.zoom.us/j/86290429199 | Meeting ID: 862 9042 9199)\n- Narasumber: Auditya Purwandini Sutarto, S.T., M.Si., Ph.D. (Dosen Teknik Industri FTTM UNAIR | Peneliti Bidang Fisiologi Kerja | Anggota PEI)\n- Fasilitas: Gratis E-Certificate dan E-Modul\n\nSumber resmi: https://www.instagram.com/p/Dgq1GMmRWRO/",
                'event_date' => '2026-12-09',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'published_at' => '2026-12-07 10:00:00',
                'tags' => ['ergonomi', 'psikologi-kerja', 'kesehatan-kerja'],
            ],
            [
                'slug' => 'restok-rekomendasi-skema-sertifikasi-k3-live-tiktok-binapengujiank3',
                'category' => 'keselamatan-kerja',
                'type' => ArticleType::Agenda,
                'title' => 'ReSTok — Rekomendasi Skema on TikTok: Konsultasi Skema Sertifikasi K3 (Kepmenaker No. 5/2026)',
                'excerpt' => 'Program konsultasi siaran langsung mingguan Direktorat Bina Pengujian K3 membahas rekomendasi skema sertifikasi K3, persyaratan, dan tanya jawab langsung setiap Kamis pukul 09.00 WIB.',
                'content' => "Direktorat Bina Pengujian K3 menyelenggarakan program layanan informasi rutin mingguan bertajuk ReSTok (Rekomendasi Skema on TikTok) untuk menjawab pertanyaan masyarakat, praktisi K3, dan lembaga sertifikasi terkait skema sertifikasi K3.\n\nTopik pembahasan meliputi:\n- Ketentuan rekomendasi skema sertifikasi K3 mengacu Kepmenaker Nomor 5 Tahun 2026.\n- Persyaratan pengajuan dan tahapan proses penerbitan rekomendasi skema.\n- Sesi tanya jawab interaktif langsung bersama tim Direktorat.\n\nJadwal: Setiap hari Kamis pukul 09.00 WIB — Live di TikTok @binapengujiank3 (https://www.tiktok.com/@binapengujiank3).\n\nSumber resmi: https://www.instagram.com/p/DdBOldOpm2u/",
                'event_date' => '2026-09-08',
                'location' => 'Live TikTok @binapengujiank3 (Setiap Kamis, 09.00 WIB)',
                'published_at' => '2026-09-08 15:13:00',
                'tags' => ['skkni', 'kepmenaker', 'pengujian-k3'],
            ],
            [
                'slug' => 'sharing-session-radar-perkembangan-kendaraan-energi-terbarukan-tiongkok',
                'category' => 'higiene-industri-b3',
                'type' => ArticleType::Agenda,
                'title' => 'Sharing Session RADAR: Perkembangan Kendaraan Energi Terbarukan di Tiongkok',
                'excerpt' => 'Webinar Sharing Session RADAR Direktorat Bina Pengujian K3 bersama Pengawas Ketenagakerjaan Ahli Pertama via Zoom Meeting (Gratis E-Certificate & E-Modul).',
                'content' => "Direktorat Bina Pengujian K3 bersama jejaring Balai K3 dan Direktorat di lingkungan Ditjen Binwasnaker & K3 menyelenggarakan Sharing Session RADAR bertema \"Perkembangan Kendaraan Energi Terbarukan di Tiongkok\".\n\nDetail Pelaksanaan:\n- Hari / Tanggal: Rabu, 2 Desember 2026\n- Waktu: Pukul 08.00 WIB s.d. selesai\n- Media: Zoom Meeting (https://us06web.zoom.us/j/86290429199 | Meeting ID: 862 9042 9199)\n- Narasumber: Kevin Kurniawan (Pengawas Ketenagakerjaan Ahli Pertama)\n- Fasilitas: Gratis E-Certificate dan E-Modul\n\nSumber resmi: https://www.instagram.com/binapengujiank3/p/DgZCgokpFpf/",
                'event_date' => '2026-12-02',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'published_at' => '2026-12-01 10:42:00',
                'tags' => ['pengujian-k3', 'balai-k3'],
            ],
            [
                'slug' => 'sharing-session-radar-komunikasi-risiko-bencana-industri-evakuasi-inklusif',
                'category' => 'keselamatan-kerja',
                'type' => ArticleType::Agenda,
                'title' => 'Sharing Session RADAR: Komunikasi Risiko Bencana Industri dan Evakuasi Inklusif',
                'excerpt' => 'Sharing Session RADAR membahas komunikasi risiko kedaruratan industri dan prosedur evakuasi inklusif bersama akademisi Teknik Industri Untirta.',
                'content' => "Direktorat Bina Pengujian K3 mengundang praktisi K3, pengawas ketenagakerjaan, penguji K3, dan masyarakat umum mengikuti Sharing Session RADAR bertema \"Komunikasi Risiko Bencana Industri dan Evakuasi Inklusif\".\n\nDetail Pelaksanaan:\n- Hari / Tanggal: Rabu, 25 November 2026\n- Waktu: Pukul 08.30 WIB s.d. selesai\n- Media: Zoom Meeting (https://us06web.zoom.us/j/86290429199 | Meeting ID: 862 9042 9199)\n- Narasumber: Dr. Ir. Yayan Harry Yadi, S.T., M.T., CPS (Koordinator Prodi Magister Teknik Industri & Manajemen Universitas Sultan Ageng Tirtayasa)\n- Fasilitas: Gratis E-Certificate dan E-Modul\n\nSumber resmi: https://www.instagram.com/binapengujiank3/p/DgHG0bzJCkl/",
                'event_date' => '2026-11-25',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'published_at' => '2026-11-24 11:33:00',
                'tags' => ['smk3', 'kebakaran', 'balai-k3'],
            ],
            [
                'slug' => 'sharing-session-radar-evaluasi-risiko-ergonomi-di-industri',
                'category' => 'ergonomi-psikologi-kerja',
                'type' => ArticleType::Agenda,
                'title' => 'Sharing Session RADAR: Evaluasi Risiko Ergonomi di Industri — dari Identifikasi Bahaya hingga Intervensi Pengendalian',
                'excerpt' => 'Sharing Session RADAR membahas metode identifikasi bahaya ergonomi hingga perancangan intervensi pengendalian di tempat kerja.',
                'content' => "Direktorat Bina Pengujian K3 menyelenggarakan Sharing Session RADAR dengan topik \"Evaluasi Risiko Ergonomi di Industri - dari Identifikasi Bahaya hingga Intervensi Pengendalian\".\n\nDetail Pelaksanaan:\n- Hari / Tanggal: Rabu, 18 November 2026\n- Waktu: Pukul 08.30 WIB s.d. selesai\n- Media: Zoom Meeting (https://us06web.zoom.us/j/86290429199 | Meeting ID: 862 9042 9199)\n- Narasumber: Dr. Lamto Widodo, S.T., M.T. (Kepala Lab. Ergonomi dan Perancangan Sistem Kerja, Teknik Industri Universitas Tarumanagara)\n- Fasilitas: Gratis E-Certificate dan E-Modul\n\nSumber resmi: https://www.instagram.com/binapengujiank3/p/Df04YlOJoUR/",
                'event_date' => '2026-11-18',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'published_at' => '2026-11-17 09:41:00',
                'tags' => ['ergonomi', 'pengujian-k3', 'balai-k3'],
            ],
            [
                'slug' => 'bimtek-k3-boiler-heatech-indonesia-jiexpo-kemayoran',
                'category' => 'keselamatan-kerja',
                'type' => ArticleType::Agenda,
                'title' => 'Bimbingan Teknis K3 Boiler — HEATECH INDONESIA bersama Direktur Bina Pengujian K3',
                'excerpt' => 'Direktur Bina Pengujian K3 hadir sebagai keynote speaker dalam Bimbingan Teknis K3 Boiler untuk memperkuat standar keselamatan pengoperasian ketel uap industri.',
                'content' => "Direktur Bina Pengujian K3 hadir sebagai keynote speaker dalam kegiatan Bimbingan Teknis K3 Boiler yang diselenggarakan bersama HEATECH INDONESIA di JIEXPO Kemayoran pada Rabu, 4 November 2026.\n\nDengan semangat \"Tekanan Tinggi, Standar Keselamatan Tak Boleh Rendah\", kegiatan ini menjadi forum penguatan pemahaman dan komitmen bersama antara pemerintah dan dunia industri dalam penerapan syarat-syarat K3 pada pengoperasian boiler guna mencegah kecelakaan kerja serta melindungi tenaga kerja.\n\nSumber resmi: https://www.instagram.com/binapengujiank3/reel/DfUeTcFp4LX/",
                'event_date' => '2026-11-04',
                'location' => 'JIEXPO Kemayoran, Jakarta',
                'published_at' => '2026-11-04 19:38:00',
                'tags' => ['bejana-tekanan', 'pesawat-tenaga-produksi', 'pengujian-k3'],
            ],
        ];

        foreach ($articles as $item) {
            $article = Article::query()->firstOrNew(['slug' => $item['slug']]);
            $isNew = ! $article->exists;

            $article->fill([
                'category_id' => $categories[$item['category']] ?? null,
                'created_by' => $admin?->id,
                'title' => $item['title'],
                'type' => $item['type'],
                'excerpt' => $item['excerpt'],
                'content' => $item['content'],
                'event_date' => isset($item['event_date']) ? Carbon::parse($item['event_date']) : null,
                'location' => $item['location'] ?? null,
                'status' => ContentStatus::Published,
                'published_at' => Carbon::parse($item['published_at']),
            ]);

            if ($isNew) {
                $article->view_count = 0;
            }

            $article->save();

            $tagIds = [];
            foreach ($item['tags'] as $tagSlug) {
                if (isset($tagMap[$tagSlug])) {
                    $tagIds[] = $tagMap[$tagSlug];
                }
            }
            if ($tagIds !== []) {
                $article->tags()->sync($tagIds);
            }
        }
    }
}
