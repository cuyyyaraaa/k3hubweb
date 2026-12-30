import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Activity,
    ArrowRight,
    Award,
    BookOpenCheck,
    CalendarDays,
    ClipboardList,
    FlaskConical,
    Flame,
    HardHat,
    HeartPulse,
    Newspaper,
    Phone,
    Radio,
    Scale,
    Search,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
    AccessBadge,
    DocumentTypeBadge,
    LegalStatusBadge,
} from '@/components/k3-badges';
import { bantuan, faq, hubungiKami } from '@/routes';
import { index as artikelIndex, show as artikelShow } from '@/routes/artikel';
import { index as edukasiIndex } from '@/routes/edukasi';
import { index as layananIndex } from '@/routes/layanan';
import { index as regulasiIndex } from '@/routes/regulasi';
import { index as skkniIndex } from '@/routes/skkni';
import { index as sniIndex } from '@/routes/sni';
import type { K3HubShared } from '@/types';

type BidangItem = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    documents_count: number;
};

type DocumentCardItem = {
    id: number;
    catalog_key: string;
    title: string;
    slug: string;
    detail_url: string;
    document_number: string | null;
    type: string;
    type_label: string;
    year: number | null;
    legal_status: string;
    legal_status_label: string;
    is_internal_only: boolean;
    is_external: boolean;
    abstract: string | null;
    view_count: number;
    download_count: number;
    category: { name: string; slug: string };
    published_at: string | null;
};

type ArticleCardItem = {
    id: number;
    title: string;
    slug: string;
    type: string;
    type_label: string;
    excerpt: string | null;
    cover_image_url: string | null;
    category: { name: string; slug: string } | null;
    published_at: string | null;
};

type AgendaItem = {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    event_date: string | null;
    event_day: string | null;
    event_month: string | null;
    location: string | null;
};

type HomeProps = {
    bidangList: BidangItem[];
    latestDocuments: DocumentCardItem[];
    popularDocuments: DocumentCardItem[];
    latestArticles: ArticleCardItem[];
    upcomingAgendas: AgendaItem[];
    stats: {
        totalDocuments: number;
        totalRegulasi: number;
        totalSkkni: number;
        totalSni: number;
        totalEdukasi: number;
        totalArticles: number;
    };
};

const bidangIconMap: Record<string, typeof HardHat> = {
    'keselamatan-kerja': Flame,
    'kesehatan-kerja': HeartPulse,
    'higiene-industri-b3': FlaskConical,
    'ergonomi-psikologi-kerja': Activity,
};

const popularSearches = ['Ahli K3', 'Kebakaran', 'Listrik', 'SMK3'];

const sectionClass = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';

function SectionHeading({
    title,
    description,
    link,
}: {
    title: string;
    description: string;
    link?: { label: string; href: string };
}) {
    return (
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
                <h2 className="text-2xl font-extrabold text-[#0B2A52] sm:text-3xl">
                    {title}
                </h2>
                <p className="mt-1.5 max-w-2xl text-base text-slate-600">
                    {description}
                </p>
            </div>
            {link && (
                <Link
                    href={link.href}
                    className="inline-flex min-h-[48px] shrink-0 items-center gap-2 text-base font-bold text-[#0B4F8A] hover:underline"
                >
                    {link.label}
                    <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
            )}
        </div>
    );
}

