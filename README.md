# Web Direktorat

Portal Web dan Sistem Manajemen Terpadu Direktorat berbasis **Laravel 12/13**, **Inertia.js v3**, **React 19**, **TypeScript**, dan **Tailwind CSS v4**.

---

## 📌 Tentang Proyek

**Web Direktorat** merupakan platform web modern yang dirancang untuk mengintegrasikan layanan publik serta pengelolaan operasional internal kedirektoratan. Dibangun dengan arsitektur _monolith-modern_ memanfaatkan Inertia.js untuk menggabungkan produktivitas backend Laravel dengan kenyamanan pengalaman pengguna (SPA) dari React.

### ✨ Fitur Utama

- **🔐 Autentikasi & Keamanan Lanjutan**
    - Autentikasi lengkap didukung oleh **Laravel Fortify** (Registrasi, Login, Verifikasi Email, Reset Password).
    - **Two-Factor Authentication (2FA)** dengan QR Code dan recovery codes.
    - Dukungan **Passkeys / WebAuthn** (`@laravel/passkeys`) untuk login biometrik/hardware token tanpa kata sandi.
    - Manajemen sesi pengguna dan proteksi rute berbasis role.

- **🌐 Portal Publik & Layanan Masyarakat**
    - Halaman informasi terpusat untuk profil dan program kedirektoratan.
    - Pengumuman, publikasi berita resmi, dan agenda terbuka.

- **🏛️ Sistem Manajemen Internal (Backoffice)**
    - **Dashboard Terintegrasi**: Statistik, ringkasan aktivitas, dan navigasi cepat.
    - **Manajemen Berita & Publikasi (`News`)**: Pembuatan dan publikasi konten informasi resmi.
    - **Permohonan Pengujian (`Testing Requests`)**: Pelacakan dan verifikasi permohonan pengujian layanan teknis / laboratorium.
    - **Manajemen Tugas & Koordinasi (`Tasks`)**: Distribusi dan monitoring penugasan staf/divisi internal.
    - **Agenda Kegiatan (`Agendas`)**: Kalender kegiatan, rapat dinas, dan penjadwalan pimpinan.
    - **Arsip Dokumen & Regulasi (`Documents`)**: Manajemen berkas SOP, surat keputusan (SK), dan regulasi kedirektoratan.
    - **Manajemen Pengguna (`Users & Roles`)**: Pengaturan hak akses staf, teknisi/verifikator, dan administrator.

- **🎨 Pengalaman Pengguna (UX/UI)**
    - Komponen antarmuka berbasis **Radix UI** dan **Tailwind CSS v4** yang aksesibel.
    - Dukungan mode tampilan: **Light Mode**, **Dark Mode**, dan sinkronisasi sistem.
    - Desain sepenuhnya responsif untuk desktop, tablet, dan smartphone.

---

## 🛠️ Tech Stack

### Backend

