# Blueprint Sistem — K3 Hub (Web Direktorat)

> Dokumen blueprint ini disusun ulang berdasarkan implementasi aktual yang telah dibangun pada repositori `web-direktorat-local` (Portal **K3 Hub** — Direktorat Pengujian Promosi dan Pengendalian Keselamatan dan Kesehatan Kerja, Kementerian Ketenagakerjaan Republik Indonesia).

---

## 1. Ringkasan Eksekutif & Identitas Produk

**K3 Hub** adalah portal informasi publik, repositori dokumen regulasi/standar teknis K3, ruang publikasi redaksi (berita, _lesson learned_, dan agenda), serta sistem manajemen internal berbasis web untuk **Direktorat Pengujian Promosi dan Pengendalian Keselamatan dan Kesehatan Kerja (K3)** di bawah **Kementerian Ketenagakerjaan Republik Indonesia**.

### 1.1 Mandat & Konfigurasi Kelembagaan (`config/k3hub.php`)

- **Nama Platform**: `K3 Hub`
- **Instansi Pengelola**: `Direktorat Pengujian Promosi dan Pengendalian Keselamatan dan Kesehatan Kerja` — `Kementerian Ketenagakerjaan Republik Indonesia` (mengacu Permenaker Nomor 14 Tahun 2026 Pasal 185–188).
- **Alamat & Kontak Resmi**:
    - Alamat: Jl. Jenderal Gatot Subroto Kav. 51, Kuningan Timur, Setiabudi, Jakarta Selatan 12950
    - Telepon: `(021) 5255733` (`K3HUB_CONTACT_PHONE`)
    - Email: `persuratan@kemnaker.go.id` (`K3HUB_CONTACT_EMAIL`)
- **Ekosistem Eksternal Terhubung**:
    - **TemanK3 Kemnaker** (`https://temank3.kemnaker.go.id`) — Layanan perizinan PJK3, Riksa Uji, dan lisensi ahli/penguji K3.
    - **Portal SNI Resmi (BSN)** (`https://akses-sni.bsn.go.id/`) — Akses teks resmi Standar Nasional Indonesia bidang K3 tanpa mendistribusikan ulang berkas PDF berhak cipta BSN.
    - **Portal Resmi Kemnaker RI** (`https://kemnaker.go.id`) & kanal media sosial resmi (`Instagram @binapengujiank3`, `YouTube @KemnakerRI`, `Facebook KemnakerRI`).
- **Opsi Unit Kerja Terdaftar (10 unit)**:
    - Subbagian Tata Usaha, Bidang Keselamatan Kerja, Bidang Kesehatan Kerja, Bidang Higiene Industri dan Bahan Berbahaya, Bidang Ergonomi dan Psikologi Kerja, serta 5 UPTP Balai K3 (Balai Besar K3 Jakarta, Balai K3 Medan, Balai K3 Bandung, Balai K3 Samarinda, Balai K3 Makassar).

---

## 2. Arsitektur & Stack Teknologi

Aplikasi dibangun dengan arsitektur **Modern Monolith** menggunakan **Laravel** di sisi server dan **React + TypeScript** yang dijembatani oleh **Inertia.js v3** (SPA tanpa API REST terpisah), dengan _typed route helpers_ otomatis dari **Laravel Wayfinder**.

| Lapisan                    | Teknologi & Versi (`composer.json` / `package.json`)                                                     | Peran dalam Sistem                                                                 |
| :------------------------- | :------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------- |
| **Backend Framework**      | Laravel `^13.17` (PHP `^8.3`, runtime terverifikasi `8.5.12`)                                            | Routing, Eloquent ORM, validasi, storage privat, kebijakan akses                   |
| **Bridge / Adapter**       | `inertiajs/inertia-laravel` `^3.0`, `@inertiajs/react` `^3.0.0`, `@inertiajs/vite` `^3.0.0`              | Server-driven SPA rendering, shared props, flash toast, progress bar               |
| **Typed Routing**          | `laravel/wayfinder` `^0.1.14`, `@laravel/vite-plugin-wayfinder` `^0.1.3`                                 | Generasi otomatis helper route & action TypeScript (`@/routes/*`, `@/actions/*`)   |
| **Autentikasi & Keamanan** | `laravel/fortify` `^1.37.2`, `laravel/chisel` `^0.1.0`, `@laravel/passkeys` `^0.2.0`                     | Login, registrasi, reset sandi, 2FA (TOTP), dan WebAuthn/Passkeys                  |
| **Frontend UI**            | React `^19.2.0`, TypeScript `^5.7.2`, Tailwind CSS v4 (`@tailwindcss/vite` `^4.1.11`)                    | Antarmuka responsif, React Compiler (`babel-plugin-react-compiler`), utilitas tema |
| **Komponen & Ikon**        | Radix UI primitives, `lucide-react`, `sonner`, `input-otp`, `tw-animate-css`                             | Komponen aksesibel (Dialog, Select, Sidebar, Tooltip, Toast, OTP)                  |
| **Bundler & Tooling**      | Vite Plus (`vite-plus` `1.4.0`), Laravel Pint `^1.27`, Larastan `^3.9` (Level 7), PHPUnit `^12.5.23`     | Build aset (`vp build`), format PHP, analisis statis PHP & TS, pengujian           |
| **Database & Storage**     | MySQL (`.env` lokal `DB_CONNECTION=mysql`, dump `database/K3hub.sql`), SQLite `:memory:` (`phpunit.xml`) | Penyimpanan relasional + penyimpanan berkas privat (`local`) & publik (`public`)   |

