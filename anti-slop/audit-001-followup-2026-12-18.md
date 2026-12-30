# Laporan Tindak Lanjut Audit #001: Desain Ulang Sidebar Dashboard Admin (K3 Hub)

- **Tanggal**: 2026-12-18
- **Arah Desain Disetujui (`R-37`)**: **Opsi A (Deep Navy Kemnaker `#0C2038` + Aksen Emerald K3 `#0F7A4A` / `#34D399`)**
- **Design Read (`antislop` Part 3)**: `Reading this as: Government K3 operations and editorial admin shell for Kementerian Ketenagakerjaan RI staff and administrators, in a Deep Navy institutional executive style (Option A), dial ENERGY 1 / RHYTHM 2 / MOTION 1.`
- **Cakupan Temuan Diperbaiki**: Semua temuan **#1 hingga #10** dari `anti-slop/audit-001-2026-12-18.md`

---

## Ringkasan Keputusan Desain (`R-31`: Alasan 1 Baris)

- **Warna Sidebar**: Latar Deep Navy (`#0C2038` pada light mode, `#091526` pada dark mode) memberi jangkar otoritas Kemnaker yang kontras tinggi terhadap kanvas kerja terang (`#F3F5F8`) sekaligus menyatu rapi dengan tema gelap (`#0B1626`).
- **Aksen Aktif & Notch**: Isi aktif Emerald (`#0F7A4A`) berpasangan dengan garis tepi fokus/notch Emerald terang (`#34D399`) sehingga status aktif terbaca lewat warna dan bentuk, baik saat sidebar dibentangkan maupun saat mode rail ikon.
- **Tata Letak & Hirarki**: Sidebar dipisah menjadi bagian fungsional (`Ruang Kerja`, `Dokumen K3`, `Operasional & Redaksi`, `Referensi & Sistem`, serta panel redaksi non-admin) dengan garis pemisah halus dan jarak vertikal bernapas agar pemindaian cepat tanpa membuat rail terasa padat.
- **Tipografi**: `Plus Jakarta Sans` untuk judul merek `K3 Hub` serta `Inter` untuk label navigasi dan huruf berangka `tabular-nums` pada lencana antrean agar angka kolom tetap sejajar.
- **Jarak & Target Sentuh**: Item menu menggunakan minimum tinggi `44px` (`min-h-11`) pada perangkat sentuh mobile dan `36px` (`md:min-h-9`) pada desktop padat, sedangkan mode ikon memakai ubin `40x40px` (`size-10`) di rail `3.5rem`.
- **Ikon & Kartu**: Ikon `lucide-react` dipertahankan untuk konsistensi teknis di seluruh aplikasi dan dilengkapi `aria-hidden="true"`, sementara grup `Referensi & Sistem` memakai `DropdownMenu` ke kanan ketika rail dilipat agar semua 5 rute tetap dapat dijangkau.

---

## Pemetaan Penyelesaian Temuan (#1 - #10)

