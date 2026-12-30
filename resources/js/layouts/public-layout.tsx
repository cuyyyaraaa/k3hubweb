import { Link, usePage } from '@inertiajs/react';
import {
    Award,
    BarChart3,
    BookOpen,
    BookOpenCheck,
    Building2,
    Clock,
    ExternalLink,
    FileCheck2,
    GitBranch,
    GraduationCap,
    HelpCircle,
    Home,
    LifeBuoy,
    Mail,
    MapPin,
    Megaphone,
    Menu,
    Network,
    Newspaper,
    Phone,
    Radio,
    Scale,
    UserCheck,
    X,
} from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import {
    PortalNavMenu,
    navLinkClass,
    type PortalNavItem,
} from '@/components/portal-nav-menu';
import { ReadingControls } from '@/components/reading-controls';
import { useReadingPreferences } from '@/hooks/use-reading-preferences';
import { serviceIcon } from '@/lib/service-icons';
import {
    bantuan,
    dashboard,
    dataHasilPengujian,
    faq,
    home,
    hubungiKami,
    jejaringK3,
    sopLayanan,
    strukturOrganisasi,
    tentang,
} from '@/routes';
import { index as artikelIndex, show as artikelShow } from '@/routes/artikel';
import { index as edukasiIndex } from '@/routes/edukasi';
import { index as layananIndex, show as layananShow } from '@/routes/layanan';
import { kieK3, p2hivaids } from '@/routes/pembinaan';
import { index as regulasiIndex } from '@/routes/regulasi';
import { index as skkniIndex } from '@/routes/skkni';
import { index as sniIndex } from '@/routes/sni';
import type { Auth, K3HubShared, NewsflashItem } from '@/types';

