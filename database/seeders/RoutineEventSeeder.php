<?php

namespace Database\Seeders;

use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use App\Enums\RecordingType;
use App\Enums\RoutineRecurrence;
use App\Models\Article;
use App\Models\Category;
use App\Models\EducationMaterial;
use App\Models\RoutineProgram;
use App\Models\RoutineSession;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class RoutineEventSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->where('email', 'admin@k3hub.kemnaker.go.id')->first();

        /** @var array<string, int> $categories */
        $categories = Category::query()->pluck('id', 'slug')->all();
        $defaultCategoryId = $categories['keselamatan-kerja'] ?? (int) Category::query()->value('id');

        // Purge obsolete/synthetic records from earlier prototype seeds
        RoutineSession::query()
            ->whereIn('slug', [
                'radar-79-evaluasi-risiko-ergonomi-di-industri',
                'radar-80-komunikasi-risiko-bencana-industri-evakuasi-inklusif',
                'radar-81-perkembangan-kendaraan-energi-terbarukan-tiongkok',
                'radar-82-pengujian-paparan-bahan-kimia-berbahaya',
                'restok-konsultasi-skema-sertifikasi-k3-kepmenaker-5-2026',
            ])
            ->each(function (RoutineSession $obsolete): void {
                $obsolete->educationMaterials()->detach();
                $obsolete->delete();
            });

        EducationMaterial::query()
            ->where('slug', 'materi-radar-82-pengujian-paparan-bahan-kimia-berbahaya')
            ->each(function (EducationMaterial $obsolete): void {
                $obsolete->routineSessions()->detach();
                $obsolete->tags()->detach();
                $obsolete->favorites()->delete();
                $obsolete->delete();
            });

        $radar = RoutineProgram::query()->updateOrCreate(
            ['slug' => 'sharing-session-radar'],
            [
                'name' => 'Sharing Session RADAR',
                'description' => 'Webinar edukasi mingguan K3 Direktorat Bina Pengujian K3 via Zoom Meeting.',
                'schedule_day' => 'Rabu',
                'schedule_time' => '08:30 WIB',
                'recurrence' => RoutineRecurrence::Weekly,
                'default_location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'default_meeting_url' => 'https://us06web.zoom.us/j/86290429199',
                'is_active' => true,
                'sort_order' => 1,
            ],
        );

        $restok = RoutineProgram::query()->updateOrCreate(
            ['slug' => 'restok-rekomendasi-skema'],
            [
                'name' => 'ReSTok — Rekomendasi Skema on TikTok',
                'description' => 'Konsultasi live mingguan rekomendasi skema sertifikasi K3 via TikTok @binapengujiank3.',
                'schedule_day' => 'Kamis',
                'schedule_time' => '09:00 WIB',
                'recurrence' => RoutineRecurrence::Weekly,
                'default_location' => 'Live TikTok @binapengujiank3',
                'default_meeting_url' => 'https://www.tiktok.com/@binapengujiank3',
                'is_active' => true,
                'sort_order' => 2,
            ],
        );

        /** @var array<string, int> $articleIdsBySlug */
        $articleIdsBySlug = Article::query()
            ->whereIn('slug', [
                'sharing-session-radar-human-centered-safety-ergonomi-dan-rekayasa-k3',
                'sharing-session-radar-work-smart-work-safe-lingkungan-kerja-sehat',
                'sharing-session-radar-saat-otak-paling-rawan-salah-irama-sirkadian',
                'sharing-session-radar-perkembangan-kendaraan-energi-terbarukan-tiongkok',
                'sharing-session-radar-komunikasi-risiko-bencana-industri-evakuasi-inklusif',
                'sharing-session-radar-evaluasi-risiko-ergonomi-di-industri',
                'restok-rekomendasi-skema-sertifikasi-k3-live-tiktok-binapengujiank3',
            ])
            ->pluck('id', 'slug')
            ->all();

        $sessions = [
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2026-12-23-human-centered-safety-ergonomi-dan-rekayasa-k3',
                'category_slug' => 'ergonomi-psikologi-kerja',
                'article_slug' => 'sharing-session-radar-human-centered-safety-ergonomi-dan-rekayasa-k3',
                'title' => 'Human-Centered Safety: Ergonomi dan Rekayasa K3',
                'speaker_name' => 'Prof. Ir. Markus Hartono, S.T., M.Sc., Ph.D., DTPC, CHFP, IPU, ASEAN Eng., GRI CSP.',
                'speaker_title' => 'Dekan Fakultas Industri Kreatif & Guru Besar Teknik Industri, Universitas Surabaya (UBAYA)',
                'summary' => 'Pembahasan pendekatan Human-Centered Safety berdasarkan kerangka International Ergonomics Association (IEA), integrasi rekayasa faktor manusia (ergonomi fisik, kognitif, dan organisasi) dalam perancangan sistem kerja aman, serta pencegahan kecelakaan kerja berbasis desain. Sumber resmi: Folder MATERI RADAR Direktorat Bina Pengujian K3.',
                'session_date' => '2026-12-23',
                'start_time' => '08:30',
                'end_time' => '10:30',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2026-12-16-work-smart-work-safe-lingkungan-kerja-sehat',
                'category_slug' => 'higiene-industri-b3',
                'article_slug' => 'sharing-session-radar-work-smart-work-safe-lingkungan-kerja-sehat',
                'title' => 'Work Smart, Work Safe: Menciptakan Lingkungan Kerja Sehat untuk Karier Berkelanjutan',
                'speaker_name' => 'Edo Nur Yusuf, S.T., M.K.K.K.',
                'speaker_title' => 'Head of Environment & Food Division, PT Carsurin Tbk',
                'summary' => 'Pembahasan strategi menciptakan lingkungan kerja yang sehat, aman, dan mendukung keberlanjutan karier serta produktivitas tenaga kerja melalui pengendalian faktor lingkungan kerja. Sumber resmi: @binapengujiank3 (https://www.instagram.com/p/Dg87G6FJ_YB/).',
                'session_date' => '2026-12-16',
                'start_time' => '08:30',
                'end_time' => '10:30',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2026-12-09-saat-otak-paling-rawan-salah-irama-sirkadian',
                'category_slug' => 'ergonomi-psikologi-kerja',
                'article_slug' => 'sharing-session-radar-saat-otak-paling-rawan-salah-irama-sirkadian',
                'title' => 'Saat Otak Paling Rawan Salah: Membaca Irama Sirkadian untuk Mencegah Kecelakaan Kerja',
                'speaker_name' => 'Auditya Purwandini Sutarto, S.T., M.Si., Ph.D.',
                'speaker_title' => 'Dosen Teknik Industri FTTM UNAIR | Peneliti Bidang Fisiologi Kerja | Anggota PEI',
                'summary' => 'Kajian fisiologi kerja mengenai siklus irama sirkadian, penurunan kewaspadaan kognitif pada jam rawan kelelahan, serta penataan jam kerja/shift untuk mencegah human error dan kecelakaan kerja. Sumber resmi: @binapengujiank3 (https://www.instagram.com/p/Dgq1GMmRWRO/).',
                'session_date' => '2026-12-09',
                'start_time' => '08:30',
                'end_time' => '10:30',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2026-12-02-perkembangan-kendaraan-energi-terbarukan-tiongkok',
                'category_slug' => 'higiene-industri-b3',
                'article_slug' => 'sharing-session-radar-perkembangan-kendaraan-energi-terbarukan-tiongkok',
                'title' => 'Perkembangan Kendaraan Energi Terbarukan di Tiongkok',
                'speaker_name' => 'Kevin Kurniawan',
                'speaker_title' => 'Pengawas Ketenagakerjaan Ahli Pertama',
                'summary' => 'Tinjauan aspek keselamatan kerja, baterai daya tinggi, dan standar pengendalian risiko pada ekosistem kendaraan energi terbarukan. Sumber resmi: @binapengujiank3 (https://www.instagram.com/binapengujiank3/p/DgZCgokpFpf/).',
                'session_date' => '2026-12-02',
                'start_time' => '08:00',
                'end_time' => '10:00',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2026-11-25-komunikasi-risiko-bencana-industri-evakuasi-inklusif',
                'category_slug' => 'keselamatan-kerja',
                'article_slug' => 'sharing-session-radar-komunikasi-risiko-bencana-industri-evakuasi-inklusif',
                'title' => 'Komunikasi Risiko Bencana Industri dan Evakuasi Inklusif',
                'speaker_name' => 'Dr. Ir. Yayan Harry Yadi, S.T., M.T., CPS',
                'speaker_title' => 'Koordinator Prodi Magister Teknik Industri & Manajemen, Universitas Sultan Ageng Tirtayasa',
                'summary' => 'Pembahasan komunikasi risiko kedaruratan industri dan prosedur evakuasi inklusif di kawasan tempat kerja. Sumber resmi: @binapengujiank3 (https://www.instagram.com/binapengujiank3/p/DgHG0bzJCkl/).',
                'session_date' => '2026-11-25',
                'start_time' => '08:30',
                'end_time' => '10:30',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2026-11-18-evaluasi-risiko-ergonomi-di-industri',
                'category_slug' => 'ergonomi-psikologi-kerja',
                'article_slug' => 'sharing-session-radar-evaluasi-risiko-ergonomi-di-industri',
                'title' => 'Evaluasi Risiko Ergonomi di Industri — dari Identifikasi Bahaya hingga Intervensi Pengendalian',
                'speaker_name' => 'Dr. Lamto Widodo, S.T., M.T.',
                'speaker_title' => 'Kepala Lab. Ergonomi dan Perancangan Sistem Kerja, Universitas Tarumanagara',
                'summary' => 'Membahas metode identifikasi bahaya ergonomi hingga perancangan intervensi pengendalian risiko ergonomi di tempat kerja. Sumber resmi: @binapengujiank3 (https://www.instagram.com/binapengujiank3/p/Df04YlOJoUR/).',
                'session_date' => '2026-11-18',
                'start_time' => '08:30',
                'end_time' => '10:30',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
            [
                'program_id' => $restok->id,
                'slug' => 'restok-2026-09-08-rekomendasi-skema-sertifikasi-k3-kepmenaker-5-2026',
                'category_slug' => 'keselamatan-kerja',
                'article_slug' => 'restok-rekomendasi-skema-sertifikasi-k3-live-tiktok-binapengujiank3',
                'title' => 'Konsultasi Interaktif Rekomendasi Skema Sertifikasi K3 (Kepmenaker No. 5 Tahun 2026)',
                'speaker_name' => 'Tim Direktorat Bina Pengujian K3',
                'speaker_title' => 'Ditjen Binwasnaker & K3, Kementerian Ketenagakerjaan RI',
                'summary' => 'Peluncuran dan pelaksanaan rutin mingguan ReSTok (Rekomendasi Skema on TikTok) setiap Kamis pukul 09.00 WIB melalui siaran langsung TikTok @binapengujiank3 untuk konsultasi persyaratan, proses, dan tanya jawab skema sertifikasi K3 sesuai Kepmenaker Nomor 5 Tahun 2026. Sumber resmi: https://www.instagram.com/p/DdBOldOpm2u/.',
                'session_date' => '2026-09-08',
                'start_time' => '09:00',
                'end_time' => '10:00',
                'location' => 'Live TikTok @binapengujiank3',
                'meeting_url' => 'https://www.tiktok.com/@binapengujiank3',
            ],
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2026-05-20-penerapan-praktis-industrial-hygiene-pengawasan-k3',
                'category_slug' => 'higiene-industri-b3',
                'article_slug' => null,
                'title' => 'Penerapan Praktis Industrial Hygiene dalam Manajemen Pengawasan K3',
                'speaker_name' => 'Mila Tejamaya, S.Si., MOHS., Ph.D.',
                'speaker_title' => 'Pakar & Akademisi Higiene Industri',
                'summary' => 'Penerapan praktis prinsip higiene industri dalam identifikasi, evaluasi, dan pengendalian bahaya lingkungan kerja untuk memperkuat manajemen pengawasan K3. Sumber resmi: Facebook Binauji Direktorat Bina Pengujian K3.',
                'session_date' => '2026-05-20',
                'start_time' => '08:00',
                'end_time' => '10:00',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2026-02-18-adapting-safety-behavior-in-digital-era',
                'category_slug' => 'keselamatan-kerja',
                'article_slug' => null,
                'title' => 'Adapting Safety Behavior in Digital Era',
                'speaker_name' => 'Indra Kurniawan Pratomo',
                'speaker_title' => 'Praktisi Keselamatan dan Kesehatan Kerja',
                'summary' => 'Adaptasi perilaku keselamatan kerja dan penguatan budaya K3 menghadapi transformasi sistem kerja di era digital. Sumber resmi: @binapengujiank3 (https://www.instagram.com/p/DUsVim_E1PL/).',
                'session_date' => '2026-02-18',
                'start_time' => '08:00',
                'end_time' => '10:00',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2026-02-11-strategi-pengelolaan-risiko-kelelahan-kerja',
                'category_slug' => 'kesehatan-kerja',
                'article_slug' => null,
                'title' => 'Strategi Pengelolaan Risiko Kelelahan Kerja',
                'speaker_name' => 'Dr. Hendra, M.K.K.K.',
                'speaker_title' => 'Akademisi & Pakar Kesehatan Kerja',
                'summary' => 'Pembahasan faktor penyebab kelelahan kerja (workplace fatigue) serta strategi pengukuran dan pengendaliannya untuk mencegah kecelakaan kerja. Sumber resmi: Facebook Binauji Direktorat Bina Pengujian K3.',
                'session_date' => '2026-02-11',
                'start_time' => '08:00',
                'end_time' => '10:00',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2026-01-28-menjawab-tantangan-sertifikasi-k3-kepmenaker-5-2026',
                'category_slug' => 'keselamatan-kerja',
                'article_slug' => null,
                'title' => 'Menjawab Tantangan Sertifikasi K3 — Kupas Tuntas Keputusan Menaker No. 5 Tahun 2026',
                'speaker_name' => 'Eka Setiya Nova, S.Si., M.T.',
                'speaker_title' => 'Direktorat Bina Pengujian K3',
                'summary' => 'Sosialisasi dan pembahasan teknis ketentuan sertifikasi kompetensi K3 berdasarkan Keputusan Menteri Ketenagakerjaan Nomor 5 Tahun 2026. Sumber resmi: @ditjenbinwasnakerdank3 (https://www.instagram.com/p/DUA3LFiE4UI/).',
                'session_date' => '2026-01-28',
                'start_time' => '08:00',
                'end_time' => '10:00',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
            [
                'program_id' => $radar->id,
                'slug' => 'radar-2025-07-30-statistik-kecelakaan-kerja-di-korea-selatan',
                'category_slug' => 'keselamatan-kerja',
                'article_slug' => null,
                'title' => 'Statistik Kecelakaan Kerja di Korea Selatan',
                'speaker_name' => 'Resty Wulandari, S.K.M., M.K.K.K.',
                'speaker_title' => 'Penguji K3 / Praktisi K3',
                'summary' => 'Kajian komparatif pencatatan, tren statistik kecelakaan kerja di Korea Selatan, dan pembelajaran kebijakan pencegahan kecelakaan kerja. Sumber resmi: Facebook Binauji Direktorat Bina Pengujian K3.',
                'session_date' => '2025-07-30',
                'start_time' => '08:00',
                'end_time' => '10:00',
                'location' => 'Zoom Meeting (Meeting ID: 862 9042 9199)',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
            ],
        ];

        $dec23Session = null;

        foreach ($sessions as $item) {
            $articleSlug = $item['article_slug'];
            $session = RoutineSession::query()->updateOrCreate(
                ['slug' => $item['slug']],
                [
                    'routine_program_id' => $item['program_id'],
                    'category_id' => $categories[$item['category_slug']] ?? $defaultCategoryId,
                    'article_id' => $articleSlug !== null ? ($articleIdsBySlug[$articleSlug] ?? null) : null,
                    'created_by' => $admin?->id,
                    'edition_number' => null,
                    'title' => $item['title'],
                    'speaker_name' => $item['speaker_name'],
                    'speaker_title' => $item['speaker_title'],
                    'summary' => $item['summary'],
                    'session_date' => $item['session_date'],
                    'start_time' => $item['start_time'],
                    'end_time' => $item['end_time'],
                    'location' => $item['location'],
                    'meeting_url' => $item['meeting_url'],
                    'recording_type' => RecordingType::None,
                    'status' => ContentStatus::Published,
                    'published_at' => now(),
                ],
            );

            if ($item['slug'] === 'radar-2026-12-23-human-centered-safety-ergonomi-dan-rekayasa-k3') {
                $dec23Session = $session;
            }
        }

        // Attach the verified official 23 Dec 2026 presentation PDF from MATERI RADAR folder
        $officialPdfPath = 'documents/radar-2026-12-23-human-centered-safety-ergonomi-markus-hartono.pdf';
        $hasOfficialPdf = Storage::disk('local')->exists($officialPdfPath);
        $officialPdfSize = $hasOfficialPdf ? Storage::disk('local')->size($officialPdfPath) : null;

        $ergoSafetyMaterial = EducationMaterial::query()->updateOrCreate(
            ['slug' => 'materi-radar-2026-12-23-human-centered-safety-ergonomi-dan-rekayasa-k3'],
            [
                'category_id' => $categories['ergonomi-psikologi-kerja'] ?? $defaultCategoryId,
                'created_by' => $admin?->id,
                'title' => 'Materi RADAR (23 Des 2026): Human-Centered Safety — Ergonomi dan Rekayasa K3',
                'document_number' => 'RADAR/2026-12-23',
                'year' => 2026,
                'legal_status' => DocumentLegalStatus::Berlaku,
                'abstract' => 'Bahan paparan resmi Sharing Session RADAR tanggal 23 Desember 2026 oleh Prof. Ir. Markus Hartono, S.T., M.Sc., Ph.D. (Universitas Surabaya / UBAYA) mengenai Human-Centered Safety, Ergonomi (IEA, 2019), dan Rekayasa K3.',
                'file_path' => $hasOfficialPdf ? $officialPdfPath : null,
                'file_size' => $officialPdfSize,
                'external_url' => 'https://drive.google.com/file/d/1LNDZVUem_Q2mZWKmDnqIn3a-NF2JjAb4/view',
                'is_internal_only' => false,
                'status' => ContentStatus::Published,
                'published_at' => now(),
            ],
        );

        if ($ergoSafetyMaterial->hasStoredFile()) {
            $dec23Session->educationMaterials()->syncWithoutDetaching([
                $ergoSafetyMaterial->id => ['created_at' => now()],
            ]);
        } else {
            $dec23Session->educationMaterials()->detach($ergoSafetyMaterial->id);
        }
    }
}