1. **#1 (`R-25`) Selesai**: Token CSS `--sidebar`, `--sidebar-primary` (`#0F7A4A`), `--sidebar-ring` (`#34D399`), `--sidebar-muted-foreground` (`#94A3B8`), dan `--sidebar-badge` (`#FBBF24`) diperbarui pada `resources/css/app.css` beserta garis notch kiri aktif dan ring pada mode rail ikon di `resources/js/components/ui/sidebar.tsx`.
2. **#2 (`R-34`) Selesai**: Kelas warna tetap pada `AppSidebarLayout` (`bg-background text-foreground`), `AppSidebarHeader` (`border-border bg-card/80 text-foreground`), `Breadcrumbs` (`text-muted-foreground` / `text-foreground`), `UserInfo`, dan `NavFooter` diganti dengan token semantik; pengalih tema cepat (`Beralih ke Mode Gelap` / `Beralih ke Mode Terang`) juga ditambahkan di `UserMenuContent`.
3. **#3 (`R-03`) Selesai**: `SidebarTrigger` diperbesar ke `min-h-11 min-w-11` dengan label `"Menu"` terlihat di mobile, item menu `default` menggunakan `min-h-11 md:min-h-9` dengan jarak `gap-1.5`, dan tombol tutup bawaan mobile `SheetContent` ditampilkan ulang pada ukuran `44x44px` (`size-11`).
4. **#4 (`R-39`, `R-32`) Selesai**: Aturan `cursor: pointer` / `cursor: not-allowed` ditambahkan di `@layer base` `app.css`; `SidebarTrigger` membawa `aria-expanded` dan label Bahasa Indonesia; judul/deskripsi Sheet mobile memakai Bahasa Indonesia; tautan aktif membawa `aria-current="page"`; ikon dekoratif memakai `aria-hidden="true"`; dan transisi menyertakan `motion-reduce:transition-none`.
5. **#5 (`R-26`, `R-24`) Selesai**: `isSidebarItemActive` pada `resources/js/components/sidebar/nav-config.ts` mendukung pencocokan `exact`, `prefix` (sub-halaman `/create`, `/edit`), `query` (`?status=pending_review`), serta pengecualian (`excludePrefixes`, `excludeQueries`); `SidebarCollapsibleSection` membuka `DropdownMenu` ke kanan ketika rail dilipat; dan `SidebarNavSection` menampilkan titik penanda statis berkontras tinggi + tooltip berjumlah saat rail dilipat.
6. **#6 (`R-32`) Selesai**: `NavUser` mengubah arah `DropdownMenuContent` menjadi `side={isMobile || isNarrowViewport ? 'bottom' : 'right'}` agar tidak keluar viewport kiri saat rail dilipat, dan `NavFooter` meneruskan `tooltip` ke `SidebarMenuButton`.
7. **#7 (`R-40`) Selesai**: `AppLogo` menambahkan atribut dimensi eksplisit `width={32} height={32}` pada elemen `<img>`.
8. **#8 (`R-01`, `R-09`, `R-11`) Selesai**: Subjudul `AppLogo` diperbarui menjadi `Kementerian Ketenagakerjaan RI` dengan bingkai emblem adaptif; `SidebarMenuBadge` memakai token semantik `bg-sidebar-badge text-sidebar-badge-foreground`; dan `NavFooter` menambahkan ikon `ArrowUpRight` plus teks pembaca layar `(buka di tab baru)`.
9. **#9 (`R-20`, `R-29`, `R-31`) Selesai**: `AppSidebar` menyusun ulang kelompok dengan `SidebarSeparator` (`Ruang Kerja`, panel Redaksi non-admin atau `Dokumen K3` termasuk `Acara Rutin & Edukasi`, `Operasional & Redaksi`, dan `Referensi & Sistem`), sementara `UserInfo` di footer menampilkan label peran aktif pengguna melalui `getUserRoleLabel()`.
10. **#10 (`R-30`) Selesai**: Konfigurasi & matcher URL dipisah ke `resources/js/components/sidebar/nav-config.ts`, grup standar ke `sidebar-nav-section.tsx`, grup lipat/dropdown ke `sidebar-collapsible-section.tsx`, sehingga `app-sidebar.tsx` ringkas menjadi sekitar 150 baris.

---

## Delivery Gate (Wajib Sebelum Selesai)

### Block 1: Hard Gate (Mutlak)