- **Framework**: [Laravel](https://laravel.com/) (PHP ^8.3)
- **Autentikasi**: [Laravel Fortify](https://laravel.com/docs/fortify) & Passkeys
- **Routing & Adaptor**: [Inertia.js Laravel](https://inertiajs.com/) & [Wayfinder](https://github.com/laravel/wayfinder)
- **Database**: SQLite (default lokal) / MySQL / PostgreSQL
- **Code Quality**: PHPStan / Larastan, Laravel Pint

### Frontend

- **Library**: [React 19](https://react.dev/)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Primitives**: [Radix UI](https://www.radix-ui.com/) & Lucide Icons
- **Bundler & Tooling**: [Vite Plus (`vp`)](https://github.com/voidzero-dev/vite-plus) / Vite

---

## 🚀 Panduan Memulai (Instalasi Cepat)

### Prasyarat Sistem

Pastikan perangkat Anda telah terpasang:

- **PHP** `>= 8.3` (ekstensi `sqlite3`, `curl`, `mbstring`, `openssl`, `pdo_sqlite` / `pdo_mysql`)
- **Composer** `>= 2.x`
- **Node.js** `>= 20.x`
- **pnpm** atau **npm**

---

### Langkah Instalasi

1. **Clone repositori:**

    ```bash
    git clone https://github.com/digraizham/web-direktorat.git
    cd web-direktorat
    ```

2. **Jalankan konfigurasi otomatis (Disarankan):**

    ```bash
    composer setup
    ```

    _Perintah di atas secara otomatis akan memasang dependensi PHP, membuat file `.env`, menghasilkan app key, menjalankan migrasi database, memasang dependensi npm, dan melakukan build aset._

3. **Atau jalankan langkah manual:**

    ```bash
    # Pasang dependensi backend
    composer install

    # Salin konfigurasi environment
    cp .env.example .env

    # Buat Application Key
    php artisan key:generate

    # Siapkan database dan jalankan migrasi
    touch database/database.sqlite
    php artisan migrate

    # Pasang dependensi frontend
    npm install
    ```

4. **Jalankan server pengembangan (Development Server):**

    ```bash
    composer dev
    ```

    _Atau jalankan secara terpisah:_

    ```bash
    # Terminal 1: Backend
    php artisan serve

    # Terminal 2: Frontend Vite
    npm run dev
    ```

5. **Akses aplikasi:**
   Buka browser dan arahkan ke [http://localhost:8000](http://localhost:8000).

---

## 📜 Daftar Perintah (Scripts)

| Perintah               | Deskripsi                                                     |
| :--------------------- | :------------------------------------------------------------ |
| `composer dev`         | Menjalankan server Laravel dan Vite secara bersamaan          |
| `composer setup`       | Mempersiapkan proyek dari awal (install, key, migrate, build) |
| `composer lint`        | Menjalankan linter kode PHP menggunakan Laravel Pint          |
| `composer lint:check`  | Memeriksa format kode PHP tanpa mengubah file                 |
| `composer types:check` | Memeriksa tipe statis PHP menggunakan PHPStan / Larastan      |
| `composer test`        | Menjalankan seluruh pengujian (Pint, PHPStan, PHPUnit)        |
| `npm run dev`          | Menjalankan Vite development server untuk frontend            |
| `npm run build`        | Melakukan build aset produksi frontend                        |
| `npm run types:check`  | Memeriksa tipe TypeScript (`tsc --noEmit`)                    |
| `npm run check`        | Menjalankan linter frontend (`vp check`)                      |

---

## 📁 Struktur Direktori

```text
web-direktorat/
├── app/
│   ├── Actions/Fortify/       # Aksi registrasi, reset password, dll.
│   ├── Http/
│   │   ├── Controllers/       # Controller (Settings, Internal, Public)
│   │   └── Middleware/        # Middleware Inertia, Appearance, Auth
│   └── Models/                # Model Eloquent (User, News, TestingRequest, Task, Agenda, Document)
├── config/                    # File konfigurasi Laravel
├── database/
│   ├── factories/             # Factory untuk testing data dummy
│   ├── migrations/            # Skema tabel database
│   └── seeders/               # Seeder data awal
├── resources/
│   ├── css/                   # Stylesheet & konfigurasi Tailwind CSS
│   ├── js/
│   │   ├── components/        # Komponen UI (Radix, form, layout, dialogs)
│   │   ├── hooks/             # Custom React Hooks
│   │   ├── layouts/           # AppLayout, AuthLayout, SettingsLayout
│   │   ├── pages/
│   │   │   ├── auth/          # Halaman Login, Register, 2FA, Passkeys
│   │   │   ├── internal/      # Modul backoffice (Agendas, Documents, News, Tasks, Testing, Users)
│   │   │   ├── public/        # Halaman publik portal
│   │   │   ├── settings/      # Halaman profil, preferensi tampilan & keamanan
│   │   │   ├── dashboard.tsx  # Halaman dashboard internal
│   │   │   └── welcome.tsx    # Halaman beranda
│   │   └── types/             # Deklarasi TypeScript
│   └── views/                 # Template root Blade (app.blade.php)
├── routes/
│   ├── web.php                # Rute web & inertia
│   ├── settings.php           # Rute pengaturan akun & profil
│   └── console.php            # Rute artisan command
└── tests/
    ├── Feature/               # Feature & integration tests
    └── Unit/                  # Unit tests
```

---

## 🔒 Praktik Keamanan

- **CSRF Protection**: Aktif secara bawaan pada seluruh formulir via Laravel.
- **Passkeys (FIDO2 / WebAuthn)**: Autentikasi biometrik modern tanpa transmisi kata sandi.
- **Enkripsi Sandi**: Menggunakan algoritma hashing modern (`bcrypt` dengan 12 rounds).
- **Two-Factor Authentication (TOTP)**: Kompatibel dengan Google Authenticator, Authy, dsb.

---

## 📄 Lisensi

Proyek ini berada di bawah lisensi [MIT License](LICENSE).