---

## 3. Arsitektur Data, Skema Database & Enum

### 3.1 Diagram Entitas Relasi (ERD)

```mermaid
erDiagram
    ROLES ||--o{ USERS : "memiliki"
    USERS ||--o{ USERS : "approved_by"
    USERS ||--o{ DOCUMENTS : "created_by"
    USERS ||--o{ ARTICLES : "created_by"
    USERS ||--o{ USER_FAVORITES : "menandai"
    USERS ||--o{ AUDIT_LOGS : "pelaku"
    USERS ||--o{ PASSKEYS : "autentikasi"

    CATEGORIES ||--o{ CATEGORIES : "parent_id"
    CATEGORIES ||--o{ DOCUMENTS : "mengelompokkan"
    CATEGORIES ||--o{ ARTICLES : "mengkategorikan"

    DOCUMENTS ||--o{ DOCUMENTS : "replaced_by_id"
    DOCUMENTS ||--o{ USER_FAVORITES : "difavoritkan"

    TAGS ||--o{ CONTENT_TAGS : "menandai"
    DOCUMENTS ||--o{ CONTENT_TAGS : "taggable (Document)"
    ARTICLES ||--o{ CONTENT_TAGS : "taggable (Article)"

    ORGANIZATION_MEMBERS ||--o{ ORGANIZATION_MEMBERS : "parent_id"
```

### 3.2 Tabel & Skema Migrasi

1. **`roles`**: `id`, `name` (unik: `admin`, `member`), `label`, timestamps.
2. **`users`** (migrasi dasar + `2026_11_27_000002` + `2025_08_14_170933`):
    - Identitas: `name`, `email` (unik), `identity_number` (NIP/NIK, unik, nullable), `unit_kerja`, `password`, `remember_token`.
    - Otorisasi & Persetujuan: `role_id` (FK `roles`), `status` (default `pending`), `status_reason`, `approved_by` (FK `users`), `approved_at`.
    - Keamanan: `two_factor_secret`, `two_factor_recovery_codes`, `two_factor_confirmed_at`, plus tabel **`passkeys`** (WebAuthn credentials), **`sessions`**, **`password_reset_tokens`**, **`cache`**, dan **`jobs`**.
3. **`categories`**: `id`, `parent_id` (self-FK `nullOnDelete`), `name`, `slug` (unik), `description`, `sort_order`, timestamps.
4. **`documents`**:
    - Relasi: `category_id` (FK `categories` `restrictOnDelete`), `created_by` (FK `users` `nullOnDelete`), `replaced_by_id` (self-FK `documents` `nullOnDelete`).
    - Metadata K3: `title`, `document_number` (indeks), `type` (indeks), `year` (indeks), `legal_status` (default `berlaku`, indeks), `legal_note`, `abstract`.
    - Berkas & Akses: `file_path` (disimpan di disk `local` privat), `file_size`, `external_url`, `is_internal_only` (boolean, default `false`, indeks).
    - Publikasi & Metrik: `slug` (unik), `meta_title`, `meta_description`, `status` (default `draft`, indeks), `published_at`, `view_count`, `download_count`, timestamps.
