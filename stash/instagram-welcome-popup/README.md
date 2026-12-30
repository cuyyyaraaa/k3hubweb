# Fitur Stashed: Welcome Pop-Up Instagram (`@binapengujiank3`)

Fitur ini disisihkan sementara (hold) dari tampilan aktif portal K3 Hub.

## Berkas Tersimpan di Folder Ini

- `instagram-welcome-popup.tsx` — Komponen React pop-up Liquid Glass dengan carousel geser horizontal (_swipe_, panah `<` `>`, _dots_, keyboard `←`/`→`/`Esc`), iframe embed Instagram `/embed/`, serta tombol pill pembuka ulang di pojok kanan bawah.
- `styles.css` — Utility CSS `.liquid-glass-modal` untuk dialog kaca translusen.

## Cara Mengaktifkan Kembali

1. **Salin komponen** `instagram-welcome-popup.tsx` ke:
   `resources/js/components/instagram-welcome-popup.tsx`

2. **Tambahkan CSS** dari `styles.css` ke dalam blok `@layer components { ... }` pada `resources/css/app.css`.

3. **Tambahkan konfigurasi** di `config/k3hub.php` (di bawah `social_links`):

```php
    'instagram_posts' => [
        [
            'code' => 'DgZ0Gi5HzFI',
            'title' => 'Kebakaran Bukan Selalu Berawal dari Api',
            'published_at' => '1 Desember 2026',
            'summary' => 'Edukasi bahaya kebakaran akibat instalasi listrik tidak aman, kabel rusak, sambungan longgar, dan beban peralatan berlebih. Pencegahan kebakaran adalah tanggung jawab bersama dengan membudayakan K3.',
            'url' => 'https://www.instagram.com/binapengujiank3/p/DgZ0Gi5HzFI/',
            'embed_url' => 'https://www.instagram.com/p/DgZ0Gi5HzFI/embed/',
        ],
        [
            'code' => 'DgZlTPDJEbL',
            'title' => 'Peringatan Hari AIDS Sedunia — 1 Desember 2026',
            'published_at' => '1 Desember 2026',
            'summary' => 'Meningkatkan kesadaran HIV/AIDS melalui edukasi, pencegahan, deteksi dini, serta menghentikan stigma dan diskriminasi di tempat kerja. Kenali HIV, cegah penularannya, lawan stigma.',
            'url' => 'https://www.instagram.com/binapengujiank3/p/DgZlTPDJEbL/',
            'embed_url' => 'https://www.instagram.com/p/DgZlTPDJEbL/embed/',
        ],
        [
            'code' => 'DgZCgokpFpf',
            'title' => 'Sharing Session RADAR: Kendaraan Energi Terbarukan di Tiongkok',
            'published_at' => '30 November 2026',
            'summary' => 'Undangan Sharing Session RADAR membahas perkembangan kendaraan energi terbarukan di Tiongkok pada Rabu, 2 Desember 2026 pukul 08.00 WIB via Zoom Meeting.',
            'url' => 'https://www.instagram.com/binapengujiank3/p/DgZCgokpFpf/',
            'embed_url' => 'https://www.instagram.com/p/DgZCgokpFpf/embed/',
        ],
    ],
```

4. **Bagikan prop Inertia** di `app/Http/Middleware/HandleInertiaRequests.php` pada array `'k3hub'`:

```php
    'instagramPosts' => config('k3hub.instagram_posts', []),
```

5. **Tambahkan tipe TypeScript** di `resources/js/types/auth.ts` pada `K3HubShared`:

```ts
instagramPosts: {
    code: string;
    title: string;
    published_at: string;
    summary: string;
    url: string;
    embed_url: string;
}
[];
```

6. **Pasang di `resources/js/layouts/public-layout.tsx`**:
    - Import: `import { InstagramWelcomePopup } from '@/components/instagram-welcome-popup';`
    - Render `<InstagramWelcomePopup />` tepat setelah `<main className="flex-1">{children}</main>`.

7. Jalankan `php artisan config:clear && npm run build`.