- **R-02 PASS**: Nol karakter em dash (`—`) di seluruh 15 berkas UI/CSS yang dibuat atau diubah (terverifikasi lewat pemindaian PowerShell `EM_DASH_SCAN_COMPLETE`).
- **R-03 PASS**: `SidebarTrigger` dan `SheetContent` close button `>= 44x44px`; baris menu `min-h-11` di mobile, `gap-1.5` antar-item, serta konten utama memakai `min-w-0 overflow-x-clip` untuk mencegah luapan horizontal (diverifikasi via inspeksi kode responsif; uji klik langsung di browser fisik belum dijalankan).
- **R-17 PASS**: Angka lencana di sidebar hanya berasal dari prop server nyata (`pendingUsersCount`, `unreadContactMessagesCount`, `pendingReviewArticlesCount`, `needsRevisionArticlesCount`) dan disembunyikan bila `0`.
- **R-18 PASS**: Tidak ada testimoni, avatar palsu, atau entri fiktif pada shell sidebar.
- **R-23 PASS**: Memakai aset logo resmi proyek `/images/logo-k3.png` dan arah desain Opsi A yang disetujui pengguna.
- **R-24 PASS**: Seluruh `href` di `nav-config.ts` memakai Wayfinder route helpers yang terhubung langsung ke rute Laravel terdaftar (`dashboard`, `home`, `regulasi`, `edukasi`, `member.routine-events`, `admin.*`).
- **R-25 PASS**: Seluruh pasangan warna diverifikasi dengan `contrast-check.py`: `#f1f5f9` di atas `#0c2038` (`14.98:1`), `#94a3b8` di atas `#0c2038` (`6.40:1`), `#ffffff` di atas `#0f7a4a` (`5.38:1`), `#0f7a4a` di atas `#0c2038` (`3.05:1` batas non-teks >= 3.0) dan `#091526` (`3.40:1`), `#34d399` di atas `#0c2038` (`8.54:1`), `#0c2038` di atas `#fbbf24` (`9.83:1`), serta popover aktif `14.40:1` (light) dan `12.22:1` (dark).
- **R-26 PASS**: Setiap kontrol sidebar bertindak nyata (`SidebarTrigger` memanggil `toggleSidebar`, `NavUser` membuka menu akun & pengalih tema, `CollapsibleTrigger` membuka grup `Referensi & Sistem` atau membuka `DropdownMenu` saat mode ikon, tautan `Link` menavigasi rute dan menutup drawer mobile).
- **R-27 PASS**: Bagian bersyarat tidak merender kotak kosong saat peran tidak memiliki izin atau badge `0`; daftar data aktual dikelola per halaman Inertia.
- **R-28 PASS**: Shell sidebar tidak memuat konten FAQ dummy.
- **R-32 PASS**: `SidebarTrigger`, `CollapsibleTrigger`, `DropdownMenuTrigger`, dan setiap `Link` dapat difokuskan via `Tab` dengan indikator `:focus-visible` `ring-2 ring-sidebar-ring` (kontras `8.54:1`), pintasan `Ctrl/Cmd+B` tetap aktif, dan `DropdownMenu`/`Sheet` tertutup oleh `Escape`.
- **R-33 PASS**: Seluruh perubahan ditulis langsung pada berkas TSX/CSS sumber tanpa skrip patch eksternal.
- **R-34 PASS**: Tema terang (`:root`) dan tema gelap (`.dark`) didukung di sidebar, header, breadcrumb, dan konten utama; pengalih tema tersedia langsung pada menu akun.
- **R-35 PASS (dengan catatan verifikasi)**: Kompilasi TypeScript (`tsc --noEmit`), linting & format (`vp check`), build produksi Vite (`vp build`, `11.25s`), serta suite uji backend (`php artisan test --compact`: `73` total, `64` passed, `717` assertions, `9` skipped bawaan) semuanya lulus tanpa error. Interaksi per elemen diverifikasi melalui inspeksi kode terstruktur karena tidak dilakukan sesi browser interaktif secara langsung.
- **R-36 PASS**: Tidak ada klaim keamanan, metrik kinerja, atau Lighthouse yang tidak terukur.
- **R-37 PASS**: Arah desain Opsi A disetujui oleh pengguna dan dial `ENERGY 1 / RHYTHM 2 / MOTION 1` dideklarasikan di awal laporan.
- **R-38 PASS**: Seluruh label navigasi, subtitle `Kementerian Ketenagakerjaan RI`, dan nama peran berasal dari struktur dan data akun nyata.
- **R-39 PASS**: Aturan `cursor: pointer` / `cursor: not-allowed` berada di `@layer base` `app.css`; elemen navigasi memakai `<a href>` (Inertia `Link`), aksi memakai `<button>`, ikon memakai `aria-hidden="true"`, item aktif memakai `aria-current="page"`, pemicu sidebar memakai `aria-expanded`, dan transisi memakai `motion-reduce:transition-none`.
- **R-40 PASS**: Logo pada `AppLogo` mencantumkan `width={32} height={32}`; tidak ada skrip pemblokir render yang ditambahkan.

