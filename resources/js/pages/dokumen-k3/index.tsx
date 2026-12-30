import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowRight,
    Award,
    BookOpenCheck,
    ExternalLink,
    FileText,
    Filter,
    Lock,
    RotateCcw,
    Scale,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { FadeInSection } from '@/components/fade-in-section';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import { home } from '@/routes';
import { index as regulasiIndex } from '@/routes/regulasi';
import { index as skkniIndex } from '@/routes/skkni';
import { index as sniIndex } from '@/routes/sni';
import type { OptionItem, Paginated } from '@/types';

type CategoryFilterItem = {
    id: number;
    name: string;
    slug: string;
    children: { id: number; name: string; slug: string }[];
};

type DocumentRow = {
    id: number;
    catalog_key: string;
    title: string;
    slug: string;
    detail_url: string;
    document_number: string | null;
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
    tags: { name: string; slug: string }[];
    published_at: string | null;
};

type CatalogMeta = {
    key: string;
    title: string;
    short_label: string;
    eyebrow: string;
    subtitle: string;
    index_url: string;
};

type Props = {
    catalog: CatalogMeta;
    documents: Paginated<DocumentRow>;
    categories: CategoryFilterItem[];
    years: number[];
    tags: { id: number; name: string; slug: string }[];
    legalStatuses: OptionItem[];
    canViewInternal: boolean;
    filters: {
        q: string;
        category: string;
        year: string;
        legal_status: string;
        access: string;
        tag: string;
        sort: string;
    };
};

