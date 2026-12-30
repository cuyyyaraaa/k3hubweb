<?php

namespace App\Support;

use App\Models\BaseK3Document;
use App\Models\EducationMaterial;
use App\Models\Regulation;
use App\Models\SkkniStandard;
use App\Models\SniStandard;

class K3DocumentCatalog
{
    /**
     * @return array<string, array{
     *     key: string,
     *     model: class-string<BaseK3Document>,
     *     table: string,
     *     title: string,
     *     short_label: string,
     *     eyebrow: string,
     *     subtitle: string,
     *     back_label: string,
     *     admin_title: string,
     *     admin_subtitle: string,
     *     add_label: string,
     *     number_label: string,
     *     number_placeholder: string,
     *     public_index_route: string,
     *     public_show_route: string,
     *     public_stream_route: string,
     *     admin_route_prefix: string
     * }>
     */
    public static function definitions(): array
    {
        return [
            'regulasi' => [
                'key' => 'regulasi',
                'model' => Regulation::class,
                'table' => 'regulations',
                'title' => 'Regulasi K3',
                'short_label' => 'Regulasi',
                'eyebrow' => 'Peraturan & Pedoman K3',
                'subtitle' => 'Himpunan peraturan perundang-undangan K3 (UU, PP, Perpres, Permenaker, Kepmenaker, dan Juklak resmi Kemnaker) lengkap dengan riwayat pencabutan dan dokumen pengganti.',
                'back_label' => 'Kembali ke Regulasi K3',
                'admin_title' => 'Kelola Regulasi K3',
                'admin_subtitle' => 'Unggah berkas PDF regulasi, pedoman teknis, dan petunjuk pelaksanaan K3.',
                'add_label' => 'Tambah Regulasi',
                'number_label' => 'Nomor Peraturan / Dokumen',
                'number_placeholder' => 'Contoh: Permenaker No. 5 Tahun 2018',
                'public_index_route' => 'regulasi.index',
                'public_show_route' => 'regulasi.show',
                'public_stream_route' => 'regulasi.berkas',
                'admin_route_prefix' => 'admin.regulations',
            ],
            'sni' => [
                'key' => 'sni',
                'model' => SniStandard::class,
                'table' => 'sni_standards',
                'title' => 'Daftar SNI Bidang K3',
                'short_label' => 'SNI',
                'eyebrow' => 'Standar Nasional Indonesia',
                'subtitle' => 'Direktori rujukan Standar Nasional Indonesia (SNI) bidang keselamatan kerja, kesehatan kerja, higiene industri, dan ergonomi dengan tautan resmi ke Portal SNI BSN.',
                'back_label' => 'Kembali ke Daftar SNI K3',
                'admin_title' => 'Kelola Daftar SNI Bidang K3',
                'admin_subtitle' => 'Kelola rujukan standar SNI bidang K3 beserta tautan akses Portal SNI BSN atau lampiran ringkasan.',
                'add_label' => 'Tambah SNI K3',
                'number_label' => 'Nomor SNI',
                'number_placeholder' => 'Contoh: SNI 0225:2020',
                'public_index_route' => 'sni.index',
                'public_show_route' => 'sni.show',
                'public_stream_route' => 'sni.berkas',
                'admin_route_prefix' => 'admin.sni-standards',
            ],
            'skkni' => [
                'key' => 'skkni',
                'model' => SkkniStandard::class,
                'table' => 'skkni_standards',
                'title' => 'Daftar SKKNI Bidang K3',
                'short_label' => 'SKKNI',
                'eyebrow' => 'Standar Kompetensi Kerja Nasional',
                'subtitle' => 'Kumpulan Standar Kompetensi Kerja Nasional Indonesia (SKKNI) bidang K3 untuk sertifikasi kompetensi personel, ahli K3, auditor, dan penguji K3.',
                'back_label' => 'Kembali ke Daftar SKKNI K3',
                'admin_title' => 'Kelola Daftar SKKNI Bidang K3',
                'admin_subtitle' => 'Kelola dokumen penetapan SKKNI bidang K3 beserta status keberlakuannya.',
                'add_label' => 'Tambah SKKNI K3',
                'number_label' => 'Nomor Kepmenaker SKKNI',
                'number_placeholder' => 'Contoh: Kepmenaker No. 318 Tahun 2024',
                'public_index_route' => 'skkni.index',
                'public_show_route' => 'skkni.show',
                'public_stream_route' => 'skkni.berkas',
                'admin_route_prefix' => 'admin.skkni-standards',
            ],
            'edukasi' => [
                'key' => 'edukasi',
                'model' => EducationMaterial::class,
                'table' => 'education_materials',
                'title' => 'Materi Edukasi K3',
                'short_label' => 'Edukasi',
                'eyebrow' => 'Pembinaan & Edukasi K3',
                'subtitle' => 'Bahan paparan, modul pembelajaran, dan materi presentasi dari kegiatan rutin RADAR, ReSTok, dan pembinaan K3.',
                'back_label' => 'Kembali ke Edukasi K3',
                'admin_title' => 'Kelola Materi Edukasi K3',
                'admin_subtitle' => 'Kelola materi paparan edukasi K3 dan lampiran presentasi acara rutin.',
                'add_label' => 'Tambah Materi Edukasi',
                'number_label' => 'Kode / Nomor Materi',
                'number_placeholder' => 'Contoh: RADAR-82/2026',
                'public_index_route' => 'edukasi.index',
                'public_show_route' => 'edukasi.material.show',
                'public_stream_route' => 'edukasi.material.berkas',
                'admin_route_prefix' => 'admin.routine-events',
            ],
        ];
    }

    /**
     * @return array{
     *     key: string,
     *     model: class-string<BaseK3Document>,
     *     table: string,
     *     title: string,
     *     short_label: string,
     *     eyebrow: string,
     *     subtitle: string,
     *     back_label: string,
     *     admin_title: string,
     *     admin_subtitle: string,
     *     add_label: string,
     *     number_label: string,
     *     number_placeholder: string,
     *     public_index_route: string,
     *     public_show_route: string,
     *     public_stream_route: string,
     *     admin_route_prefix: string
     * }
     */
    public static function meta(string $key): array
    {
        $defs = self::definitions();

        return $defs[$key] ?? abort(404);
    }

    /**
     * @return class-string<BaseK3Document>|null
     */
    public static function resolveModelClass(string $key): ?string
    {
        return self::definitions()[$key]['model'] ?? null;
    }

    /**
     * @return list<class-string<BaseK3Document>>
     */
    public static function allModelClasses(): array
    {
        return [
            Regulation::class,
            SniStandard::class,
            SkkniStandard::class,
            EducationMaterial::class,
        ];
    }

    /**
     * @return list<class-string<BaseK3Document>>
     */
    public static function repositoryModelClasses(): array
    {
        return [
            Regulation::class,
            SniStandard::class,
            SkkniStandard::class,
        ];
    }

    public static function findBySlugAcrossAll(string $slug): ?BaseK3Document
    {
        foreach (self::allModelClasses() as $modelClass) {
            /** @var BaseK3Document|null $found */
            $found = $modelClass::query()->where('slug', $slug)->first();
            if ($found instanceof BaseK3Document) {
                return $found;
            }
        }

        return null;
    }
}