5. **`articles`**:
    - Relasi: `category_id` (FK `categories` `nullOnDelete`), `created_by` (FK `users` `nullOnDelete`).
    - Konten: `title`, `type` (indeks), `content` (`longText`), `excerpt`, `cover_image` (disk `public`), `event_date` (indeks, untuk tipe Agenda), `location`.
    - Publikasi & Metrik: `slug` (unik), `meta_title`, `meta_description`, `status` (default `draft`, indeks), `published_at`, `view_count`, timestamps.
6. **`tags` & `content_tags`**:
    - `tags`: `id`, `name`, `slug` (unik).
    - `content_tags`: pivot polimorfik (`tag_id`, `taggable_type`, `taggable_id`) dengan indeks unik gabungan untuk `Document` dan `Article`.
7. **`user_favorites`**: Pivot `user_id` + `document_id` (unik gabungan) + `created_at`.
8. **`audit_logs`**: `user_id` (`nullOnDelete`), `action` (indeks), `auditable_type`, `auditable_id`, `details` (JSON), `ip_address`, `created_at` (indeks). Tanpa `updated_at`.
9. **`organization_members`**:
    - `id`, `parent_id` (self-FK `nullOnDelete`), `name` (180), `position_title` (255), `unit` (indeks), `level` (indeks), `sub_team`, `photo_path` (disk `public`), `sort_order`, `is_active` (boolean, default `true`, indeks), timestamps.

### 3.3 Domain Enum (`app/Enums/`)

| Enum                  | Nilai & Label Bahasa Indonesia                                                                                                           | Keterangan Tambahan                                                                |
| :-------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------- |
| `UserStatus`          | `pending` (_Menunggu Persetujuan_), `active` (_Aktif_), `rejected` (_Ditolak_), `suspended` (_Dinonaktifkan_)                            | Mengatur gatekeeper akses member & admin                                           |
| `DocumentType`        | `regulasi` (_Regulasi K3_), `skkni` (_SKKNI K3_), `sni` (_SNI K3_), `panduan` (_Panduan / Pedoman_), `riset` (_Kajian & Riset Internal_) | Memiliki `shortLabel()` untuk kartu & tabel                                        |
| `DocumentLegalStatus` | `berlaku` (_Berlaku_), `dicabut` (_Dicabut_), `diubah` (_Diubah Sebagian_)                                                               | Dipadukan dengan `legal_note` & `replaced_by_id`                                   |
| `ContentStatus`       | `draft` (_Draf_), `published` (_Dipublikasikan_)                                                                                         | Mengontrol visibilitas publik                                                      |
| `ArticleType`         | `news` (_Berita Direktorat_), `lesson_learned` (_Lesson Learned K3_), `agenda` (_Agenda & Kegiatan_)                                     | Berita tampil di _Newsflash_ & Ruang Redaksi                                       |
| `OrganizationUnit`    | `pimpinan`, `tata_usaha`, `keselamatan_kerja`, `kesehatan_kerja`, `higiene_industri`, `ergonomi_psikologi`                               | Menyediakan `slug()`, `shortLabel()`, `categorySlug()`, `order()`, `detailUnits()` |
| `OrganizationLevel`   | `direktur` (rank 1), `ketua_tim` (rank 2), `wakil_ketua` (rank 3), `anggota` (rank 4)                                                    | Menentukan peringkat pengurutan bagan organisasi                                   |

---

## 4. Autentikasi, Otorisasi, Gatekeeper & Keamanan

### 4.1 Alur Persetujuan Pengguna & Gatekeeper Dokumen Internal

```mermaid
flowchart LR
    A[Pengunjung Publik] -->|Akses Beranda / Dokumen Publik| B[Bebas Akses & Pratinjau PDF Inline]
    A -->|Klik Dokumen Internal| C{Cek Auth & Status}
    C -->|Belum Login| D[Redirect /login]
    D -->|Daftar Pegawai Baru| E[CreateNewUser: role=member, status=pending]
    E -->|K3HubAuthResponse| F[Redirect /status-akun]
    C -->|Status Pending / Rejected / Suspended| F
    F -->|Admin Menyetujui di /admin/pengguna| G[Status Active]
    C -->|User Active| H[Buka Detail & Stream PDF + Catat AuditLog]
    G --> H
```

- **Registrasi Pegawai (`App\Actions\Fortify\CreateNewUser`)**:
    - Memvalidasi `name`, `email` (unik), `identity_number` (NIP/NIK wajib & unik), `unit_kerja` (harus salah satu dari `config('k3hub.unit_kerja_options')`), dan `password`.
    - Otomatis menetapkan role `member` (`Pegawai / Penguji K3`), status `UserStatus::Pending`, mencatat `AuditLog` (`user.registered`), dan mengalihkan ke `/status-akun` melalui `K3HubAuthResponse`.