export default function K3DocumentCatalogIndex({
    catalog,
    documents,
    categories,
    years,
    tags,
    legalStatuses,
    canViewInternal,
    filters,
}: Props) {
    const [q, setQ] = useState(filters.q);
    const [filterOpen, setFilterOpen] = useState(false);

    const applyFilter = (patch: Partial<Props['filters']>) => {
        const next = { ...filters, ...patch };
        const cleanParams: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v) {
                cleanParams[k] = v;
            }
        });

        router.get(catalog.index_url, cleanParams, {
            preserveState: true,
            preserveScroll: false,
        });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    const resetFilters = () => {
        setQ('');
        router.get(catalog.index_url);
    };

    const hasActiveFilters = Boolean(
        filters.q ||
        filters.category ||
        filters.year ||
        filters.legal_status ||
        filters.access ||
        filters.tag,
    );

    const siblingTabs = [
        {
            key: 'regulasi',
            label: 'Regulasi K3',
            href: regulasiIndex(),
            icon: Scale,
        },
        {
            key: 'sni',
            label: 'Daftar SNI',
            href: sniIndex(),
            icon: BookOpenCheck,
        },
        {
            key: 'skkni',
            label: 'Daftar SKKNI',
            href: skkniIndex(),
            icon: Award,
        },
    ];

    return (
        <>
            <Head title={catalog.title} />

            {/* Sub-header Navy */}
            <section className="portal-hero py-10 text-slate-100 sm:py-14">
                <FadeInSection
                    as="div"
                    immediate
                    className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
                >
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-3 flex flex-wrap items-center gap-2 text-xs text-slate-300"
                    >
                        <Link
                            href={home()}
                            className="transition hover:text-amber-300"
                        >
                            Beranda
                        </Link>
                        <span className="text-white/30">/</span>
                        <span>Informasi &amp; Dokumen K3</span>
                        <span className="text-white/30">/</span>
                        <span className="font-semibold text-amber-300">
                            {catalog.title}
                        </span>
                    </nav>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#0C6C41]/25 px-3 py-1 text-xs font-bold text-emerald-200">
                        {catalog.eyebrow}
                    </span>

                    <h1 className="mt-3 font-heading text-2xl font-extrabold sm:text-3xl">
                        {catalog.title}
                    </h1>
                    <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-300">
                        {catalog.subtitle}
                    </p>

                    {/* Quick Catalog Switcher */}
                    <div className="mt-5 flex flex-wrap gap-2">
                        {siblingTabs.map((tab) => {
                            const active = tab.key === catalog.key;
                            const TabIcon = tab.icon;
                            return (
                                <Link
                                    key={tab.key}
                                    href={tab.href}
                                    className={`inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                                        active
                                            ? 'bg-amber-400 text-[#0B1F3A] shadow-sm'
                                            : 'border border-white/20 bg-white/10 text-slate-100 hover:bg-white/20'
                                    }`}
                                >
                                    <TabIcon className="size-3.5" />
                                    {tab.label}
                                </Link>
                            );
                        })}
                    </div>
                </FadeInSection>
            </section>

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {catalog.key === 'sni' && (
                    <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/90 p-4 sm:flex-row sm:items-center">
                        <div className="text-xs leading-relaxed text-sky-950 sm:text-sm">
                            <strong className="font-bold">
                                Keterangan Hak Cipta Standar Nasional Indonesia
                                (BSN):
                            </strong>{' '}
                            K3 Hub menghimpun metadata dan ringkasan rujukan SNI
                            bidang K3. Dokumen lengkap SNI dapat diakses
                            langsung melalui portal resmi Badan Standardisasi
                            Nasional.
                        </div>
                        <a
                            href="https://akses-sni.bsn.go.id/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0F2744] px-4 py-2 text-xs font-bold text-slate-100 transition hover:bg-[#0C6C41]"
                        >
                            Portal SNI BSN <ExternalLink className="size-3.5" />
                        </a>
                    </div>
                )}

                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Sidebar Filters */}
                    <button
                        type="button"
                        onClick={() => setFilterOpen((prev) => !prev)}
                        aria-expanded={filterOpen}
                        aria-controls="saring-dokumen"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#0B4F8A] px-5 text-sm font-bold text-[#0B4F8A] hover:bg-[#EAF3FB] lg:hidden"
                    >
                        <Filter className="size-5" aria-hidden="true" />
                        {filterOpen ? 'Tutup saringan' : 'Saring dokumen'}
                    </button>
                    <aside
                        id="saring-dokumen"
                        className={`min-w-0 space-y-5 lg:col-span-3 lg:block ${
                            filterOpen ? '' : 'hidden'
                        }`}
                    >
                        <div className="rounded-2xl border border-slate-200/90 bg-white p-5">
                            <div className="flex items-center justify-between">
                                <h2 className="flex items-center gap-2 font-heading text-sm font-bold text-[#0F2744]">
                                    <Filter className="size-4 text-[#0C6C41]" />{' '}
                                    Saring {catalog.short_label}
                                </h2>
                                {hasActiveFilters && (
                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#D97706] hover:underline"
                                    >
                                        <RotateCcw className="size-3" /> Atur
                                        Ulang
                                    </button>
                                )}
                            </div>

                            <div className="mt-4 space-y-4 text-sm">
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-semibold text-slate-600">
                                        Bidang / Kategori
                                    </label>
                                    <K3Select
                                        value={filters.category}
                                        onValueChange={(val) =>
                                            applyFilter({ category: val })
                                        }
                                        emptyOptionLabel="Semua Bidang"
                                        groups={categories.map((cat) => ({
                                            label: cat.name,
                                            options: [
                                                {
                                                    value: cat.slug,
                                                    label: `${cat.name} (Semua)`,
                                                },
                                                ...cat.children.map((sub) => ({
                                                    value: sub.slug,
                                                    label: `• ${sub.name}`,
                                                })),
                                            ],
                                        }))}
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="block text-xs font-semibold text-slate-600">
                                        Tahun Terbit
                                    </label>
                                    <K3Select
                                        value={filters.year}
                                        onValueChange={(val) =>
                                            applyFilter({ year: val })
                                        }
                                        emptyOptionLabel="Semua Tahun"
                                        options={years.map((yr) => ({
                                            value: String(yr),
                                            label: String(yr),
                                        }))}
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="block text-xs font-semibold text-slate-600">
                                        Status Keberlakuan
                                    </label>
                                    <K3Select
                                        value={filters.legal_status}
                                        onValueChange={(val) =>
                                            applyFilter({ legal_status: val })
                                        }
                                        emptyOptionLabel="Semua Status"
                                        options={legalStatuses.map((ls) => ({
                                            value: ls.value,
                                            label: ls.label,
                                        }))}
                                    />
                                </div>

                                {canViewInternal && (
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-slate-600">
                                            Tingkat Akses
                                        </label>
                                        <K3Select
                                            value={filters.access}
                                            onValueChange={(val) =>
                                                applyFilter({ access: val })
                                            }
                                            emptyOptionLabel="Publik & Internal"
                                            options={[
                                                {
                                                    value: 'public',
                                                    label: 'Akses Publik',
                                                },
                                                {
                                                    value: 'internal',
                                                    label: 'Khusus Pegawai (Internal)',
                                                },
                                            ]}
                                        />
                                    </div>
                                )}

                                {tags.length > 0 && (
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600">
                                            Topik Populer
                                        </label>
                                        <div className="mt-2 flex flex-wrap gap-1.5">
                                            {tags.slice(0, 12).map((tag) => (
                                                <button
                                                    key={tag.id}
                                                    type="button"
                                                    onClick={() =>
                                                        applyFilter({
                                                            tag:
                                                                filters.tag ===
                                                                tag.slug
                                                                    ? ''
                                                                    : tag.slug,
                                                        })
                                                    }
                                                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition ${
                                                        filters.tag === tag.slug
                                                            ? 'bg-[#0F2744] text-slate-100'
                                                            : 'bg-[#E9EEF5] text-slate-700 hover:bg-slate-300/70'
                                                    }`}
                                                >
                                                    #{tag.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </aside>

                    {/* Main Document Catalog */}
                    <div className="min-w-0 space-y-5 lg:col-span-9">
                        {/* Search + Sort Bar */}
                        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                            <K3SearchBar
                                value={q}
                                onChange={setQ}
                                onSubmit={handleSearch}
                                onClear={() => {
                                    setQ('');
                                    applyFilter({ q: '' });
                                }}
                                placeholder={`Cari judul atau nomor ${catalog.short_label.toLowerCase()}...`}
                                className="flex-1"
                            />

                            <div className="flex items-center gap-2">
                                <span className="shrink-0 text-xs text-slate-600">
                                    Urutkan:
                                </span>
                                <div className="w-48">
                                    <K3Select
                                        value={filters.sort}
                                        onValueChange={(val) =>
                                            applyFilter({ sort: val })
                                        }
                                        options={[
                                            {
                                                value: 'terbaru',
                                                label: 'Terbaru',
                                            },
                                            {
                                                value: 'populer',
                                                label: 'Paling Sering Diakses',
                                            },
                                            {
                                                value: 'terlama',
                                                label: 'Tahun Terlama',
                                            },
                                        ]}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="text-xs text-slate-600">
                            Menampilkan{' '}
                            <span className="font-semibold text-[#0F2744]">
                                {documents.data.length}
                            </span>{' '}
                            dari{' '}
                            <span className="font-semibold text-[#0F2744]">
                                {documents.total}
                            </span>{' '}
                            {catalog.short_label.toLowerCase()} ditemukan.
                        </div>

                        {/* Result Cards */}
                        <div className="space-y-3.5">
                            {documents.data.map((doc) => (
                                <Link
                                    key={doc.id}
                                    href={doc.detail_url}
                                    className="group block rounded-2xl border border-slate-200/90 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#0C6C41]/50 hover:shadow-md"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="rounded-md bg-[#0F2744]/10 px-2.5 py-0.5 text-xs font-bold text-[#0F2744]">
                                                {doc.type_label}
                                            </span>
                                            <span className="rounded-md bg-[#E9EEF5] px-2.5 py-0.5 text-xs font-medium text-slate-700">
                                                {doc.category.name}
                                            </span>
                                            {doc.is_internal_only && (
                                                <span className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">
                                                    <Lock className="size-3" />{' '}
                                                    Internal
                                                </span>
                                            )}
                                        </div>

                                        <span
                                            className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${
                                                doc.legal_status === 'berlaku'
                                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                                    : doc.legal_status ===
                                                        'dicabut'
                                                      ? 'border-red-200 bg-red-50 text-red-800'
                                                      : 'border-amber-200 bg-amber-50 text-amber-800'
                                            }`}
                                        >
                                            {doc.legal_status_label}
                                        </span>
                                    </div>

                                    {doc.document_number && (
                                        <p className="mt-3 text-xs font-semibold text-[#0C6C41]">
                                            {doc.document_number}{' '}
                                            {doc.year
                                                ? `• Tahun ${doc.year}`
                                                : ''}
                                        </p>
                                    )}
                                    <h2 className="mt-1 font-heading text-base font-bold text-[#0F2744] group-hover:text-[#0C6C41] sm:text-lg">
                                        {doc.title}
                                    </h2>
                                    {doc.abstract && (
                                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                            {doc.abstract}
                                        </p>
                                    )}

                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3 text-xs text-slate-600">
                                        <div className="flex items-center gap-4">
                                            <span>
                                                {doc.view_count} kali dilihat
                                            </span>
                                            {!doc.is_external && (
                                                <span>
                                                    {doc.download_count} kali
                                                    dibuka
                                                </span>
                                            )}
                                        </div>
                                        <span className="inline-flex items-center font-semibold text-[#0F2744] group-hover:text-[#0C6C41]">
                                            Buka Detail {catalog.short_label}{' '}
                                            <ArrowRight className="ml-1 size-3.5 transition group-hover:translate-x-0.5" />
                                        </span>
                                    </div>
                                </Link>
                            ))}

                            {documents.data.length === 0 && (
                                <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                                    <FileText className="mx-auto size-10 text-slate-300" />
                                    <h3 className="mt-3 font-heading text-base font-bold text-[#0F2744]">
                                        Tidak Ada Data yang Cocok
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-600">
                                        Coba ubah kata kunci pencarian atau atur
                                        ulang penyaring kategori di sisi kiri.
                                    </p>
                                    <Button
                                        type="button"
                                        onClick={resetFilters}
                                        variant="outline"
                                        className="mt-4 min-h-[48px] border-slate-300 bg-[#F3F5F8]"
                                    >
                                        Reset Semua Filter
                                    </Button>
                                </div>
                            )}
                        </div>

                        {/* Pagination */}
                        {documents.last_page > 1 && (
                            <div className="flex flex-wrap items-center justify-center gap-1.5 pt-4">
                                {documents.links.map((link, idx) =>
                                    link.url ? (
                                        <Link
                                            key={idx}
                                            href={link.url}
                                            className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                                                link.active
                                                    ? 'bg-[#0F2744] text-slate-100'
                                                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-200'
                                            }`}
                                            dangerouslySetInnerHTML={{
                                                __html: link.label,
                                            }}
                                        />
                                    ) : (
                                        <span
                                            key={idx}
                                            className="inline-flex min-h-[36px] items-center rounded-lg px-3 py-1.5 text-xs text-slate-300"
                                            dangerouslySetInnerHTML={{
                                                __html: link.label,
                                            }}
                                        />
                                    ),
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
