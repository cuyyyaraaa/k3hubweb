import { Head, Link, usePage } from '@inertiajs/react';
import {
    Activity,
    ArrowRight,
    Building2,
    Compass,
    ExternalLink,
    FileCheck2,
    FileText,
    Flame,
    FlaskConical,
    HeartPulse,
    HelpCircle,
    Landmark,
    LifeBuoy,
    Mail,
    MapPin,
    Network,
    Phone,
    ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { FadeInSection } from '@/components/fade-in-section';
import { bantuan, faq, hubungiKami, strukturOrganisasi } from '@/routes';
import { index as regulasiIndex } from '@/routes/regulasi';
import type { K3HubShared } from '@/types';

type BidangItem = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    children: string[];
};

const bidangIconMap: Record<string, typeof FileText> = {
    'keselamatan-kerja': Flame,
    'kesehatan-kerja': HeartPulse,
    'higiene-industri-b3': FlaskConical,
    'ergonomi-psikologi-kerja': Activity,
};

const mandatePillars = [
    {
        title: 'Kebijakan & NSPK',
        detail: 'Perumusan norma, standar, prosedur & kriteria pengawasan ketenagakerjaan dan K3.',
        icon: Compass,
    },
    {
        title: 'Pengujian & Supervisi',
        detail: 'Pembinaan pemeriksaan, pengujian K3, laboratorium balai, dan bimbingan teknis.',
        icon: FileCheck2,
    },
    {
        title: 'Promosi Budaya K3',
        detail: 'Pembudayaan K3 nasional, komunikasi informasi edukasi, dan Bulan K3 Nasional.',
        icon: ShieldCheck,
    },
    {
        title: 'Pengendalian Bahaya',
        detail: 'Pemantauan, analisis, dan mitigasi risiko keselamatan dan kesehatan di tempat kerja.',
        icon: Activity,
    },
];

const partnerNetworks = [
    {
        title: 'UPTP Balai K3 Pusat',
        detail: 'BBK3 Jakarta, Medan, Bandung, Samarinda, dan Makassar',
        icon: Landmark,
    },
    {
        title: 'UPTD K3 Provinsi',
        detail: 'Unit pengujian laboratorium Dinas Ketenagakerjaan daerah',
        icon: Network,
    },
    {
        title: 'PJK3 Riksa Uji',
        detail: 'Perusahaan Jasa K3 bidang pemeriksaan & pengujian teknis',
        icon: FileCheck2,
    },
];