- **Middleware Proteksi (`bootstrap/app.php`)**:
    - `approved` (`EnsureUserIsApproved`): Pengguna terautentikasi yang belum `active` dialihkan ke `account.status` (`/status-akun`).
    - `admin` (`EnsureUserIsAdmin`): Hanya mengizinkan user `isApproved() && isAdmin()`, selain itu mengembalikan `403`.
    - `redirectUsersTo`: Pengguna yang sudah login diarahkan ke `/status-akun` jika belum disetujui, atau `/dashboard` jika sudah aktif.
- **Konfigurasi Fortify (`config/fortify.php` & `FortifyServiceProvider`)**:
    - Fitur aktif: `registration`, `resetPasswords`, `twoFactorAuthentication` (`confirm` & `confirmPassword`), dan `passkeys` (`confirmPassword`).
    - _Email verification_ bawaan Fortify dinonaktifkan; verifikasi akun digantikan oleh persetujuan manual Administrator terhadap kecocokan NIP/NIK dan unit kerja.
    - Rate limiter: `login` (5/menit per email+IP), `two-factor` (5/menit per session `login.id`), `passkeys` (10/menit per credential/session+IP).
    - Kebijakan sandi produksi (`AppServiceProvider`): minimal 12 karakter, huruf besar-kecil, angka, simbol, dan `uncompromised()`.

### 4.2 Gatekeeper & Streaming Dokumen Privat (`DocumentPolicy` & `Public\DocumentController`)

- Semua berkas PDF unggahan disimpan pada disk privat `local` (`storage/app/private/documents/`) sehingga tidak dapat diakses langsung lewat URL statis publik.
- Rute `GET /dokumen/{document:slug}/berkas` (`streamFile`) memeriksa:
    1. Status publikasi: dokumen `draft` mengembalikan `404` kecuali bagi Admin yang `active`.
    2. Keberadaan berkas (`file_path !== null` dan eksis di disk `local`).
    3. Flag `is_internal_only`: jika `true`, tamu diarahkan ke `/login` dengan flash toast peringatan, pengguna non-aktif diarahkan ke `/status-akun`, dan pengguna aktif dicatat ke `audit_logs` dengan aksi `document.internal_accessed`.
    4. Pengiriman respons menggunakan `Content-Type: application/pdf` dan `Content-Disposition: inline; filename="..."` serta menaikkan `download_count`.
- Dokumen bertipe **SNI** (`DocumentType::Sni`) atau yang hanya memiliki `external_url` diarahkan ke portal eksternal (`https://akses-sni.bsn.go.id/`) dengan catatan hak cipta BSN tanpa mendistribusikan salinan PDF.

---

## 5. Peta Rute & Modul Fungsional

### 5.1 Portal Publik (`routes/web.php` — `PublicLayout`)