export default function Home({
    bidangList,
    latestDocuments,
    popularDocuments,
    latestArticles,
    upcomingAgendas,
    stats,
}: HomeProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [highlightTab, setHighlightTab] = useState<'terbaru' | 'populer'>(
        'terbaru',
    );
    const { k3hub } = usePage<{ k3hub: K3HubShared }>().props;

    const handleSearchSubmit = (event: FormEvent) => {
        event.preventDefault();
        const query = searchQuery.trim();
        router.get(regulasiIndex().url, query ? { q: query } : {});
    };

    const highlightedDocs =
        highlightTab === 'terbaru' ? latestDocuments : popularDocuments;

    const quickAccess = [
        {
            label: 'Regulasi K3',
            description: 'Undang-undang, Permenaker, dan Kepmenaker',
            count: `${stats.totalRegulasi} dokumen`,
            href: regulasiIndex().url,
            icon: Scale,
        },
        {
            label: 'Daftar SNI',
            description: 'Rujukan standar dan tautan resmi BSN',
            count: `${stats.totalSni} standar`,
            href: sniIndex().url,
            icon: BookOpenCheck,
        },
        {
            label: 'Daftar SKKNI',
            description: 'Standar kompetensi personel K3',
            count: `${stats.totalSkkni} dokumen`,
            href: skkniIndex().url,
            icon: Award,
        },
        {
            label: 'Layanan K3',
            description: 'Daftar layanan dan status pengembangannya',
            count: `${k3hub.serviceMenu.length} layanan`,
            href: layananIndex().url,
            icon: ClipboardList,
        },
        {
            label: 'Edukasi K3',
            description: 'Jadwal dan materi RADAR / ReSTok',
            count: null,
            href: edukasiIndex().url,
            icon: Radio,
        },
        {
            label: 'Berita & Agenda',
            description: 'Kabar, pembelajaran, dan kegiatan K3',
            count: `${stats.totalArticles} tulisan`,
            href: artikelIndex().url,
            icon: Newspaper,
        },
    ];

    return (
        <>
            <Head title="Portal Informasi & Repositori K3 Nasional" />

            {/* Banner utama */}
            <section className="portal-hero relative overflow-hidden text-white">
                <img
                    src="/images/gedung-kemnaker.jpg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-3/5 [mask-image:linear-gradient(90deg,transparent_0%,black_70%)] object-cover opacity-70 lg:block"
                />
                <div
                    className={`relative ${sectionClass} py-14 sm:py-20 lg:py-24`}
                >
                    <div className="max-w-2xl">
                        <h1 className="text-4xl leading-[1.15] font-extrabold text-balance sm:text-5xl">
                            Pusat informasi K3 untuk semua
                        </h1>
                        <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90">
                            Cari peraturan, standar, dan materi keselamatan dan
                            kesehatan kerja dari {k3hub.ministry}.
                        </p>

                        <form
                            role="search"
                            onSubmit={handleSearchSubmit}
                            className="mt-8 rounded-2xl bg-white p-2.5 shadow-[0_18px_40px_-18px_rgb(4_20_44/0.6)]"
                        >
                            <label htmlFor="cari-regulasi" className="sr-only">
                                Cari regulasi K3
                            </label>
                            <div className="flex flex-col gap-2.5 sm:flex-row">
                                <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                                    <Search
                                        className="size-6 shrink-0 text-[#0B4F8A]"
                                        aria-hidden="true"
                                    />
                                    <input
                                        id="cari-regulasi"
                                        type="search"
                                        value={searchQuery}
                                        onChange={(event) =>
                                            setSearchQuery(event.target.value)
                                        }
                                        placeholder="Cari regulasi, contoh: Ahli K3"
                                        className="h-[52px] w-full min-w-0 bg-transparent text-lg text-[#1E2F42] outline-none placeholder:text-slate-500 focus-visible:outline-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="min-h-[52px] rounded-xl bg-[#0B7253] px-8 text-lg font-bold text-white hover:bg-[#095C43]"
                                >
                                    Cari
                                </button>
                            </div>
                        </form>

                        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-base">
                            <span className="text-white/90">
                                Contoh pencarian:
                            </span>
                            {popularSearches.map((term) => (
                                <Link
                                    key={term}
                                    href={regulasiIndex({
                                        query: { q: term },
                                    })}
                                    className="inline-flex min-h-[44px] items-center rounded-full border border-white/50 bg-[#0B2A52]/40 px-4 font-semibold text-white hover:bg-white hover:text-[#0B2A52]"
                                >
                                    {term}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Akses layanan cepat */}
            <section className="portal-tint">
                <div className={`${sectionClass} py-14`}>
                    <SectionHeading
                        title="Akses cepat"
                        description="Pilih yang ingin Anda buka."
                    />
                    <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {quickAccess.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="portal-card flex items-start gap-4 p-5"
                            >
                                <span className="portal-hero flex size-14 shrink-0 items-center justify-center rounded-xl text-white">
                                    <item.icon
                                        className="size-7"
                                        aria-hidden="true"
                                    />
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-lg leading-snug font-bold text-[#0B2A52]">
                                        {item.label}
                                    </span>
                                    <span className="mt-0.5 block text-base leading-snug text-slate-600">
                                        {item.description}
                                    </span>
                                    {item.count && (
                                        <span className="mt-2 block text-sm font-bold text-[#0B7253]">
                                            {item.count}
                                        </span>
                                    )}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Dokumen per bidang */}
            <section className={`${sectionClass} pt-6`}>
                <SectionHeading
                    title="Dokumen per bidang"
                    description="Regulasi, SNI, dan SKKNI dikelompokkan menurut empat bidang K3."
                />
                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {bidangList.map((bidang) => {
                        const Icon = bidangIconMap[bidang.slug] ?? HardHat;

                        return (
                            <Link
                                key={bidang.id}
                                href={regulasiIndex({
                                    query: { category: bidang.slug },
                                })}
                                className="portal-card flex flex-col p-5"
                            >
                                <Icon
                                    className="size-8 text-[#0B7253]"
                                    aria-hidden="true"
                                />
                                <span className="mt-3 text-lg leading-snug font-bold text-[#0B2A52]">
                                    {bidang.name}
                                </span>
                                <span className="mt-auto pt-3 text-base text-slate-600">
                                    {bidang.documents_count} dokumen
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Dokumen terbaru dan terpopuler */}
            <section className={`${sectionClass} pt-16`}>
                <SectionHeading
                    title="Dokumen K3"
                    description="Peraturan dan standar yang baru terbit atau sering dibuka."
                    link={{
                        label: 'Lihat semua regulasi',
                        href: regulasiIndex().url,
                    }}
                />
                <div
                    role="group"
                    aria-label="Urutan dokumen"
                    className="mt-5 inline-flex rounded-xl border border-[#DBE4EE] bg-[#F2F6FA] p-1"
                >
                    {(
                        [
                            ['terbaru', 'Terbaru'],
                            ['populer', 'Sering dibuka'],
                        ] as const
                    ).map(([value, label]) => (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={highlightTab === value}
                            onClick={() => setHighlightTab(value)}
                            className={`min-h-[44px] rounded-lg px-5 text-base font-bold ${
                                highlightTab === value
                                    ? 'bg-[#0B4F8A] text-white'
                                    : 'text-slate-600 hover:text-[#0B2A52]'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {highlightedDocs.length > 0 ? (
                    <div className="mt-5 grid gap-4 lg:grid-cols-2">
                        {highlightedDocs.map((doc) => (
                            <Link
                                key={`${doc.catalog_key}-${doc.id}`}
                                href={doc.detail_url}
                                className="portal-card flex flex-col p-5"
                            >
                                <span className="flex flex-wrap items-center gap-2">
                                    <DocumentTypeBadge label={doc.type_label} />
                                    <LegalStatusBadge
                                        status={doc.legal_status}
                                        label={doc.legal_status_label}
                                    />
                                    {(doc.is_internal_only ||
                                        doc.is_external) && (
                                        <AccessBadge
                                            isInternalOnly={
                                                doc.is_internal_only
                                            }
                                            isExternal={doc.is_external}
                                        />
                                    )}
                                </span>
                                <span className="mt-3 line-clamp-3 text-lg leading-snug font-bold text-[#0B2A52]">
                                    {doc.title}
                                </span>
                                <span className="mt-auto pt-3 text-base text-slate-600">
                                    {doc.document_number ?? doc.category.name}
                                </span>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="portal-card mt-5 p-8 text-center text-base text-slate-600">
                        Belum ada dokumen K3 yang dipublikasikan.
                    </p>
                )}
            </section>

            {/* Berita dan agenda */}
            <section
                className={`${sectionClass} grid gap-12 pt-16 lg:grid-cols-[3fr_2fr]`}
            >
                <div className="min-w-0">
                    <SectionHeading
                        title="Berita K3"
                        description="Kabar kegiatan dan pembelajaran terbaru."
                        link={{
                            label: 'Semua berita',
                            href: artikelIndex().url,
                        }}
                    />
                    {latestArticles.length > 0 ? (
                        <ul className="mt-6 space-y-4">
                            {latestArticles.map((article) => (
                                <li key={article.id}>
                                    <Link
                                        href={artikelShow(article.slug)}
                                        className="portal-card flex gap-4 p-4"
                                    >
                                        {article.cover_image_url ? (
                                            <img
                                                src={article.cover_image_url}
                                                alt=""
                                                loading="lazy"
                                                className="h-24 w-32 shrink-0 rounded-lg object-cover sm:h-28 sm:w-44"
                                            />
                                        ) : (
                                            <span className="portal-hero hidden h-28 w-44 shrink-0 items-center justify-center rounded-lg text-white sm:flex">
                                                <Newspaper
                                                    className="size-9"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                        )}
                                        <span className="min-w-0">
                                            <span className="block text-base text-slate-600">
                                                {article.published_at}
                                            </span>
                                            <span className="mt-1 line-clamp-3 text-lg leading-snug font-bold text-[#0B2A52]">
                                                {article.title}
                                            </span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="portal-card mt-6 p-8 text-center text-base text-slate-600">
                            Belum ada berita yang dipublikasikan.
                        </p>
                    )}
                </div>

                <div className="min-w-0">
                    <SectionHeading
                        title="Agenda"
                        description="Sosialisasi dan bimbingan teknis."
                        link={{
                            label: 'Semua agenda',
                            href: artikelIndex({ query: { type: 'agenda' } })
                                .url,
                        }}
                    />
                    {upcomingAgendas.length > 0 ? (
                        <ul className="mt-6 divide-y divide-[#DBE4EE] border-y border-[#DBE4EE]">
                            {upcomingAgendas.map((agenda) => (
                                <li key={agenda.id}>
                                    <Link
                                        href={artikelShow(agenda.slug)}
                                        className="group flex gap-4 py-4"
                                    >
                                        <span className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-[#EAF3FB] text-[#0B4F8A]">
                                            {agenda.event_day ? (
                                                <>
                                                    <span className="text-2xl leading-none font-extrabold">
                                                        {agenda.event_day}
                                                    </span>
                                                    <span className="mt-1 text-sm leading-none font-bold">
                                                        {agenda.event_month}
                                                    </span>
                                                </>
                                            ) : (
                                                <CalendarDays
                                                    className="size-7"
                                                    aria-hidden="true"
                                                />
                                            )}
                                        </span>
                                        <span className="min-w-0">
                                            <span className="line-clamp-3 text-base leading-snug font-bold text-[#0B2A52] group-hover:underline">
                                                {agenda.title}
                                            </span>
                                            {agenda.location && (
                                                <span className="mt-1 block truncate text-base text-slate-600">
                                                    {agenda.location}
                                                </span>
                                            )}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="portal-card mt-6 p-8 text-center text-base text-slate-600">
                            Belum ada agenda terjadwal.
                        </p>
                    )}
                </div>
            </section>

            {/* Bantuan */}
            <section className={`${sectionClass} pt-16`}>
                <div className="portal-hero flex flex-col justify-between gap-6 rounded-3xl p-7 text-white sm:p-10 lg:flex-row lg:items-center">
                    <div>
                        <h2 className="text-2xl font-extrabold sm:text-3xl">
                            Butuh bantuan?
                        </h2>
                        <p className="mt-2 max-w-xl text-lg text-white/90">
                            Hubungi {k3hub.contact.call_center_label} atau baca
                            panduan penggunaan. {k3hub.contact.service_hours}.
                        </p>
                    </div>
                    <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <a
                            href={`tel:${k3hub.contact.call_center}`}
                            className="inline-flex min-h-[56px] items-center justify-center gap-3 rounded-xl bg-white px-6 text-xl font-extrabold text-[#0B2A52] hover:bg-[#EAF3FB]"
                        >
                            <Phone className="size-6" aria-hidden="true" />
                            {k3hub.contact.call_center}
                        </a>
                        {[
                            { label: 'Kirim pesan', href: hubungiKami() },
                            { label: 'Panduan', href: bantuan() },
                            { label: 'FAQ', href: faq() },
                        ].map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="inline-flex min-h-[56px] items-center justify-center rounded-xl border border-white/60 px-5 text-base font-bold text-white hover:bg-white/15"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