export default function Tentang({ bidangList }: { bidangList: BidangItem[] }) {
    const { k3hub } = usePage<{ k3hub: K3HubShared }>().props;
    const [expandedBidangIds, setExpandedBidangIds] = useState<number[]>([]);

    const toggleBidangExpand = (id: number) => {
        setExpandedBidangIds((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id],
        );
    };

    const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(`Kementerian Ketenagakerjaan RI, ${k3hub.contact.address}`)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

    return (
        <>
            <Head title="Tentang Kami — Kementerian Ketenagakerjaan RI" />

            {/* HERO: Compact Institutional Navy Header */}
            <section className="portal-hero relative overflow-hidden py-10 text-slate-100 sm:py-14">
                <FadeInSection
                    as="div"
                    immediate
                    className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
                >
                    <div>
                        <div className="grid items-center gap-8 lg:grid-cols-12">
                            <div className="lg:col-span-8">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#0C6C41]/25 px-3.5 py-1 text-xs font-bold text-emerald-200">
                                    <ShieldCheck className="size-3.5" /> Portal
                                    Resmi K3 Nasional &bull; Permenaker No.
                                    14/2026
                                </span>
                                <h1 className="mt-4 font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-slate-100 sm:text-4xl">
                                    {k3hub.ministry}
                                </h1>
                                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                                    <strong>K3 Hub</strong> merupakan portal
                                    informasi, repositori regulasi dan standar
                                    teknis K3, serta pengembangan ekosistem
                                    informasi <strong>TemanK3</strong> untuk
                                    mewujudkan lingkungan kerja yang selamat,
                                    sehat, dan produktif di seluruh Indonesia.
                                </p>
                            </div>

                            <div className="lg:col-span-4">
                                <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-5">
                                    <div className="flex items-center gap-3.5">
                                        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white p-2">
                                            <img
                                                src="/images/logo-k3.png"
                                                alt="Logo K3 Nasional"
                                                className="size-full object-contain"
                                            />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs font-bold text-emerald-300">
                                                Portal Informasi K3
                                            </p>
                                            <p className="font-heading text-lg font-extrabold text-slate-100">
                                                {k3hub.brand}
                                            </p>
                                            <p className="truncate text-xs text-slate-300">
                                                Ekosistem TemanK3 Kemnaker
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/15 pt-4 text-center">
                                        <div className="rounded-xl bg-white/[0.06] px-2 py-2">
                                            <p className="font-heading text-lg font-extrabold text-slate-100">
                                                {bidangList.length}
                                            </p>
                                            <p className="text-xs text-slate-300">
                                                Bidang K3
                                            </p>
                                        </div>
                                        <div className="rounded-xl bg-white/[0.06] px-2 py-2">
                                            <p className="font-heading text-lg font-extrabold text-emerald-300">
                                                5
                                            </p>
                                            <p className="text-xs text-slate-300">
                                                UPTP Balai
                                            </p>
                                        </div>
                                        <div className="rounded-xl bg-white/[0.06] px-2 py-2">
                                            <p className="font-heading text-lg font-extrabold text-amber-300">
                                                {k3hub.contact.call_center}
                                            </p>
                                            <p className="text-xs text-slate-300">
                                                Halo Kemnaker
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </FadeInSection>
            </section>

            {/* MAIN CONTENT (Soft Alabaster Canvas) */}
            <div className="pb-8">
                <div className="mx-auto max-w-7xl space-y-12 px-4 pt-12 sm:px-6 lg:px-8">
                    {/* SECTION 1: MANDAT & JEJARING NASIONAL */}
                    <FadeInSection>
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                            <div>
                                <span className="text-xs font-bold text-[#0C6C41]">
                                    Mandat &amp; Tata Kelola
                                </span>
                                <h2 className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-[#0B1F3A]">
                                    Pengawasan Ketenagakerjaan &amp; K3 Nasional
                                </h2>
                            </div>
                            <p className="text-xs font-medium text-slate-600">
                                Permenaker Nomor 14 Tahun 2026 tentang SOTK
                                Kemnaker
                            </p>
                        </div>

                        {/* 4 Concise Mandate Cards */}
                        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {mandatePillars.map((pillar) => {
                                const Icon = pillar.icon;
                                return (
                                    <div
                                        key={pillar.title}
                                        className="rounded-2xl border border-[#D6DFE9] bg-white p-5 shadow-2xs"
                                    >
                                        <div className="flex size-10 items-center justify-center rounded-xl bg-[#0F2744]/10 text-[#0F2744]">
                                            <Icon className="size-5" />
                                        </div>
                                        <h3 className="mt-3.5 font-heading text-sm font-bold text-[#0B1F3A]">
                                            {pillar.title}
                                        </h3>
                                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                            {pillar.detail}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        {/* 3 Concise Network Partner Cards */}
                        <div className="mt-4 grid gap-4 md:grid-cols-3">
                            {partnerNetworks.map((partner) => {
                                const Icon = partner.icon;
                                return (
                                    <div
                                        key={partner.title}
                                        className="flex items-start gap-3.5 rounded-2xl border border-[#D6DFE9] bg-[#E9EEF5]/70 p-4"
                                    >
                                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#0C6C41] shadow-2xs">
                                            <Icon className="size-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-heading text-xs font-bold text-[#0B1F3A]">
                                                {partner.title}
                                            </h3>
                                            <p className="mt-0.5 text-xs text-slate-600">
                                                {partner.detail}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </FadeInSection>

                    {/* SECTION 2: BIDANG SUBSTANSI K3 & STRUKTUR KEMENTERIAN */}
                    <FadeInSection>
                        <div className="flex flex-col justify-between gap-4 border-t border-[#D6DFE9] pt-10 lg:flex-row lg:items-end">
                            <div>
                                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C6C41]">
                                    <Building2 className="size-3.5" /> Ruang
                                    Lingkup Substansi K3
                                </span>
                                <h2 className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-[#0B1F3A]">
                                    {bidangList.length} Bidang Substansi K3
                                    Nasional
                                </h2>
                            </div>

                            <Link
                                href={strukturOrganisasi()}
                                className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0C6C41] px-4 py-2.5 text-xs font-bold text-slate-100 shadow-xs transition hover:bg-[#095633]"
                            >
                                <Network className="size-3.5" />
                                Lihat Struktur Organisasi Kementerian
                                <ArrowRight className="size-3.5" />
                            </Link>
                        </div>

                        {/* Ministry Structure Callout Bar */}
                        <Link
                            href={strukturOrganisasi()}
                            className="group portal-hero mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-[#0F2744]/20 p-5 text-slate-100 shadow-sm transition hover:brightness-110 sm:flex-row sm:items-center"
                        >
                            <div className="flex items-center gap-3.5">
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-amber-300">
                                    <Landmark className="size-5" />
                                </div>
                                <div className="min-w-0">
                                    <span className="text-xs font-bold text-emerald-300">
                                        Struktur Kelembagaan Resmi
                                    </span>
                                    <p className="font-heading text-sm font-extrabold text-slate-100 sm:text-base">
                                        Struktur Organisasi {k3hub.ministry}
                                    </p>
                                    <p className="mt-0.5 text-xs text-slate-300">
                                        Susunan unit Eselon I &amp; II termasuk
                                        Ditjen Binwasnaker &amp; K3 sesuai
                                        Permenaker No. 14 Tahun 2026.
                                    </p>
                                </div>
                            </div>
                            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-slate-100 transition group-hover:bg-white/20">
                                Buka Bagan Kementerian
                                <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                            </span>
                        </Link>

                        {/* 4 Bidang Cards Grid */}
                        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                            {bidangList.map((bidang) => {
                                const Icon =
                                    bidangIconMap[bidang.slug] ?? FileText;
                                const isExpanded = expandedBidangIds.includes(
                                    bidang.id,
                                );
                                const visibleChildren = isExpanded
                                    ? bidang.children
                                    : bidang.children.slice(0, 3);
                                const remainingCount =
                                    bidang.children.length - 3;

                                return (
                                    <div
                                        key={bidang.id}
                                        className="group flex flex-col justify-between rounded-2xl border border-[#D6DFE9] bg-white p-5 shadow-2xs transition hover:border-[#0C6C41]/60"
                                    >
                                        <div>
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex size-11 items-center justify-center rounded-xl bg-[#0F2744]/10 text-[#0F2744] transition-colors group-hover:bg-[#0C6C41] group-hover:text-slate-100">
                                                    <Icon className="size-5" />
                                                </div>
                                                <span className="rounded-full border border-[#0C6C41]/25 bg-[#0C6C41]/10 px-2.5 py-0.5 text-xs font-bold text-[#0C6C41]">
                                                    Bidang K3
                                                </span>
                                            </div>

                                            <h3 className="mt-4 font-heading text-base font-extrabold text-[#0B1F3A]">
                                                {bidang.name}
                                            </h3>

                                            {bidang.description && (
                                                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                                                    {bidang.description}
                                                </p>
                                            )}

                                            {bidang.children.length > 0 && (
                                                <div className="mt-3.5 flex flex-wrap gap-1.5">
                                                    {visibleChildren.map(
                                                        (sub) => (
                                                            <span
                                                                key={sub}
                                                                className="rounded-full border border-[#D6DFE9] bg-[#F3F5F8] px-2.5 py-0.5 text-xs font-medium text-slate-700"
                                                            >
                                                                {sub}
                                                            </span>
                                                        ),
                                                    )}
                                                    {remainingCount > 0 && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                toggleBidangExpand(
                                                                    bidang.id,
                                                                )
                                                            }
                                                            className="cursor-pointer rounded-full border border-[#0C6C41]/25 bg-[#0C6C41]/10 px-2.5 py-0.5 text-xs font-bold text-[#0C6C41] transition hover:bg-[#0C6C41]/20"
                                                        >
                                                            {isExpanded
                                                                ? 'Tutup'
                                                                : `+${remainingCount}`}
                                                        </button>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mt-5 flex items-center justify-end border-t border-[#D6DFE9] pt-3.5">
                                            <Link
                                                href={`${regulasiIndex().url}?category=${bidang.slug}`}
                                                className="inline-flex items-center gap-1 text-xs font-bold text-[#0C6C41] hover:underline"
                                            >
                                                Jelajahi Dokumen{' '}
                                                <ArrowRight className="size-3.5" />
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </FadeInSection>

                    {/* SECTION 3: PETA LOKASI, KONTAK RESMI & PUSAT BANTUAN */}
                    <FadeInSection className="grid gap-6 border-t border-[#D6DFE9] pt-10 lg:grid-cols-12">
                        {/* Left 7 Cols: Embedded Interactive Map */}
                        <div className="flex flex-col overflow-hidden rounded-3xl border border-[#D6DFE9] bg-white shadow-2xs lg:col-span-7">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6DFE9] px-5 py-4">
                                <div className="flex items-center gap-2.5">
                                    <span className="flex size-9 items-center justify-center rounded-xl bg-[#0F2744] text-amber-300">
                                        <MapPin className="size-4" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-bold text-[#0C6C41]">
                                            Lokasi Kantor Pusat
                                        </p>
                                        <h2 className="font-heading text-sm font-extrabold text-[#0B1F3A] sm:text-base">
                                            {k3hub.contact.maps_embed_label}
                                        </h2>
                                    </div>
                                </div>

                                <a
                                    href={k3hub.contact.maps_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 rounded-full border border-[#D6DFE9] bg-[#E9EEF5] px-3 py-1.5 text-xs font-bold text-[#0F2744] transition hover:bg-[#0F2744] hover:text-slate-100"
                                >
                                    Buka Maps
                                    <ExternalLink className="size-3" />
                                </a>
                            </div>

                            <div className="relative flex-1 bg-[#E9EEF5]">
                                <iframe
                                    title="Peta Lokasi Kementerian Ketenagakerjaan RI"
                                    src={mapEmbedUrl}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="h-80 w-full border-0 sm:h-96 lg:h-full lg:min-h-[360px]"
                                />
                            </div>
                        </div>

                        {/* Right 5 Cols: Contact Info & Quick Portal Links */}
                        <div className="flex flex-col justify-between rounded-3xl border border-[#D6DFE9] bg-white p-6 shadow-2xs lg:col-span-5">
                            <div>
                                <span className="text-xs font-bold text-[#D97706]">
                                    Kontak &amp; Bantuan Kemnaker
                                </span>
                                <h2 className="mt-1 font-heading text-xl font-extrabold text-[#0B1F3A]">
                                    Informasi Kantor &amp; Layanan
                                </h2>

                                <div className="mt-5 divide-y divide-[#D6DFE9] overflow-hidden rounded-2xl border border-[#D6DFE9] bg-[#F3F5F8]">
                                    <div className="flex items-start gap-3.5 p-4">
                                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-[#D97706]">
                                            <MapPin className="size-4" />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-xs font-bold text-slate-600">
                                                Alamat Kantor
                                            </p>
                                            <p className="mt-0.5 text-xs leading-snug font-semibold text-[#0B1F3A] sm:text-sm">
                                                {k3hub.contact.address}
                                            </p>
                                        </div>
                                    </div>

                                    <a
                                        href={`tel:${k3hub.contact.call_center}`}
                                        className="flex items-center gap-3.5 p-4 transition hover:bg-[#E9EEF5]/60"
                                    >
                                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#0C6C41]/12 text-[#0C6C41]">
                                            <Phone className="size-4" />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-bold text-slate-600">
                                                {
                                                    k3hub.contact
                                                        .call_center_label
                                                }{' '}
                                                &bull; Telepon
                                            </p>
                                            <p className="mt-0.5 text-sm font-bold text-[#0B1F3A]">
                                                {k3hub.contact.call_center}{' '}
                                                <span className="font-medium text-slate-600">
                                                    / {k3hub.contact.phone}
                                                </span>
                                            </p>
                                        </div>
                                    </a>

                                    <a
                                        href={`mailto:${k3hub.contact.email}`}
                                        className="flex items-center gap-3.5 p-4 transition hover:bg-[#E9EEF5]/60"
                                    >
                                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#0F2744]/10 text-[#0F2744]">
                                            <Mail className="size-4" />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-bold text-slate-600">
                                                Surat Elektronik
                                            </p>
                                            <p className="mt-0.5 truncate text-sm font-bold text-[#0B1F3A]">
                                                {k3hub.contact.email}
                                            </p>
                                        </div>
                                    </a>
                                </div>
                            </div>

                            <div className="mt-6 space-y-2.5">
                                <Link
                                    href={hubungiKami()}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F2744] px-5 py-3 text-xs font-bold text-slate-100 shadow-xs transition hover:bg-[#0C6C41] sm:text-sm"
                                >
                                    <Mail className="size-4 text-amber-300" />
                                    Kirim Pesan ke Hubungi Kami
                                    <ArrowRight className="size-3.5 opacity-80" />
                                </Link>

                                <div className="grid grid-cols-2 gap-2.5">
                                    <Link
                                        href={bantuan()}
                                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D6DFE9] bg-[#E9EEF5] px-4 py-2.5 text-xs font-bold text-[#0F2744] transition hover:border-[#0C6C41]/50 hover:text-[#0C6C41]"
                                    >
                                        <LifeBuoy className="size-3.5" />
                                        Panduan Sistem
                                    </Link>
                                    <Link
                                        href={faq()}
                                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D6DFE9] bg-[#E9EEF5] px-4 py-2.5 text-xs font-bold text-[#0F2744] transition hover:border-[#0C6C41]/50 hover:text-[#0C6C41]"
                                    >
                                        <HelpCircle className="size-3.5" />
                                        Lihat FAQ
                                    </Link>
                                </div>

                                <div className="grid grid-cols-2 gap-2.5">
                                    <a
                                        href={k3hub.externalLinks.temank3.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0C6C41]/25 bg-[#0C6C41]/10 px-4 py-2.5 text-xs font-bold text-[#0C6C41] transition hover:bg-[#0C6C41]/20"
                                    >
                                        Portal TemanK3
                                        <ExternalLink className="size-3.5" />
                                    </a>
                                    <a
                                        href={k3hub.externalLinks.bsn_sni.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0C6C41]/25 bg-[#0C6C41]/10 px-4 py-2.5 text-xs font-bold text-[#0C6C41] transition hover:bg-[#0C6C41]/20"
                                    >
                                        Portal SNI BSN
                                        <ExternalLink className="size-3.5" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </FadeInSection>
                </div>
            </div>
        </>
    );
}