| Rute                                                           | Controller & Halaman Inertia                                                   | Fitur Utama yang Terimplementasi                                                                                                                                                                                                                                                                                                     |
| :------------------------------------------------------------- | :----------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /` (`home`)                                               | `Public\HomeController@index` → `home.tsx`                                     | Hero Gedung Kemnaker RI + _expandable search dock_; 4 kartu Bidang overlapping; _Sorotan Dokumen K3_ (tab `Terbaru` & `Paling Banyak Diakses`, masing-masing 6 dokumen); _Direktori Koleksi Direktorat_ (6 kartu hitungan tipe); _Berita & Lesson Learned K3_ (3 terbaru); _Agenda Direktorat_ (4 terdekat).                         |
| `GET /dokumen` (`dokumen.index`)                               | `Public\DocumentController@index` → `dokumen/index.tsx`                        | Katalog dokumen (12/halaman) dengan filter multi-parameter: pencarian `q` (judul, nomor, abstrak), Bidang/Sub-Bidang (`category`), Jenis (`type`), Tahun (`year`), Status Hukum (`legal_status`), Tingkat Akses (`access` hanya tampil bagi pegawai aktif), `#Tag`, serta pengurutan (`terbaru`, `populer`, `terlama`).              |
| `GET /dokumen/{document:slug}` (`dokumen.show`)                | `Public\DocumentController@show` → `dokumen/show.tsx`                          | Breadcrumb Bidang, banner peringatan jika status `dicabut`/`diubah` beserta tautan `replaced_by` dan riwayat `replacements`, grid metadata, abstrak, tag, tombol Favorit (`POST /member/favorit/{slug}`), panel aksi pratinjau PDF / tautan BSN / gatekeeper prompt, dan 4 dokumen terkait.                                          |
| `GET /dokumen/{document:slug}/berkas` (`dokumen.berkas`)       | `Public\DocumentController@streamFile`                                         | Streaming PDF inline dari disk privat `local` dengan pengecekan gatekeeper & audit log internal.                                                                                                                                                                                                                                     |
| `GET /artikel` (`artikel.index`)                               | `Public\ArticleController@index` → `artikel/index.tsx`                         | _Ruang Redaksi K3 Hub_ dengan metrik jumlah publikasi per tipe, tab filter tipe (`Berita`, `Lesson Learned`, `Agenda`), filter kategori & pencarian, tampilan _front-page_ (_Sorotan Utama_, _Publikasi Terbaru_, sidebar _Terpopuler_ & _Agenda Mendatang_, _Lesson Learned_, _Arsip_), serta mode terfilter/paginasi (12/halaman). |
| `GET /artikel/{article:slug}` (`artikel.show`)                 | `Public\ArticleController@show` → `artikel/show.tsx`                           | Tampilan baca artikel dengan estimasi menit baca, byline penulis, cover image, kotak tanggal & lokasi untuk Agenda, tag, serta sticky sidebar _Publikasi Terkait_ & _Terpopuler_.                                                                                                                                                    |
| `GET /tentang` (`tentang`)                                     | `Public\AboutController@show` → `tentang.tsx`                                  | Profil Direktorat sesuai Permenaker No. 14/2026 Pasal 185–188, 4 pilar mandat, 3 jejaring mitra nasional (UPTP Balai K3 Pusat, UPTD K3 Provinsi, PJK3 Riksa Uji), kartu Direktur & filter unit kerja (Semua / Tata Usaha / Bidang Teknis) beserta sub-bidang yang dapat diekspansi, serta embed Google Maps Kantor Kemnaker RI.      |
| `GET /struktur-organisasi` (`struktur-organisasi`)             | `Public\OrganizationStructureController@index` → `struktur-organisasi.tsx`     | Bagan hierarki eksekutif personel aktif: kartu Direktur di puncak, cabang samping Koordinator Tata Usaha, dan bus bar horizontal 4 Bidang Teknis beserta jumlah personel & sub-tim.                                                                                                                                                  |
| `GET /struktur-organisasi/{unit}` (`struktur-organisasi.show`) | `Public\OrganizationStructureController@show` → `struktur-organisasi/show.tsx` | Bagan detail unit (`tata-usaha`, `keselamatan-kerja`, `kesehatan-kerja`, `higiene-industri`, `ergonomi-psikologi`; selain itu `404`), switcher antar-unit, live search personel dengan efek highlight/dimming, pengelompokan `sub_team`, kartu Ketua Tim, Wakil Ketua, dan Anggota Tim.                                              |
| `GET /sitemap.xml` (`sitemap`)                                 | `Public\SitemapController@index`                                               | Menghasilkan XML sitemap otomatis mencakup halaman statis, dokumen publik terbit (`is_internal_only = false`), dan artikel terbit.                                                                                                                                                                                                   |

### 5.2 Area Autentikasi, Member & Pengaturan (`routes/web.php` & `routes/settings.php`)