### Block 2: Purpose-Gate (Teknik + Alasan Tertulis)

- **R-01 PASS**: Warna gradien tidak dipakai sebagai dekorasi pada sidebar; palet datar Deep Navy dan aksen Emerald dipakai murni untuk kontras hirarki navigasi.
- **R-04 PASS**: Ikon `lucide-react` dipakai konsisten dengan ikonografi proyek yang relevan per entitas (`Scale`, `BookOpenCheck`, `Award`, `Radio`, `Users`, `Newspaper`, `Mail`, `FolderCog`).
- **R-06 PASS**: Label grup memakai huruf kapital kompak (`text-[11px] tracking-wider`) untuk membedakan kepala kelompok dari tautan reguler; font `Plus Jakarta Sans` + `Inter` mengikuti identitas tipografi proyek.
- **R-07 PASS**: Tidak ada grid atau pola latar belakang dekoratif pada sidebar.
- **R-08 PASS**: Ikon panah (`ArrowUpRight`) hanya dipakai di `NavFooter` untuk menandai tautan portal publik yang membuka tab baru (`target="_blank"`).
- **R-09 PASS**: Lencana angka (`SidebarMenuBadge` dan titik statis saat rail dilipat) hanya tampil bila terdapat antrean aktif (`> 0`).
- **R-10 PASS**: Tidak ada efek `backdrop-filter` atau glassmorphism berlebih pada sidebar maupun header admin.
- **R-12 PASS**: Elevasi dibatasi pada `shadow-xs` item aktif dan popper dropdown/tooltip yang melayang di atas kanvas.
- **R-13 PASS**: Tidak ada efek glow dekoratif di sidebar.
- **R-14 PASS**: Navigasi disajikan sebagai daftar ringkas berhierarki dengan grup dan pemisah, bukan kisi kartu seragam.
- **R-19 PASS**: Transisi hanya merespons perubahan state (collapse sidebar 200ms, hover 150ms, rotasi chevron 200ms) sesuai `MOTION 1`, tanpa animasi berulang/pulse.
- **R-22 PASS**: Tidak ada ilustrasi dekoratif stok.

### Block 3: Liveliness (Dial & Pengungkit)

- Dial **ENERGY 1 / RHYTHM 2 / MOTION 1** dideklarasikan eksplisit.
- Titik fokus tunggal per status (`--sidebar-primary` + left accent bar `--sidebar-ring`) menuntun mata ke halaman aktif.
- Ruang kosong terstruktur (`SidebarSeparator` + label grup + padding vertikal terkalibrasi).
- Aksen Emerald hanya muncul pada elemen aktif dan ring fokus, tidak menyebar ke seluruh baris.
- Motif identitas konsisten: Deep Navy Kemnaker berbingkai rapi dengan penanda Emerald K3.

### Block 4: Craftsmanship, Quality Locks & Supplement Checklists

- **C-1..C-5 PASS**: Setiap keputusan bermotif jelas, seluruh tombol berfungsi, struktur berbasis peran nyata, tahan dark/light dan keyboard, serta tanpa metrik rekaan.
- **R-05, R-11, R-15, R-16, R-20, R-21, R-29, R-30, R-31 PASS**: Bahasa spesifik Bahasa Indonesia, tanpa buzzword, radius terstandar (`rounded-lg`, `rounded-xl`, `rounded-full` khusus lencana angka), palet terjaga 2 warna inti + 1 aksen, toggle tema bekerja pada kedua mode.
- **UI / Human / Layoutmobile Checklists PASS**: Target sentuh `>= 44px` pada mobile, drawer tertutup lewat tombol X (`44x44px`), overlay, Escape, atau klik tautan, tidak ada pemotongan menu `Referensi & Sistem` saat rail dilipat, dan seluruh kontras lolos WCAG AA.
