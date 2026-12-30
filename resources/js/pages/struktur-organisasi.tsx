import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Building2,
    ChevronDown,
    ChevronUp,
    Landmark,
    Layers,
    MapPin,
    Network,
    Search,
    ShieldCheck,
    X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { FadeInSection } from '@/components/fade-in-section';
import { tentang } from '@/routes';
import type { K3HubShared } from '@/types';

type LeadershipItem = {
    code: string;
    title: string;
    role: string;
    description: string;
};

type SecretariatItem = {
    code: string;
    title: string;
    category: string;
    description: string;
};

type DirectorateGeneralItem = {
    code: string;
    title: string;
    shortTitle: string;
    category: string;
    isK3Focus: boolean;
    description: string;
    k3Scope: string[];
    uptList: string[];
};

type SupportingUnitItem = {
    code: string;
    title: string;
    category: string;
    description: string;
    items: string[];
};

type Props = {
    regulationBasis: string;
    leadership: LeadershipItem[];
    secretariatAndInspection: SecretariatItem[];
    directoratesGeneral: DirectorateGeneralItem[];
    supportingUnits: SupportingUnitItem[];
};

type UnitFilter = 'all' | 'pimpinan' | 'ditjen' | 'pendukung';

export default function StrukturOrganisasi({
    regulationBasis,
    leadership,
    secretariatAndInspection,
    directoratesGeneral,
    supportingUnits,
}: Props) {
    const { k3hub } = usePage<{ k3hub: K3HubShared }>().props;
    const [activeFilter, setActiveFilter] = useState<UnitFilter>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [k3Expanded, setK3Expanded] = useState(true);

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const matchesQuery = useMemo(
        () =>
            (fields: (string | string[])[]): boolean => {
                if (!normalizedQuery) {
                    return true;
                }

                return fields.some((field) => {
                    if (Array.isArray(field)) {
                        return field.some((item) =>
                            item.toLowerCase().includes(normalizedQuery),
                        );
                    }
                    return field.toLowerCase().includes(normalizedQuery);
                });
            },
        [normalizedQuery],
    );

    const filteredLeadership = leadership.filter((item) =>
        matchesQuery([item.code, item.title, item.role, item.description]),
    );
    const filteredSecretariat = secretariatAndInspection.filter((item) =>
        matchesQuery([item.code, item.title, item.category, item.description]),
    );
    const filteredDitjen = directoratesGeneral.filter((item) =>
        matchesQuery([
            item.code,
            item.title,
            item.shortTitle,
            item.description,
            item.k3Scope,
            item.uptList,
        ]),
    );
    const filteredSupporting = supportingUnits.filter((item) =>
        matchesQuery([
            item.code,
            item.title,
            item.category,
            item.description,
            item.items,
        ]),
    );

    const showLeadership =
        activeFilter === 'all' || activeFilter === 'pimpinan';
    const showDitjen = activeFilter === 'all' || activeFilter === 'ditjen';
    const showSupporting =
        activeFilter === 'all' || activeFilter === 'pendukung';

    const hasAnyResults =
        (showLeadership &&
            (filteredLeadership.length > 0 ||
                filteredSecretariat.length > 0)) ||
        (showDitjen && filteredDitjen.length > 0) ||
        (showSupporting && filteredSupporting.length > 0);

    return (
        <>
            <Head title="Struktur Organisasi Kementerian Ketenagakerjaan RI" />

            {/* HERO */}
            <section className="portal-hero relative overflow-hidden py-10 text-slate-100 sm:py-14">
                <FadeInSection
                    as="div"
                    immediate
                    className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
                >
                    <div>
                        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                            <div className="max-w-3xl">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#0C6C41]/25 px-3.5 py-1 text-xs font-bold text-emerald-200">
                                    <Network className="size-3.5" /> Susunan
                                    Kelembagaan Resmi
                                </span>
                                <h1 className="mt-4 font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-slate-100 sm:text-4xl">
                                    Struktur Organisasi {k3hub.ministry}
                                </h1>
                                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                                    {regulationBasis}. Menampilkan susunan unit
                                    kerja dan unsur pelaksana tingkat
                                    kementerian secara kelembagaan.
                                </p>
                            </div>

                            <Link
                                href={tentang()}
                                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-slate-100 transition hover:bg-white/20"
                            >
                                Profil &amp; Mandat Kemnaker
                                <ArrowRight className="size-3.5" />
                            </Link>
                        </div>

                        <div className="mt-6 grid gap-3 sm:grid-cols-3">
                            <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3">
                                <p className="text-xs text-slate-300">
                                    Unsur Pelaksana Utama
                                </p>
                                <p className="mt-0.5 font-heading text-xl font-extrabold text-slate-100">
                                    {directoratesGeneral.length} Direktorat
                                    Jenderal
                                </p>
                            </div>
                            <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3">
                                <p className="text-xs text-slate-300">
                                    Pembantu &amp; Pengawasan Internal
                                </p>
                                <p className="mt-0.5 font-heading text-xl font-extrabold text-emerald-300">
                                    Setjen &amp; Itjen
                                </p>
                            </div>
                            <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3">
                                <p className="text-xs text-slate-300">
                                    Pengampu Kebijakan K3
                                </p>
                                <p className="mt-0.5 font-heading text-xl font-extrabold text-amber-300">
                                    Ditjen Binwasnaker &amp; K3
                                </p>
                            </div>
                        </div>
                    </div>
                </FadeInSection>
            </section>

            {/* MAIN CONTENT */}
            <div className="pb-8">
                <div className="mx-auto max-w-7xl space-y-10 px-4 pt-10 sm:px-6 lg:px-8">
                    {/* Filter & Search Bar */}
                    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#D6DFE9] bg-white p-4 shadow-2xs lg:flex-row lg:items-center">
                        <div
                            role="tablist"
                            aria-label="Saring unsur organisasi kementerian"
                            className="flex flex-wrap items-center gap-1.5"
                        >
                            {(
                                [
                                    { id: 'all', label: 'Semua Unsur' },
                                    {
                                        id: 'pimpinan',
                                        label: 'Pimpinan & Setjen/Itjen',
                                    },
                                    {
                                        id: 'ditjen',
                                        label: 'Direktorat Jenderal',
                                    },
                                    {
                                        id: 'pendukung',
                                        label: 'Unsur Pendukung',
                                    },
                                ] as const
                            ).map((tab) => {
                                const isActive = activeFilter === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => setActiveFilter(tab.id)}
                                        className={`min-h-[48px] cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition focus-visible:ring-2 focus-visible:ring-[#0C6C41] focus-visible:outline-none ${
                                            isActive
                                                ? 'bg-[#0F2744] text-slate-100 shadow-xs'
                                                : 'bg-[#E9EEF5] text-slate-700 hover:bg-slate-200'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="relative w-full lg:w-80">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-300" />
                            <input
                                type="search"
                                aria-label="Cari unit kerja atau tugas kementerian"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari unit kerja atau Balai K3..."
                                className="h-11 w-full rounded-xl border border-[#D6DFE9] bg-[#F3F5F8] pr-9 pl-10 text-sm text-[#0F172A] placeholder:text-slate-600 focus:border-[#0C6C41] focus:ring-2 focus:ring-[#0C6C41]/25 focus:outline-none"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    aria-label="Hapus pencarian"
                                    onClick={() => setSearchQuery('')}
                                    className="absolute top-1/2 right-2.5 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-600 hover:bg-slate-200"
                                >
                                    <X className="size-3.5" />
                                </button>
                            )}
                        </div>
                    </div>

                    {!hasAnyResults ? (
                        <div
                            role="status"
                            className="rounded-3xl border border-[#D6DFE9] bg-white p-12 text-center"
                        >
                            <Building2 className="mx-auto size-10 text-slate-300" />
                            <h2 className="mt-3 font-heading text-lg font-bold text-[#0F2744]">
                                Unit kerja tidak ditemukan
                            </h2>
                            <p className="mt-1 text-sm text-slate-600">
                                Tidak ada unsur kementerian yang cocok dengan
                                kata kunci &ldquo;{searchQuery}&rdquo;.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery('');
                                    setActiveFilter('all');
                                }}
                                className="mt-4 inline-flex min-h-[48px] cursor-pointer items-center rounded-full bg-[#0F2744] px-5 py-2 text-xs font-bold text-slate-100 hover:bg-[#0C6C41]"
                            >
                                Tampilkan Semua Unsur
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {/* TIER 1 & 2: PIMPINAN + SETJEN / ITJEN */}
                            {showLeadership &&
                                (filteredLeadership.length > 0 ||
                                    filteredSecretariat.length > 0) && (
                                    <FadeInSection className="space-y-5">
                                        {filteredLeadership.length > 0 && (
                                            <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
                                                {filteredLeadership.map(
                                                    (item, index) => (
                                                        <div
                                                            key={item.code}
                                                            className={`rounded-2xl border p-5 shadow-sm ${
                                                                index === 0
                                                                    ? 'portal-hero border-[#0F2744] text-slate-100'
                                                                    : 'border-[#D6DFE9] bg-white text-[#0B1F3A]'
                                                            }`}
                                                        >
                                                            <span
                                                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                                                    index === 0
                                                                        ? 'bg-emerald-500/20 text-emerald-200'
                                                                        : 'bg-[#E9EEF5] text-[#0F2744]'
                                                                }`}
                                                            >
                                                                <Landmark className="size-3" />{' '}
                                                                {item.role}
                                                            </span>
                                                            <h2 className="mt-3 font-heading text-lg font-extrabold">
                                                                {item.title}
                                                            </h2>
                                                            <p
                                                                className={`mt-1.5 text-xs leading-relaxed ${
                                                                    index === 0
                                                                        ? 'text-slate-300'
                                                                        : 'text-slate-600'
                                                                }`}
                                                            >
                                                                {
                                                                    item.description
                                                                }
                                                            </p>
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        )}

                                        {/* Connector line on desktop */}
                                        {activeFilter === 'all' &&
                                            filteredLeadership.length > 0 &&
                                            filteredSecretariat.length > 0 && (
                                                <div
                                                    aria-hidden="true"
                                                    className="mx-auto hidden h-6 w-0.5 bg-[#CBD5E1] lg:block"
                                                />
                                            )}

                                        {filteredSecretariat.length > 0 && (
                                            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
                                                {filteredSecretariat.map(
                                                    (item) => (
                                                        <div
                                                            key={item.code}
                                                            className="rounded-2xl border border-[#D6DFE9] bg-white p-5 shadow-2xs"
                                                        >
                                                            <div className="flex items-center justify-between gap-2">
                                                                <span className="rounded-full bg-[#E9EEF5] px-2.5 py-0.5 text-xs font-bold text-[#0F2744]">
                                                                    {
                                                                        item.category
                                                                    }
                                                                </span>
                                                                <span className="font-mono text-xs font-bold text-slate-600">
                                                                    {item.code}
                                                                </span>
                                                            </div>
                                                            <h3 className="mt-3 font-heading text-base font-extrabold text-[#0B1F3A]">
                                                                {item.title}
                                                            </h3>
                                                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                                                {
                                                                    item.description
                                                                }
                                                            </p>
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        )}
                                    </FadeInSection>
                                )}

                            {/* TIER 3: 4 DIREKTORAT JENDERAL */}
                            {showDitjen && filteredDitjen.length > 0 && (
                                <FadeInSection className="space-y-4">
                                    <div className="flex items-center justify-between border-t border-[#D6DFE9] pt-8">
                                        <div>
                                            <span className="text-xs font-bold text-[#0C6C41]">
                                                Unsur Pelaksana Utama (Eselon I)
                                            </span>
                                            <h2 className="mt-1 font-heading text-xl font-extrabold text-[#0B1F3A]">
                                                Direktorat Jenderal
                                            </h2>
                                        </div>
                                    </div>

                                    <div className="grid gap-5 lg:grid-cols-2">
                                        {filteredDitjen.map((ditjen) => (
                                            <div
                                                key={ditjen.code}
                                                className={`flex flex-col justify-between rounded-2xl border p-6 shadow-2xs transition ${
                                                    ditjen.isK3Focus
                                                        ? 'border-[#0C6C41]/60 bg-white ring-1 ring-[#0C6C41]/20 lg:col-span-2'
                                                        : 'border-[#D6DFE9] bg-white'
                                                }`}
                                            >
                                                <div>
                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                        <span
                                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                                                                ditjen.isK3Focus
                                                                    ? 'bg-[#0C6C41] text-slate-100'
                                                                    : 'bg-[#E9EEF5] text-[#0F2744]'
                                                            }`}
                                                        >
                                                            {ditjen.isK3Focus && (
                                                                <ShieldCheck className="size-3.5" />
                                                            )}
                                                            {ditjen.category}
                                                        </span>
                                                        <span className="font-mono text-xs font-bold text-slate-600">
                                                            {ditjen.code}
                                                        </span>
                                                    </div>

                                                    <h3 className="mt-3 font-heading text-lg font-extrabold text-[#0B1F3A]">
                                                        {ditjen.title}
                                                    </h3>
                                                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                                                        {ditjen.description}
                                                    </p>
                                                </div>

                                                {ditjen.isK3Focus && (
                                                    <div className="mt-5 border-t border-[#D6DFE9] pt-4">
                                                        <button
                                                            type="button"
                                                            aria-expanded={
                                                                k3Expanded
                                                            }
                                                            onClick={() =>
                                                                setK3Expanded(
                                                                    (prev) =>
                                                                        !prev,
                                                                )
                                                            }
                                                            className="flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-xl bg-[#E9EEF5]/80 px-4 py-2.5 text-left text-xs font-bold text-[#0F2744] transition hover:bg-[#E9EEF5] focus-visible:ring-2 focus-visible:ring-[#0C6C41] focus-visible:outline-none"
                                                        >
                                                            <span>
                                                                Rincian Fungsi
                                                                Pengawasan &amp;
                                                                UPTP Balai K3
                                                            </span>
                                                            {k3Expanded ? (
                                                                <ChevronUp className="size-4 shrink-0" />
                                                            ) : (
                                                                <ChevronDown className="size-4 shrink-0" />
                                                            )}
                                                        </button>

                                                        {k3Expanded && (
                                                            <div className="mt-4 grid gap-6 md:grid-cols-12">
                                                                <div className="md:col-span-7">
                                                                    <p className="text-xs font-bold text-[#0C6C41]">
                                                                        Lingkup
                                                                        Fungsi
                                                                        Utama
                                                                    </p>
                                                                    <ul className="mt-2.5 space-y-2 text-xs text-slate-700">
                                                                        {ditjen.k3Scope.map(
                                                                            (
                                                                                scope,
                                                                            ) => (
                                                                                <li
                                                                                    key={
                                                                                        scope
                                                                                    }
                                                                                    className="flex items-start gap-2"
                                                                                >
                                                                                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#0C6C41]" />
                                                                                    <span>
                                                                                        {
                                                                                            scope
                                                                                        }
                                                                                    </span>
                                                                                </li>
                                                                            ),
                                                                        )}
                                                                    </ul>
                                                                </div>

                                                                <div className="md:col-span-5">
                                                                    <p className="text-xs font-bold text-[#D97706]">
                                                                        UPTP
                                                                        Balai K3
                                                                        Regional
                                                                    </p>
                                                                    <div className="mt-2.5 flex flex-wrap gap-2">
                                                                        {ditjen.uptList.map(
                                                                            (
                                                                                upt,
                                                                            ) => (
                                                                                <span
                                                                                    key={
                                                                                        upt
                                                                                    }
                                                                                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#D6DFE9] bg-[#F3F5F8] px-3 py-1.5 text-xs font-semibold text-[#0F2744]"
                                                                                >
                                                                                    <MapPin className="size-3.5 text-[#0C6C41]" />
                                                                                    {
                                                                                        upt
                                                                                    }
                                                                                </span>
                                                                            ),
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </FadeInSection>
                            )}

                            {/* TIER 4: UNSUR PENDUKUNG */}
                            {showSupporting &&
                                filteredSupporting.length > 0 && (
                                    <FadeInSection className="space-y-4">
                                        <div className="border-t border-[#D6DFE9] pt-8">
                                            <span className="text-xs font-bold text-[#0C6C41]">
                                                Badan, Staf Ahli &amp; Pusat
                                            </span>
                                            <h2 className="mt-1 font-heading text-xl font-extrabold text-[#0B1F3A]">
                                                Unsur Pendukung &amp; Penunjang
                                            </h2>
                                        </div>

                                        <div className="grid gap-5 md:grid-cols-3">
                                            {filteredSupporting.map((unit) => (
                                                <div
                                                    key={unit.code}
                                                    className="flex flex-col justify-between rounded-2xl border border-[#D6DFE9] bg-white p-5 shadow-2xs"
                                                >
                                                    <div>
                                                        <div className="flex items-center justify-between gap-2">
                                                            <span className="inline-flex items-center gap-1 rounded-full bg-[#E9EEF5] px-2.5 py-0.5 text-xs font-bold text-[#0F2744]">
                                                                <Layers className="size-3" />{' '}
                                                                {unit.category}
                                                            </span>
                                                        </div>
                                                        <h3 className="mt-3 font-heading text-base font-extrabold text-[#0B1F3A]">
                                                            {unit.title}
                                                        </h3>
                                                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                                            {unit.description}
                                                        </p>
                                                    </div>

                                                    {unit.items.length > 0 && (
                                                        <ul className="mt-4 space-y-1.5 border-t border-[#D6DFE9] pt-3 text-xs text-slate-700">
                                                            {unit.items.map(
                                                                (sub) => (
                                                                    <li
                                                                        key={
                                                                            sub
                                                                        }
                                                                        className="flex items-start gap-2"
                                                                    >
                                                                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#0F2744]/60" />
                                                                        <span>
                                                                            {
                                                                                sub
                                                                            }
                                                                        </span>
                                                                    </li>
                                                                ),
                                                            )}
                                                        </ul>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </FadeInSection>
                                )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