type PublicLayoutProps = {
    children: ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [newsflashIndex, setNewsflashIndex] = useState(0);
    const [isNewsflashPaused, setIsNewsflashPaused] = useState(false);
    const { textSize, setTextSize, contrast, toggleContrast } =
        useReadingPreferences();
    const { props, url } = usePage<{
        auth: Auth;
        k3hub: K3HubShared;
        newsflash?: NewsflashItem[];
    }>();
    const user = props.auth?.user;
    const k3hub = props.k3hub;
    const newsflashItems = props.newsflash ?? [];
    const currentNewsflash =
        newsflashItems.length > 0
            ? newsflashItems[newsflashIndex % newsflashItems.length]
            : null;

    const pathname = url.split('?')[0];
    const isHome = pathname === '/';
    const startsWith = (...paths: string[]): boolean =>
        paths.some((path) => pathname.startsWith(path));

    // Huruf diperbesar: menu mendatar tidak muat, pakai tombol Menu.
    const showInlineNav = textSize === 'normal';

    useEffect(() => {
        if (
            newsflashItems.length <= 1 ||
            isNewsflashPaused ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        const timer = window.setInterval(() => {
            setNewsflashIndex((prev) => (prev + 1) % newsflashItems.length);
        }, 8000);

        return () => window.clearInterval(timer);
    }, [newsflashItems.length, isNewsflashPaused]);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [url]);

    const serviceItems: PortalNavItem[] = k3hub.serviceMenu.map((service) => ({
        label: service.label,
        description:
            service.status === 'selesai'
                ? service.description
                : service.status_label,
        href: layananShow(service.slug),
        icon: serviceIcon(service.slug),
        active: pathname === `/layanan-k3/${service.slug}`,
    }));

    const trainingItems: PortalNavItem[] = [
        {
            label: 'E-Learning P2HIV/AIDS',
            description: 'Materi pembelajaran & AIDS Award',
            href: p2hivaids(),
            icon: GraduationCap,
            active: startsWith('/pembinaan/p2hivaids'),
        },
        {
            label: 'Materi KIE K3',
            description: 'Komunikasi, informasi & edukasi budaya K3',
            href: kieK3(),
            icon: Megaphone,
            active: startsWith('/pembinaan/kie-k3'),
        },
        {
            label: 'Edukasi K3',
            description: 'Acara rutin RADAR/ReSTok & materinya',
            href: edukasiIndex(),
            icon: Radio,
            active: startsWith('/edukasi-k3'),
        },
    ];

    const informationItems: PortalNavItem[] = [
        {
            label: 'Artikel & Berita',
            description: 'Berita, pembelajaran & agenda K3',
            href: artikelIndex(),
            icon: Newspaper,
            active: startsWith('/artikel'),
        },
        {
            label: 'Regulasi K3',
            description: 'UU, PP, Permenaker & Kepmenaker K3',
            href: regulasiIndex(),
            icon: Scale,
            active: startsWith('/regulasi-k3'),
        },
        {
            label: 'SOP & Flowchart Layanan',
            description: 'Alur layanan pengujian, PJK3 & SMK3',
            href: sopLayanan(),
            icon: GitBranch,
            active: startsWith('/sop-layanan'),
        },
        {
            label: 'Daftar SNI Bidang K3',
            description: 'Rujukan standar SNI & tautan BSN',
            href: sniIndex(),
            icon: BookOpenCheck,
            active: startsWith('/sni-k3'),
        },
        {
            label: 'Daftar SKKNI Bidang K3',
            description: 'Standar kompetensi kerja personel K3',
            href: skkniIndex(),
            icon: Award,
            active: startsWith('/skkni-k3'),
        },
        {
            label: 'Jejaring Organisasi K3',
            description: 'K/L/D/I, asosiasi, LSP, PJK3 & prodi K3',
            href: jejaringK3(),
            icon: Network,
            active: startsWith('/jejaring-k3'),
        },
    ];

    const helpItems: PortalNavItem[] = [
        {
            label: 'Hubungi Kami',
            description: 'Kirim pertanyaan ke Kemnaker',
            href: hubungiKami(),
            icon: Mail,
            active: startsWith('/hubungi-kami'),
        },
        {
            label: 'Bantuan Penggunaan Sistem',
            description: 'Panduan langkah demi langkah',
            href: bantuan(),
            icon: LifeBuoy,
            active: startsWith('/bantuan'),
        },
        {
            label: 'FAQ',
            description: 'Pertanyaan yang sering diajukan',
            href: faq(),
            icon: HelpCircle,
            active: startsWith('/faq'),
        },
    ];

    const profileItems: PortalNavItem[] = [
        {
            label: 'Tentang Kemnaker',
            description: 'Mandat K3 nasional & K3 Hub',
            href: tentang(),
            icon: Building2,
            active: startsWith('/tentang'),
        },
        {
            label: 'Struktur Kementerian',
            description: 'Susunan unit kerja Kemnaker RI',
            href: strukturOrganisasi(),
            icon: Network,
            active: startsWith('/struktur-organisasi'),
        },
    ];

    const isTestResultsActive = startsWith('/data-hasil-pengujian');

    const mobileGroups: { title: string; items: PortalNavItem[] }[] = [
        { title: 'Layanan K3', items: serviceItems },
        { title: 'Pembinaan & E-Learning', items: trainingItems },
        { title: 'Informasi & Dokumen K3', items: informationItems },
        { title: 'Bantuan & Kontak', items: [...helpItems, ...profileItems] },
    ];

    const mobileLinkClass = (active: boolean): string =>
        `flex min-h-[52px] items-center gap-3 rounded-xl px-3 text-base font-semibold ${
            active
                ? 'bg-[#EAF3FB] text-[#0B4F8A]'
                : 'text-[#1E2F42] hover:bg-[#F2F6FA]'
        }`;

    return (
        <div className="portal flex min-h-screen flex-col bg-white text-[#1E2F42]">
            <a
                href="#konten"
                className="sr-only z-50 rounded-lg bg-white px-4 py-3 font-bold text-[#0B4F8A] focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
            >
                Langsung ke isi halaman
            </a>

            {/* Bilah resmi: kabar terbaru, ukuran huruf, kontras */}
            <div className="portal-hero text-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
                    {currentNewsflash ? (
                        <div
                            className="hidden min-w-0 flex-1 items-center gap-3 md:flex"
                            onMouseEnter={() => setIsNewsflashPaused(true)}
                            onMouseLeave={() => setIsNewsflashPaused(false)}
                            onFocus={() => setIsNewsflashPaused(true)}
                            onBlur={() => setIsNewsflashPaused(false)}
                        >
                            <span className="shrink-0 text-xs font-bold text-[#FFD37A]">
                                Kabar terbaru
                            </span>
                            <Link
                                href={artikelShow(currentNewsflash.slug)}
                                className="min-w-0 truncate text-xs font-medium text-white hover:underline"
                                title={currentNewsflash.title}
                            >
                                {currentNewsflash.title}
                            </Link>
                        </div>
                    ) : (
                        <span className="hidden min-w-0 flex-1 truncate text-xs md:block">
                            Portal resmi {k3hub.ministry}
                        </span>
                    )}
                    <span className="text-xs font-medium md:hidden">
                        Ukuran huruf
                    </span>
                    <div className="flex shrink-0 items-center gap-4">
                        <a
                            href={k3hub.externalLinks.temank3.url}
                            target="_blank"
                            rel="noreferrer"
                            className="hidden items-center gap-1 text-xs font-semibold text-white hover:underline lg:inline-flex"
                        >
                            TemanK3
                            <ExternalLink
                                className="size-3.5"
                                aria-hidden="true"
                            />
                        </a>
                        <ReadingControls
                            textSize={textSize}
                            contrast={contrast}
                            onTextSizeChange={setTextSize}
                            onContrastToggle={toggleContrast}
                        />
                    </div>
                </div>
            </div>

            <header className="sticky top-0 z-40 border-b border-[#DBE4EE] bg-white">
                <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
                    <Link
                        href={home()}
                        className="flex min-w-0 shrink-0 items-center gap-3"
                    >
                        <img
                            src="/images/logo-k3.png"
                            alt=""
                            width={44}
                            height={44}
                            className="size-11 shrink-0 object-contain"
                        />
                        <span className="leading-tight">
                            <span className="block text-lg font-extrabold text-[#0B2A52]">
                                K3 Hub
                            </span>
                            <span className="block text-[0.8125rem] font-medium text-slate-600">
                                Kemnaker RI
                            </span>
                        </span>
                    </Link>

                    {showInlineNav && (
                        <nav
                            aria-label="Menu utama"
                            className="ml-auto hidden items-center xl:flex"
                        >
                            <Link
                                href={home()}
                                aria-current={isHome ? 'page' : undefined}
                                className={navLinkClass(isHome)}
                            >
                                Beranda
                            </Link>
                            <PortalNavMenu
                                label="Layanan K3"
                                active={startsWith('/layanan-k3')}
                                columns={2}
                                groups={[{ items: serviceItems }]}
                                footer={{
                                    label: 'Lihat semua Layanan K3',
                                    href: layananIndex(),
                                }}
                            />
                            <PortalNavMenu
                                label="Pembinaan"
                                active={startsWith('/pembinaan', '/edukasi-k3')}
                                groups={[{ items: trainingItems }]}
                            />
                            <Link
                                href={dataHasilPengujian()}
                                aria-current={
                                    isTestResultsActive ? 'page' : undefined
                                }
                                className={navLinkClass(isTestResultsActive)}
                            >
                                Data Hasil Pengujian
                            </Link>
                            <PortalNavMenu
                                label="Informasi & Dokumen"
                                active={informationItems.some(
                                    (item) => item.active,
                                )}
                                groups={[{ items: informationItems }]}
                            />
                            <PortalNavMenu
                                label="Bantuan & Kontak"
                                active={[...helpItems, ...profileItems].some(
                                    (item) => item.active,
                                )}
                                groups={[
                                    { items: helpItems },
                                    {
                                        title: 'Profil Kementerian',
                                        items: profileItems,
                                    },
                                ]}
                            />
                        </nav>
                    )}

                    <div className="flex shrink-0 items-center gap-2">
                        {user && (
                            <Link
                                href={dashboard()}
                                className="hidden min-h-[48px] items-center gap-2 rounded-lg bg-[#0B4F8A] px-4 text-[0.9375rem] font-semibold text-white hover:bg-[#0B2A52] sm:inline-flex"
                            >
                                <UserCheck
                                    className="size-5"
                                    aria-hidden="true"
                                />
                                {user.is_approved ? 'Dasbor' : 'Status Akun'}
                            </Link>
                        )}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                            className={`inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#0B4F8A] px-4 text-base font-bold text-[#0B4F8A] hover:bg-[#EAF3FB] ${
                                showInlineNav ? 'xl:hidden' : ''
                            }`}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="menu-portal"
                        >
                            {mobileMenuOpen ? (
                                <X className="size-5" aria-hidden="true" />
                            ) : (
                                <Menu className="size-5" aria-hidden="true" />
                            )}
                            {mobileMenuOpen ? 'Tutup' : 'Menu'}
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <nav
                        id="menu-portal"
                        aria-label="Menu utama"
                        className="max-h-[78vh] overflow-y-auto border-t border-[#DBE4EE] bg-white px-4 py-4 sm:px-6"
                    >
                        <div className="mx-auto max-w-7xl">
                            <div className="grid gap-1 sm:grid-cols-2">
                                <Link
                                    href={home()}
                                    className={mobileLinkClass(isHome)}
                                >
                                    <Home
                                        className="size-5 shrink-0 text-[#0B4F8A]"
                                        aria-hidden="true"
                                    />
                                    Beranda
                                </Link>
                                <Link
                                    href={dataHasilPengujian()}
                                    className={mobileLinkClass(
                                        isTestResultsActive,
                                    )}
                                >
                                    <BarChart3
                                        className="size-5 shrink-0 text-[#0B4F8A]"
                                        aria-hidden="true"
                                    />
                                    Data Hasil Pengujian
                                </Link>
                                {user && (
                                    <Link
                                        href={dashboard()}
                                        className={`sm:hidden ${mobileLinkClass(false)}`}
                                    >
                                        <UserCheck
                                            className="size-5 shrink-0 text-[#0B4F8A]"
                                            aria-hidden="true"
                                        />
                                        {user.is_approved
                                            ? 'Dasbor Pegawai'
                                            : 'Status Akun'}
                                    </Link>
                                )}
                            </div>
                            {mobileGroups.map((group) => (
                                <details
                                    key={group.title}
                                    className="group mt-2 border-t border-[#DBE4EE] pt-2"
                                    open={group.items.some(
                                        (item) => item.active,
                                    )}
                                >
                                    <summary className="flex min-h-[52px] list-none items-center justify-between rounded-xl px-3 text-base font-bold text-[#0B2A52] hover:bg-[#F2F6FA]">
                                        {group.title}
                                        <span
                                            aria-hidden="true"
                                            className="text-2xl leading-none font-medium text-[#0B4F8A] group-open:rotate-45"
                                        >
                                            +
                                        </span>
                                    </summary>
                                    <div className="grid gap-1 pt-1 sm:grid-cols-2">
                                        {group.items.map((item) => (
                                            <Link
                                                key={item.label}
                                                href={item.href}
                                                className={mobileLinkClass(
                                                    item.active,
                                                )}
                                            >
                                                <item.icon
                                                    className="size-5 shrink-0 text-[#0B4F8A]"
                                                    aria-hidden="true"
                                                />
                                                {item.label}
                                            </Link>
                                        ))}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </nav>
                )}
            </header>

            <main id="konten" className="flex-1">
                {children}
            </main>

            {/* Footer resmi + lokasi kantor */}
            <footer className="portal-hero mt-16 text-slate-200">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
                        {/* Column 1: Identity */}
                        <div className="lg:col-span-3">
                            <div className="flex items-center gap-3">
                                <img
                                    src="/images/logo-k3.png"
                                    alt="Logo K3 Hub"
                                    className="size-11 shrink-0 rounded-lg bg-[#FAFBFD] object-contain p-1"
                                />
                                <div>
                                    <div className="font-heading text-xl font-bold text-slate-100">
                                        K3 Hub
                                    </div>
                                </div>
                            </div>
                            <p className="mt-4 text-sm leading-relaxed text-slate-300">
                                Pusat dokumentasi regulasi, daftar SNI &amp;
                                SKKNI, SOP layanan, pembinaan &amp; edukasi K3
                                resmi{' '}
                                <span className="font-medium text-slate-100">
                                    {k3hub.ministry}
                                </span>
                                .
                            </p>
                            <div className="mt-4 flex flex-wrap gap-1.5 text-xs">
                                <Link
                                    href={regulasiIndex()}
                                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200 transition hover:bg-white/15"
                                >
                                    Regulasi
                                </Link>
                                <Link
                                    href={sopLayanan()}
                                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200 transition hover:bg-white/15"
                                >
                                    SOP
                                </Link>
                                <Link
                                    href={sniIndex()}
                                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200 transition hover:bg-white/15"
                                >
                                    SNI
                                </Link>
                                <Link
                                    href={skkniIndex()}
                                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-slate-200 transition hover:bg-white/15"
                                >
                                    SKKNI
                                </Link>
                                <Link
                                    href={edukasiIndex()}
                                    className="rounded-lg border border-emerald-400/30 bg-white/10 px-2.5 py-1 text-emerald-200 transition hover:bg-white/20"
                                >
                                    Edukasi K3
                                </Link>
                            </div>
                        </div>

                        {/* Column 2: Ekosistem Terhubung */}
                        <div className="lg:col-span-3">
                            <h3 className="text-xs font-bold text-slate-300">
                                Ekosistem Web
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-slate-300">
                                Layanan perizinan dan rujukan resmi terkait K3
                                Kemnaker &amp; BSN.
                            </p>
                            <div className="mt-4 space-y-2.5">
                                <a
                                    href={k3hub.externalLinks.temank3.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 transition hover:border-amber-400/40 hover:bg-white/10"
                                >
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-emerald-300">
                                            <FileCheck2 className="size-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-bold text-slate-100 group-hover:text-amber-300">
                                                TemanK3 Kemnaker
                                            </p>
                                            <p className="truncate text-xs text-slate-300">
                                                Perizinan PJK3 &amp; lisensi K3
                                            </p>
                                        </div>
                                    </div>
                                    <ExternalLink className="size-3.5 shrink-0 text-amber-300/80 transition group-hover:text-amber-300" />
                                </a>

                                <a
                                    href={k3hub.externalLinks.bsn_sni.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 transition hover:border-amber-400/40 hover:bg-white/10"
                                >
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/20 text-sky-300">
                                            <BookOpen className="size-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-bold text-slate-100 group-hover:text-amber-300">
                                                Portal SNI Resmi (BSN)
                                            </p>
                                            <p className="truncate text-xs text-slate-300">
                                                Akses teks standar SNI K3
                                            </p>
                                        </div>
                                    </div>
                                    <ExternalLink className="size-3.5 shrink-0 text-slate-300 transition group-hover:text-amber-300" />
                                </a>

                                <a
                                    href={k3hub.externalLinks.kemnaker.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 transition hover:border-amber-400/40 hover:bg-white/10"
                                >
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-300">
                                            <Building2 className="size-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-bold text-slate-100 group-hover:text-amber-300">
                                                Portal Resmi Kemnaker RI
                                            </p>
                                            <p className="truncate text-xs text-slate-300">
                                                Informasi resmi Kemnaker RI
                                            </p>
                                        </div>
                                    </div>
                                    <ExternalLink className="size-3.5 shrink-0 text-slate-300 transition group-hover:text-amber-300" />
                                </a>
                            </div>
                        </div>

                        {/* Column 3: Kontak Kementerian Ketenagakerjaan */}
                        <div className="lg:col-span-3">
                            <h3 className="text-xs font-bold text-slate-300">
                                Kontak Kemnaker RI
                            </h3>
                            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                                <li className="flex items-start gap-2.5">
                                    <MapPin className="mt-0.5 size-4 shrink-0 text-amber-400" />
                                    <span>{k3hub.contact.address}</span>
                                </li>
                                <li className="flex items-center gap-2.5">
                                    <Phone className="size-4 shrink-0 text-emerald-400" />
                                    <span>
                                        {k3hub.contact.call_center_label}:{' '}
                                        <strong className="text-slate-100">
                                            {k3hub.contact.call_center}
                                        </strong>{' '}
                                        &bull; {k3hub.contact.phone}
                                    </span>
                                </li>
                                <li className="flex items-center gap-2.5">
                                    <Mail className="size-4 shrink-0 text-sky-400" />
                                    <a
                                        href={`mailto:${k3hub.contact.email}`}
                                        className="hover:text-slate-100"
                                    >
                                        {k3hub.contact.email}
                                    </a>
                                </li>
                                <li className="flex items-center gap-2.5 text-xs text-slate-300">
                                    <Clock className="size-4 shrink-0 text-slate-300" />
                                    <span>{k3hub.contact.service_hours}</span>
                                </li>
                            </ul>

                            <div className="mt-4 flex flex-wrap gap-2 text-xs">
                                <Link
                                    href={hubungiKami()}
                                    className="rounded-lg border border-emerald-400/30 bg-white/10 px-2.5 py-1 font-semibold text-emerald-200 transition hover:bg-white/20"
                                >
                                    Hubungi Kami
                                </Link>
                                <Link
                                    href={bantuan()}
                                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-medium text-slate-200 transition hover:bg-white/15"
                                >
                                    Bantuan
                                </Link>
                                <Link
                                    href={faq()}
                                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-medium text-slate-200 transition hover:bg-white/15"
                                >
                                    FAQ
                                </Link>
                            </div>

                            <div className="mt-5 flex items-center gap-2">
                                <a
                                    href={k3hub.socialLinks.instagram}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-white/15"
                                >
                                    Instagram
                                </a>
                                <a
                                    href={k3hub.socialLinks.youtube}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-white/15"
                                >
                                    YouTube
                                </a>
                                <a
                                    href={k3hub.socialLinks.facebook}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-white/15"
                                >
                                    Facebook
                                </a>
                            </div>
                        </div>

                        {/* Column 4: Kartu Kecil Lokasi Maps Kantor Kemnaker */}
                        <div className="lg:col-span-3">
                            <h3 className="text-xs font-bold text-slate-300">
                                Lokasi Kantor Kemnaker
                            </h3>
                            <a
                                href={k3hub.contact.maps_url}
                                target="_blank"
                                rel="noreferrer"
                                className="group mt-4 block overflow-hidden rounded-xl border border-white/15 bg-[#122B4D] transition hover:border-amber-400/60"
                            >
                                <div className="relative h-32 w-full overflow-hidden bg-gradient-to-br from-[#16365E] to-[#0E2440]">
                                    <svg
                                        viewBox="0 0 280 128"
                                        className="h-full w-full opacity-45"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M0 34 L280 34 M0 74 L280 74 M0 105 L280 105"
                                            stroke="#64748B"
                                            strokeWidth="1"
                                        />
                                        <path
                                            d="M55 0 L55 128 M135 0 L135 128 M215 0 L215 128"
                                            stroke="#64748B"
                                            strokeWidth="1"
                                        />
                                        <path
                                            d="M12 96 L268 42"
                                            stroke="#F59E0B"
                                            strokeWidth="3.5"
                                            strokeLinecap="round"
                                            opacity="0.65"
                                        />
                                        <path
                                            d="M110 0 L152 128"
                                            stroke="#94A3B8"
                                            strokeWidth="2.5"
                                            opacity="0.5"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <div className="flex size-9 items-center justify-center rounded-full bg-[#0C6C41] text-slate-100 shadow-lg ring-4 ring-emerald-400/30 transition group-hover:scale-110">
                                            <MapPin className="size-4" />
                                        </div>
                                        <span className="mt-1.5 rounded-md bg-[#0B1F3A]/90 px-2.5 py-0.5 text-xs font-semibold text-slate-100">
                                            {k3hub.contact.maps_embed_label}
                                        </span>
                                    </div>
                                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-md bg-[#FAFBFD] px-2 py-1 text-xs font-bold text-[#0F2744] shadow">
                                        Buka Peta{' '}
                                        <ExternalLink className="size-2.5" />
                                    </span>
                                </div>
                                <div className="flex items-center justify-between px-3 py-2 text-xs text-slate-300">
                                    <span className="truncate">
                                        Jl. Jend. Gatot Subroto Kav. 51
                                    </span>
                                    <span className="shrink-0 font-semibold text-amber-300 group-hover:underline">
                                        Google Maps &rarr;
                                    </span>
                                </div>
                            </a>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-300 sm:flex-row">
                        <p>
                            &copy; {new Date().getFullYear()} {k3hub.ministry}.
                            Seluruh hak cipta dilindungi.
                        </p>
                        <p className="text-slate-300">
                            K3 Hub &bull; Budaya Kerja Selamat, Sehat, dan
                            Produktif
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