| Rute                                                                                                                    | Controller & Halaman Inertia                                                    | Fitur Utama yang Terimplementasi                                                                                                                                                                                                                                                                                                 |
| :---------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/login`, `/register`, `/forgot-password`, `/reset-password/{token}`, `/two-factor-challenge`, `/user/confirm-password` | Laravel Fortify + `Passkeys` → `auth/*` (`AuthLayout`)                          | Login email+sandi atau Passkey perangkat, registrasi pegawai dengan pemilihan NIP/NIK dan Unit Kerja, pemulihan sandi, tantangan OTP/kode pemulihan 2FA, dan konfirmasi sandi.                                                                                                                                                   |
| `GET /status-akun` (`account.status`)                                                                                   | `Member\AccountStatusController@show` → `auth/status-akun.tsx` (`PublicLayout`) | Gatekeeper status untuk user login yang berstatus `pending`, `rejected`, atau `suspended`; menampilkan alasan dari Admin (`status_reason`), ringkasan identitas, kontak Direktorat, dan tombol keluar.                                                                                                                           |
| `GET /dashboard` (`dashboard`)                                                                                          | `Member\DashboardController@index` → `dashboard.tsx` (`AppLayout`)              | Kartu sambutan pegawai, metrik ringkas (Favorit Saya, Kajian Internal Tersedia, Dokumen Publik Terbuka), daftar 12 Dokumen Favorit terbaru, 4 sorotan Kajian Internal, serta panel **Ringkasan Pengelolaan Administrator** (khusus Admin: antrean pending user, ringkasan konten, struktur aktif, dan 6 log aktivitas terakhir). |
| `POST /member/favorit/{document:slug}` (`member.favorites.toggle`)                                                      | `Member\FavoriteController@toggle`                                              | Toggle simpan/hapus dokumen ke daftar favorit pegawai (`user_favorites`) disertai flash toast.                                                                                                                                                                                                                                   |
| `GET/PATCH/DELETE /settings/profile`                                                                                    | `Settings\ProfileController` → `settings/profile.tsx`                           | Pembaruan `name`, `identity_number`, `unit_kerja`, `email`, serta penghapusan akun dengan konfirmasi sandi.                                                                                                                                                                                                                      |
| `GET/PUT /settings/security`                                                                                            | `Settings\SecurityController` → `settings/security.tsx`                         | Ubah kata sandi, aktivasi/kelola 2FA TOTP (QR Code & recovery codes), serta daftar/hapus Passkey WebAuthn perangkat (dilindungi `RequirePassword`).                                                                                                                                                                              |
| `GET /settings/appearance`                                                                                              | `Inertia::render('settings/appearance')`                                        | Pengaturan mode tema (`light`, `dark`, `system`) melalui cookie `appearance` (`HandleAppearance`).                                                                                                                                                                                                                               |

### 5.3 Panel Administrator (`/admin/*` — Middleware `auth`, `approved`, `admin`)

| Modul & Prefix Rute                                    | Controller & Halaman Inertia                                          | Kemampuan Manajemen                                                                                                                                                                                                                                                                                                                                                          |
| :----------------------------------------------------- | :-------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Persetujuan Pengguna** (`/admin/pengguna`)           | `Admin\UserController` → `admin/users/index.tsx`                      | Pencarian nama/email/NIP, filter status & unit kerja, tab ringkasan jumlah, Setujui (`approve`), Tolak & Nonaktifkan wajib dengan alasan (`reject`, `suspend`), Aktifkan kembali (`reactivate`), Reset Kata Sandi sementara (`temporary_password_notice`), dan Ubah Peran Admin↔Member (`toggleRole` dengan proteksi diri sendiri & wajib menyisakan minimal 1 Admin aktif). |
| **Kelola Dokumen K3** (`/admin/dokumen`)               | `Admin\DocumentController` → `admin/documents/{index,form}.tsx`       | Pencarian & filter tipe/status/akses; form CRUD dokumen dengan upload PDF privat maks. **60 MB** (`config('k3hub.uploads.pdf_max_kb') = 61440`), hapus/ganti file, tautan eksternal BSN, flag `is_internal_only`, status legal (`berlaku`/`dicabut`/`diubah`), relasi `replaced_by_id`, tag, status `draft`/`published`, dan metadata SEO.                                   |
| **Kelola Artikel & Agenda** (`/admin/artikel`)         | `Admin\ArticleController` → `admin/articles/{index,form}.tsx`         | Pencarian & filter tipe/status; CRUD Berita, Lesson Learned, dan Agenda (`event_date`, `location`), upload & pratinjau cover image maks. **5 MB** (`storage/app/public/covers`), hapus sampul, ringkasan, tag, status `draft`/`published`, dan metadata SEO.                                                                                                                 |
| **Struktur Organisasi** (`/admin/struktur-organisasi`) | `Admin\OrganizationMemberController` → `admin/organization/index.tsx` | Dua mode tampilan (_Grouped_ per unit & sub-tim dan _Table_), filter unit/level/status/cari, tambah bawahan cepat (`nextChildLevelMap`), unggah/hapus foto (`storage/app/public/organization-photos`, maks. 2 MB), pencegahan siklus atasan-bawahan (`descendantIds()`), dan proteksi hapus bila masih memiliki bawahan langsung.                                            |
| **Kategori / Bidang** (`/admin/kategori`)              | `Admin\CategoryController` → `admin/categories/index.tsx`             | Tampilan pohon 2 tingkat (Bidang & Sub-Bidang), tambah sub-kategori cepat, urutkan (`sort_order`), serta proteksi hapus jika masih dipakai sub-kategori, dokumen, atau artikel.                                                                                                                                                                                              |
| **Topik / Tag** (`/admin/tag`)                         | `Admin\TagController` → `admin/tags/index.tsx`                        | CRUD tag lintas dokumen & artikel lengkap dengan jumlah konten terkait.                                                                                                                                                                                                                                                                                                      |
| **Log Aktivitas (Audit Trail)** (`/admin/audit-log`)   | `Admin\AuditLogController` → `admin/audit-logs/index.tsx`             | Riwayat kronologis terpaginasi (25/halaman) dengan filter pelaku/aksi, detail JSON, tipe & ID objek, serta alamat IP untuk seluruh aktivitas krusial (`user.*`, `document.*`, `article.*`, `category.*`, `tag.*`, `organization_member.*`).                                                                                                                                  |

---

## 6. Sistem Desain & Pengalaman Pengguna (UI/UX)

1. **Resolver Layout Terpusat (`resources/js/app.tsx`)**:
    - Halaman publik (`home`, `tentang`, `struktur-organisasi*`, `dokumen/*`, `artikel/*`) dan `auth/status-akun` memakai **`PublicLayout`**.
    - Halaman autentikasi (`auth/*` selain `status-akun`) memakai **`AuthLayout`** (_split layout_ 40% panel visual Gedung Kemnaker + 60% panel form).
    - Area pegawai & admin memakai **`AppLayout`** (`AppSidebarLayout` dengan grup navigasi member, administrasi, collapsible _Lainnya_, dan menu user), serta **`SettingsLayout`** bersarang untuk `/settings/*`.
2. **Palet Warna & Tipografi (`resources/css/app.css` & `resources/views/app.blade.php`)**:
    - Mengusung palet **Soft Alabaster & Cool Slate** tanpa putih murni (`#FFFFFF`) pada kanvas utama (`--background: #F3F5F8`, `--card: #FAFBFD`, `--muted: #E9EEF5`, `--sidebar: #EDF1F7`), dipadukan warna institusional **Deep Navy** (`#0B1F3A` / `#0F2744`), **Emerald K3** (`#0C6C41`), dan aksen **Amber** (`#D97706`), beserta definisi penuh mode gelap (`.dark` dengan latar `#0B1626`).
    - Font Heading menggunakan `Plus Jakarta Sans` dan teks isi menggunakan `Inter` (plus `Instrument Sans` di `vite.config.ts`).
    - Utilitas optikal **Liquid Glass** (`.liquid-glass`, `.liquid-glass-subtle`, `.liquid-glass-dark`, `.liquid-glass-pill`) diterapkan terutama pada kanvas editorial Ruang Redaksi (`/artikel`).
3. **Pola Interaksi Kunci**:
    - **Newsflash Ribbon**: Top bar navy pada `PublicLayout` memutar 5 berita terbaru berstatus `published` (`created_at` terbaru) secara bergantian setiap 4 detik dengan jeda otomatis saat _hover_ atau _focus_.
    - **Header Publik Bersih**: Navbar publik tidak menampilkan tombol _Login_ / _Daftar_ bagi pengunjung tamu untuk menjaga fokus sebagai portal informasi publik; tombol akses akun (`Dasbor Pegawai` / `Status Akun`) hanya muncul jika pengguna sudah login. Akses login tetap tersedia melalui gatekeeper dokumen internal atau rute langsung `/login`.
    - **Komponen UI K3 Hub**: `K3SearchBar` (mendukung mode submit maupun _live search_), `K3Select` (wrapper Radix Select yang mendukung opsi panjang multi-baris dan grup kategori), `k3-badges` (`DocumentTypeBadge`, `LegalStatusBadge`, `AccessBadge`, `ContentStatusBadge`), `FadeInSection` (animasi _IntersectionObserver_ yang menghormati `prefers-reduced-motion`), dan `Toaster` (`useFlashToast` berbasis event `flash` Inertia).

---

## 7. Data Seeded, Aset & Fitur Disisihkan

### 7.1 Ringkasan Data Bawaan (`DatabaseSeeder`)

| Seeder                     | Data Terkurasi yang Disediakan                                                                                                                                                                                                                                                                    |
| :------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `RoleSeeder`               | 2 peran: `admin` (_Administrator Direktorat_) dan `member` (_Pegawai / Penguji K3_).                                                                                                                                                                                                              |
| `UserSeeder`               | 1 akun Administrator awal aktif (`admin@k3hub.kemnaker.go.id`).                                                                                                                                                                                                                                   |
| `CategorySeeder`           | **18 kategori**: 4 Bidang induk (_Keselamatan Kerja_, _Kesehatan Kerja_, _Higiene Industri dan Bahan Berbahaya_, _Ergonomi dan Psikologi Kerja_) dan 14 Sub-Bidang (6 + 3 + 3 + 2).                                                                                                               |
| `TagSeeder`                | **29 topik/tag K3** (UU & PP, Permenaker, Kepmenaker, SKKNI, KKNI & JKNI, SNI, SMK3, Lingkungan Kerja, NAB, B3, Kebakaran, Pesawat Angkat Angkut, Bejana Tekanan, Listrik, Ergonomi, Psikologi Kerja, dll.).                                                                                      |
| `DocumentSeeder`           | **74 dokumen terpublikasi**: 45 Regulasi, 16 SKKNI, 4 Panduan, dan 9 rujukan SNI eksternal BSN; mencakup **65 berkas PDF** fisik di `storage/app/private/documents/` serta **8 rantai pencabutan/perubahan** (`replaced_by_id`).                                                                  |
| `ArticleSeeder`            | **16 publikasi terbit**: 8 Berita Direktorat/Kemnaker/BBK3, 3 Lesson Learned K3, dan 5 Agenda kegiatan (Sharing Session RADAR, ReSTok, Bimtek).                                                                                                                                                   |
| `OrganizationMemberSeeder` | **64 personel struktural aktif** sesuai Permenaker No. 14/2026: 1 Direktur (`Pimpinan`), 14 `Tata Usaha`, 14 `Keselamatan Kerja`, 12 `Kesehatan Kerja`, 12 `Higiene Industri & B3`, dan 11 `Ergonomi & Psikologi Kerja` (terdiri dari 1 Direktur, 5 Ketua Tim/TU, 8 Wakil Ketua, dan 50 Anggota). |

### 7.2 Fitur Disisihkan (`stash/instagram-welcome-popup/`)

- Terdapat fitur _Welcome Pop-Up_ carousel Instagram `@binapengujiank3` bergaya Liquid Glass (`instagram-welcome-popup.tsx` + `styles.css` + panduan aktivasi di `stash/instagram-welcome-popup/README.md`) yang sengaja disisihkan sementara dari tampilan aktif portal.

---

## 8. Pengujian, Kualitas Kode & Catatan Teknis

- **Pengujian Otomatis (`phpunit.xml` — SQLite `:memory:`)**:
    - `tests/Feature/K3Hub/` mencakup `PublicPortalTest`, `DocumentGatekeeperTest`, `UserApprovalFlowTest`, `AdminContentCrudTest`, dan `OrganizationStructureTest` (16 test kasus domain K3 Hub + suite Auth/Settings bawaan Fortify; total 55 test dengan 46 lulus dan 9 _skipped_ pada fitur verifikasi email yang sengaja dimatikan di `config/fortify.php`).
- **Pemeriksaan Kualitas**:
    - `composer lint` / `composer lint:check` (Laravel Pint preset `laravel`).
    - `composer types:check` (Larastan/PHPStan level 7 untuk `app/`, `bootstrap/app.php`, `config/`, `database/`, `routes/`).
    - `npm run check` (`vp check`) & `npm run types:check` (`tsc --noEmit`).
- **Catatan Sinkronisasi Kode Saat Ini**:
    1. **`README.md` Belum Diperbarui**: Berkas `README.md` di root proyek masih mendeskripsikan konsep awal (`News`, `TestingRequest`, `Task`, `Agenda`, folder `pages/internal/`) yang tidak dipakai; implementasi aktual seluruhnya mengikuti arsitektur **K3 Hub** di atas.
    2. **Teks Batas Unggah PDF di Daftar Dokumen Admin**: Pada `resources/js/pages/admin/documents/index.tsx` masih tertera teks `"maks. 20 MB"`, sedangkan konfigurasi aktual di `config/k3hub.php` (`pdf_max_kb => 61440`) dan form dokumen (`AdminDocumentForm`) memberlakukan batas unggah **60 MB**.
    3. **Duplikasi Definisi Rute di `routes/web.php`**: Rute `GET /struktur-organisasi/{unit}` (`struktur-organisasi.show`) tertulis dua kali berturut-turut pada baris 29–30 `routes/web.php`.
