import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowRight,
    Calendar,
    Clock,
    Eye,
    Flame,
    MapPin,
    Newspaper,
    RotateCcw,
    Sparkles,
    TrendingUp,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import { index as artikelIndex, show as artikelShow } from '@/routes/artikel';
import type { OptionItem, Paginated } from '@/types';

type ArticleRow = {
    id: number;
    title: string;
    slug: string;
    type: string;
    type_label: string;
    excerpt: string;
    cover_image_url: string | null;
    event_date: string | null;
    event_day: string | null;
    event_month: string | null;
    location: string | null;
    category: { name: string; slug: string } | null;
    author: string;
    published_at: string | null;
    view_count: number;
    reading_minutes: number;
};

type Props = {
    articles: Paginated<ArticleRow>;
    popularArticles: ArticleRow[];
    upcomingAgendas: ArticleRow[];
    spotlightLessons: ArticleRow[];
    stats: {
        total: number;
        news: number;
        lesson_learned: number;
        agenda: number;
    };
    articleTypes: OptionItem[];
    categories: { id: number; name: string; slug: string }[];
    filters: {
        q: string;
        type: string;
        category: string;
    };
};

function typeAccent(type: string): {
    kicker: string;
    badge: string;
    surface: string;
} {
    switch (type) {
        case 'lesson_learned':
            return {
                kicker: 'text-amber-700',
                badge: 'bg-amber-500/15 text-amber-800 border-amber-300/70',
                surface: 'from-[#0B2A52] via-[#0B4F8A] to-[#0B7253]',
            };
        case 'agenda':
            return {
                kicker: 'text-[#0C6C41]',
                badge: 'bg-[#0C6C41]/12 text-[#0C6C41] border-[#0C6C41]/25',
                surface: 'from-[#0B2A52] via-[#0B4F8A] to-[#0B7253]',
            };
        default:
            return {
                kicker: 'text-[#0C6C41]',
                badge: 'bg-[#0F2744]/10 text-[#0F2744] border-[#0F2744]/20',
                surface: 'from-[#0B2A52] via-[#0B4F8A] to-[#0B7253]',
            };
    }
}

function ArticleVisual({
    article,
    size = 'md',
}: {
    article: ArticleRow;
    size?: 'lg' | 'md' | 'sm';
}) {
    const accent = typeAccent(article.type);

    if (article.cover_image_url) {
        return (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#E9EEF5]">
                <img
                    src={article.cover_image_url}
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
            </div>
        );
    }

    const Icon =
        article.type === 'agenda'
            ? Calendar
            : article.type === 'lesson_learned'
              ? Flame
              : Newspaper;

    return (
        <div
            className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${accent.surface} text-slate-100`}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 1px 1px, rgba(226,232,240,0.25) 1px, transparent 0)',
                    backgroundSize: '18px 18px',
                }}
            />

            <div
                className={`relative z-10 flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-inner ${
                    size === 'lg'
                        ? 'size-16'
                        : size === 'sm'
                          ? 'size-11'
                          : 'size-14'
                }`}
            >
                <Icon
                    className={`text-amber-300/90 ${
                        size === 'lg'
                            ? 'size-8'
                            : size === 'sm'
                              ? 'size-5'
                              : 'size-7'
                    }`}
                />
            </div>
        </div>
    );
}

function EditorialSidebar({
    popularArticles,
    upcomingAgendas,
    onViewAllAgenda,
}: {
    popularArticles: ArticleRow[];
    upcomingAgendas: ArticleRow[];
    onViewAllAgenda: () => void;
}) {
    return (
        <aside className="liquid-glass space-y-8 overflow-hidden rounded-[28px] p-6 sm:p-7">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
            />
            {/* Bloomberg-style Most Read */}
            <div>
                <div className="flex items-center justify-between border-t-2 border-[#0F2744] pt-2.5">
                    <h2 className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F2744]">
                        <TrendingUp className="size-3.5 text-[#0C6C41]" />
                        Terpopuler
                    </h2>
                    <span className="text-xs font-medium text-slate-600">
                        Paling banyak dibaca
                    </span>
                </div>

                {popularArticles.length === 0 ? (
                    <p className="mt-4 text-xs text-slate-600">
                        Belum ada data artikel populer.
                    </p>
                ) : (
                    <ol className="mt-3 divide-y divide-slate-900/[0.06]">
                        {popularArticles.map((item, idx) => (
                            <li
                                key={item.id}
                                className="py-3 first:pt-2 last:pb-0"
                            >
                                <Link
                                    href={artikelShow(item.slug)}
                                    className="group flex items-start gap-3.5"
                                >
                                    <span className="w-7 shrink-0 font-heading text-xl leading-none font-extrabold text-slate-400/70 tabular-nums transition group-hover:text-[#0C6C41]">
                                        {String(idx + 1).padStart(2, '0')}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <span
                                            className={`block text-xs font-bold ${typeAccent(item.type).kicker}`}
                                        >
                                            {item.type_label}
                                        </span>
                                        <h3 className="mt-0.5 line-clamp-2 font-heading text-sm leading-snug font-bold text-[#0F2744] transition group-hover:text-[#0C6C41]">
                                            {item.title}
                                        </h3>
                                        <div className="mt-1.5 flex items-center gap-2.5 text-xs text-slate-600">
                                            <span>{item.published_at}</span>
                                            <span>&bull;</span>
                                            <span className="inline-flex items-center gap-1 tabular-nums">
                                                <Eye className="size-3" />
                                                {item.view_count}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ol>
                )}
            </div>

            {/* Bloomberg-style Upcoming Schedule Rail */}
            <div>
                <div className="flex items-center justify-between border-t-2 border-[#D97706] pt-2.5">
                    <h2 className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F2744]">
                        <Calendar className="size-3.5 text-[#D97706]" />
                        Agenda Mendatang
                    </h2>
                    <button
                        type="button"
                        onClick={onViewAllAgenda}
                        className="cursor-pointer text-xs font-semibold text-[#0C6C41] transition hover:underline"
                    >
                        Semua &rarr;
                    </button>
                </div>

                {upcomingAgendas.length === 0 ? (
                    <p className="mt-4 text-xs text-slate-600">
                        Belum ada agenda pembinaan terjadwal.
                    </p>
                ) : (
                    <div className="mt-3 divide-y divide-slate-900/[0.06]">
                        {upcomingAgendas.map((agenda) => (
                            <Link
                                key={agenda.id}
                                href={artikelShow(agenda.slug)}
                                className="group flex items-start gap-3 py-3 first:pt-2 last:pb-0"
                            >
                                <div className="flex w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-[#0F2744] py-1.5 text-center text-slate-100 shadow-xs transition group-hover:bg-[#0C6C41]">
                                    <span className="text-xs font-bold text-amber-300">
                                        {agenda.event_month ?? 'K3'}
                                    </span>
                                    <span className="font-heading text-base leading-tight font-extrabold tabular-nums">
                                        {agenda.event_day ?? '•'}
                                    </span>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="line-clamp-2 font-heading text-xs leading-snug font-bold text-[#0F2744] transition group-hover:text-[#0C6C41]">
                                        {agenda.title}
                                    </h3>
                                    {agenda.location && (
                                        <p className="mt-1 flex items-start gap-1 text-xs text-slate-600">
                                            <MapPin className="mt-0.5 size-3 shrink-0 text-[#0C6C41]" />
                                            <span className="line-clamp-1">
                                                {agenda.location}
                                            </span>
                                        </p>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </aside>
    );
}

function EditorialStoryRow({ article }: { article: ArticleRow }) {
    const accent = typeAccent(article.type);

    return (
        <article className="py-5 first:pt-5 last:pb-0">
            <Link
                href={artikelShow(article.slug)}
                className="group flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
            >
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className={`font-extrabold ${accent.kicker}`}>
                            {article.type_label}
                        </span>
                        {article.category && (
                            <>
                                <span className="text-slate-300">&bull;</span>
                                <span className="font-semibold text-slate-600">
                                    {article.category.name}
                                </span>
                            </>
                        )}
                    </div>

                    <h3 className="mt-1.5 font-heading text-lg leading-snug font-bold text-[#0F2744] transition group-hover:text-[#0C6C41]">
                        {article.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                        {article.excerpt}
                    </p>

                    {article.type === 'agenda' && article.event_date && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                            <span className="inline-flex items-center gap-1 font-semibold text-[#0F2744]">
                                <Calendar className="size-3.5 text-[#D97706]" />
                                {article.event_date}
                            </span>
                            {article.location && (
                                <span className="inline-flex min-w-0 items-center gap-1 text-slate-600">
                                    <MapPin className="size-3.5 shrink-0 text-[#0C6C41]" />
                                    <span className="truncate">
                                        {agendaLocationShort(article.location)}
                                    </span>
                                </span>
                            )}
                        </div>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
                        <span>{article.published_at}</span>
                        <span>&bull;</span>
                        <span className="inline-flex items-center gap-1">
                            <Clock className="size-3" />
                            {article.reading_minutes} mnt baca
                        </span>
                        <span>&bull;</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                            <Eye className="size-3" />
                            {article.view_count} dibaca
                        </span>
                    </div>
                </div>

                <div className="w-full shrink-0 sm:w-48 md:w-52">
                    <ArticleVisual article={article} size="sm" />
                </div>
            </Link>
        </article>
    );
}

function agendaLocationShort(location: string): string {
    return location.length > 64 ? `${location.slice(0, 61)}...` : location;
}

export default function ArtikelIndex({
    articles,
    popularArticles,
    upcomingAgendas,
    spotlightLessons,
    stats,
    articleTypes,
    categories,
    filters,
}: Props) {
    const [q, setQ] = useState(filters.q);

    const applyFilter = (patch: Partial<Props['filters']>) => {
        const next = { ...filters, ...patch };
        const clean: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v) {
                clean[k] = v;
            }
        });
        router.get(artikelIndex().url, clean, { preserveState: true });
    };

    const resetFilters = () => {
        setQ('');
        router.get(artikelIndex().url, {}, { preserveState: true });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    const hasActiveFilter = Boolean(
        filters.q || filters.type || filters.category,
    );
    const isFrontPageMode = !hasActiveFilter && articles.current_page === 1;

    const leadArticle = isFrontPageMode ? articles.data[0] : undefined;
    const secondaryArticles = isFrontPageMode ? articles.data.slice(1, 4) : [];
    const restArticles = isFrontPageMode ? articles.data.slice(4) : [];

    const todayLabel = new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date());

    return (
        <>
            <Head title="Artikel, Lesson Learned & Agenda K3" />

            {/* Deep Navy Editorial Masthead (K3 Hub Identity + Bloomberg Desk Metrics) */}
            <section className="portal-hero py-10 text-slate-100 sm:py-14">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <div className="max-w-2xl">
                            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
                                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                                    <Sparkles className="size-3.5" /> Ruang
                                    Redaksi K3 Hub
                                </span>
                                <span className="text-white/25">|</span>
                                <span className="font-medium text-slate-300 normal-case">
                                    {todayLabel}
                                </span>
                            </div>
                            <h1 className="mt-2 font-heading text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">
                                Berita, Lesson Learned &amp; Agenda K3
                            </h1>
                            <p className="mt-2 text-sm leading-relaxed text-slate-300">
                                Informasi resmi kegiatan direktorat,
                                pembelajaran teknis keselamatan kerja lapangan,
                                serta jadwal pembinaan pengujian K3 nasional.
                            </p>
                        </div>

                        {/* Bloomberg-style Compact Desk Metrics */}
                        <div className="grid grid-cols-2 divide-white/15 rounded-xl border border-white/15 bg-white/5 sm:grid-cols-4 sm:divide-x">
                            <div className="px-4 py-3">
                                <div className="text-xs font-bold text-slate-300">
                                    Publikasi
                                </div>
                                <div className="mt-0.5 font-heading text-xl font-extrabold text-slate-100 tabular-nums">
                                    {stats.total}
                                </div>
                            </div>
                            <div className="px-4 py-3">
                                <div className="text-xs font-bold text-emerald-300">
                                    Berita
                                </div>
                                <div className="mt-0.5 font-heading text-xl font-extrabold text-slate-100 tabular-nums">
                                    {stats.news}
                                </div>
                            </div>
                            <div className="px-4 py-3">
                                <div className="text-xs font-bold text-amber-300">
                                    Lesson Learned
                                </div>
                                <div className="mt-0.5 font-heading text-xl font-extrabold text-slate-100 tabular-nums">
                                    {stats.lesson_learned}
                                </div>
                            </div>
                            <div className="px-4 py-3">
                                <div className="text-xs font-bold text-sky-300">
                                    Agenda
                                </div>
                                <div className="mt-0.5 font-heading text-xl font-extrabold text-slate-100 tabular-nums">
                                    {stats.agenda}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* NYT / Bloomberg Editorial Section Strip & Compact Filter Bar */}
            <div className="border-b border-slate-300/80 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-0">
                    {/* Editorial Section Tabs */}
                    <div className="-mb-px flex items-center gap-1 overflow-x-auto">
                        <button
                            type="button"
                            onClick={() => applyFilter({ type: '' })}
                            className={`border-b-2 px-3 py-3 text-xs font-bold whitespace-nowrap transition ${
                                filters.type === ''
                                    ? 'border-[#0F2744] text-[#0F2744]'
                                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-[#0F2744]'
                            }`}
                        >
                            Semua Publikasi
                        </button>
                        {articleTypes.map((at) => (
                            <button
                                key={at.value}
                                type="button"
                                onClick={() => applyFilter({ type: at.value })}
                                className={`border-b-2 px-3 py-3 text-xs font-bold whitespace-nowrap transition ${
                                    filters.type === at.value
                                        ? 'border-[#0C6C41] text-[#0C6C41]'
                                        : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-[#0F2744]'
                                }`}
                            >
                                {at.label}
                            </button>
                        ))}
                    </div>

                    {/* Compact Category & Search Controls */}
                    <div className="flex flex-wrap items-center gap-2 pb-1 lg:py-2.5">
                        <div className="w-44 sm:w-48">
                            <K3Select
                                value={filters.category}
                                onValueChange={(val) =>
                                    applyFilter({ category: val })
                                }
                                emptyOptionLabel="Semua Bidang"
                                options={categories.map((cat) => ({
                                    value: cat.slug,
                                    label: cat.name,
                                }))}
                            />
                        </div>

                        <K3SearchBar
                            value={q}
                            onChange={setQ}
                            onSubmit={handleSearch}
                            onClear={() => {
                                setQ('');
                                applyFilter({ q: '' });
                            }}
                            placeholder="Cari publikasi..."
                            size="sm"
                            className="w-full sm:w-64"
                        />

                        {hasActiveFilter && (
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={resetFilters}
                                className="h-9 border-slate-300 bg-[#E9EEF5] text-xs text-[#0F2744] hover:bg-slate-300/70"
                            >
                                <RotateCcw className="mr-1 size-3.5" /> Reset
                            </Button>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Liquid Glass Editorial Canvas */}
            <div className="relative pb-8">
                <div className="relative z-10 mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
                    {articles.data.length === 0 ? (
                        <div className="liquid-glass rounded-[28px] p-12 text-center">
                            <Newspaper className="mx-auto size-10 text-slate-300" />
                            <h2 className="mt-3 font-heading text-lg font-bold text-[#0F2744]">
                                Publikasi Tidak Ditemukan
                            </h2>
                            <p className="mt-1 text-sm text-slate-600">
                                Belum ada artikel, lesson learned, atau agenda
                                yang sesuai dengan filter pencarian Anda.
                            </p>
                            {hasActiveFilter && (
                                <Button
                                    type="button"
                                    onClick={resetFilters}
                                    className="mt-4 bg-[#0F2744] text-slate-100 hover:bg-[#1A365D]"
                                >
                                    Tampilkan Semua Publikasi
                                </Button>
                            )}
                        </div>
                    ) : isFrontPageMode && leadArticle ? (
                        <>
                            {/* 1. SOROTAN UTAMA — Separated Liquid Glass Container */}
                            <section className="liquid-glass overflow-hidden rounded-[28px] p-6 shadow-xs sm:p-8">
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                                />
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.14),transparent_55%)]"
                                />

                                <article className="relative">
                                    <Link
                                        href={artikelShow(leadArticle.slug)}
                                        className="group grid items-center gap-7 lg:grid-cols-12"
                                    >
                                        <div className="min-w-0 lg:col-span-6">
                                            <div className="flex flex-wrap items-center gap-2 text-xs">
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C6C41] px-3 py-1 font-bold text-white shadow-xs">
                                                    <Sparkles className="size-3" />
                                                    Sorotan Utama
                                                </span>
                                                <span
                                                    className={`rounded-full border border-white/80 bg-white/70 px-3 py-1 font-extrabold ${typeAccent(leadArticle.type).kicker}`}
                                                >
                                                    {leadArticle.type_label}
                                                </span>
                                            </div>

                                            <h2 className="mt-4 font-heading text-2xl leading-[1.18] font-extrabold tracking-tight text-[#0B1F3A] transition group-hover:text-[#0C6C41] sm:text-3xl">
                                                {leadArticle.title}
                                            </h2>

                                            <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                                                {leadArticle.excerpt}
                                            </p>

                                            {leadArticle.type === 'agenda' &&
                                                leadArticle.event_date && (
                                                    <div className="liquid-glass-subtle mt-4 space-y-1 rounded-2xl p-3.5 text-xs text-slate-700">
                                                        <div className="flex items-center gap-1.5 font-semibold text-[#0F2744]">
                                                            <Calendar className="size-3.5 text-[#D97706]" />
                                                            {
                                                                leadArticle.event_date
                                                            }
                                                        </div>
                                                        {leadArticle.location && (
                                                            <div className="flex items-start gap-1.5 text-slate-600">
                                                                <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#0C6C41]" />
                                                                <span className="line-clamp-1">
                                                                    {
                                                                        leadArticle.location
                                                                    }
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}

                                            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
                                                {leadArticle.category && (
                                                    <span className="font-semibold text-[#0F2744]">
                                                        {
                                                            leadArticle.category
                                                                .name
                                                        }
                                                    </span>
                                                )}
                                                {leadArticle.category && (
                                                    <span>&bull;</span>
                                                )}
                                                <span>
                                                    {leadArticle.published_at}
                                                </span>
                                                <span>&bull;</span>
                                                <span className="inline-flex items-center gap-1">
                                                    <Clock className="size-3.5" />
                                                    {
                                                        leadArticle.reading_minutes
                                                    }{' '}
                                                    mnt baca
                                                </span>
                                            </div>

                                            <span className="liquid-glass-pill mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[#0F2744] transition group-hover:border-[#0C6C41]/30 group-hover:text-[#0C6C41]">
                                                Baca selengkapnya
                                                <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
                                            </span>
                                        </div>

                                        <div className="lg:col-span-6">
                                            <div className="overflow-hidden rounded-2xl border border-white/80 shadow-[0_14px_34px_-12px_rgba(11,31,58,0.22)]">
                                                <ArticleVisual
                                                    article={leadArticle}
                                                    size="lg"
                                                />
                                            </div>
                                        </div>
                                    </Link>
                                </article>
                            </section>

                            {/* 2. PUBLIKASI TERBARU & SIDEBAR — Separated Liquid Glass Containers */}
                            <div className="grid items-start gap-6 lg:grid-cols-12">
                                {/* Left 8 Cols: Stacked Story Stream */}
                                {secondaryArticles.length > 0 && (
                                    <section className="liquid-glass min-w-0 overflow-hidden rounded-[28px] p-6 sm:p-7 lg:col-span-8">
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                                        />
                                        <div className="flex items-center justify-between border-b border-slate-900/[0.08] pb-3.5">
                                            <h2 className="font-heading text-sm font-extrabold text-[#0F2744]">
                                                Publikasi Terbaru
                                            </h2>
                                            <span className="text-xs font-medium text-slate-600">
                                                Berita, lesson learned &amp;
                                                agenda
                                            </span>
                                        </div>
                                        <div className="divide-y divide-slate-900/[0.07]">
                                            {secondaryArticles.map(
                                                (article) => (
                                                    <EditorialStoryRow
                                                        key={article.id}
                                                        article={article}
                                                    />
                                                ),
                                            )}
                                        </div>
                                    </section>
                                )}

                                {/* Right 4 Cols: Most Read + Agenda Rail */}
                                <div
                                    className={`min-w-0 ${
                                        secondaryArticles.length > 0
                                            ? 'lg:col-span-4'
                                            : 'lg:col-span-12'
                                    }`}
                                >
                                    <EditorialSidebar
                                        popularArticles={popularArticles}
                                        upcomingAgendas={upcomingAgendas}
                                        onViewAllAgenda={() =>
                                            applyFilter({ type: 'agenda' })
                                        }
                                    />
                                </div>
                            </div>

                            {/* 3. SOROTAN TEKNIS LAPANGAN — Separated Liquid Glass Cards */}
                            {spotlightLessons.length > 0 && (
                                <section>
                                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                                        <div>
                                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-3 py-1 text-xs font-bold text-amber-700 shadow-xs">
                                                <Flame className="size-3.5" />
                                                Sorotan Teknis Lapangan
                                            </span>
                                            <h2 className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                                                Lesson Learned Pengujian K3
                                            </h2>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                applyFilter({
                                                    type: 'lesson_learned',
                                                })
                                            }
                                            className="liquid-glass-pill inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-[#0F2744] transition hover:-translate-y-0.5 hover:text-[#0C6C41]"
                                        >
                                            Lihat semua lesson learned
                                            <ArrowRight className="size-3.5" />
                                        </button>
                                    </div>

                                    <div
                                        className={`mt-6 grid gap-5 ${
                                            spotlightLessons.length === 1
                                                ? 'grid-cols-1'
                                                : spotlightLessons.length === 2
                                                  ? 'md:grid-cols-2'
                                                  : 'md:grid-cols-2 lg:grid-cols-3'
                                        }`}
                                    >
                                        {spotlightLessons.map((lesson) => (
                                            <Link
                                                key={lesson.id}
                                                href={artikelShow(lesson.slug)}
                                                className="liquid-glass group flex flex-col justify-between overflow-hidden rounded-[28px] p-6 transition-transform duration-200 hover:-translate-y-1"
                                            >
                                                <div
                                                    aria-hidden="true"
                                                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                                                />
                                                <div
                                                    aria-hidden="true"
                                                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.18),transparent_65%)]"
                                                />

                                                <div className="relative">
                                                    <div className="flex items-start justify-between gap-3">
                                                        <div className="flex size-11 shrink-0 items-center justify-center rounded-[15px] border border-white/85 bg-gradient-to-br from-amber-400/30 to-orange-500/20 text-amber-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)]">
                                                            <Flame className="size-5" />
                                                        </div>
                                                        <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-500/12 px-3 py-1 text-xs font-bold text-amber-800">
                                                            {lesson.category
                                                                ?.name ??
                                                                'Teknis K3'}
                                                        </span>
                                                    </div>

                                                    <p className="mt-4 text-xs font-medium text-slate-600">
                                                        {lesson.published_at}
                                                    </p>

                                                    <h3 className="mt-1.5 font-heading text-base leading-snug font-extrabold text-[#0B1F3A] transition group-hover:text-[#0C6C41] sm:text-lg">
                                                        {lesson.title}
                                                    </h3>

                                                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                                        {lesson.excerpt}
                                                    </p>
                                                </div>

                                                <div className="relative mt-5 flex items-center justify-between border-t border-slate-900/[0.07] pt-4 text-xs">
                                                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                                                        <Clock className="size-3.5 text-amber-600" />
                                                        {lesson.reading_minutes}{' '}
                                                        mnt baca
                                                    </span>
                                                    <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#0F2744] transition group-hover:border-[#0C6C41]/30 group-hover:text-[#0C6C41]">
                                                        Pelajari
                                                        <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                                                    </span>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* 4. Multi-Column Editorial Archive (Articles #5+) */}
                            {restArticles.length > 0 && (
                                <section>
                                    <div className="flex items-center justify-between border-t-2 border-[#0F2744] pt-3">
                                        <h2 className="font-heading text-sm font-extrabold text-[#0F2744]">
                                            Publikasi &amp; Arsip Lainnya
                                        </h2>
                                        <span className="text-xs text-slate-600">
                                            Menampilkan {articles.data.length}{' '}
                                            dari {articles.total} publikasi
                                        </span>
                                    </div>

                                    <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                                        {restArticles.map((article) => {
                                            const accent = typeAccent(
                                                article.type,
                                            );

                                            return (
                                                <Link
                                                    key={article.id}
                                                    href={artikelShow(
                                                        article.slug,
                                                    )}
                                                    className="liquid-glass group flex flex-col overflow-hidden rounded-[26px] p-4 transition-transform duration-200 hover:-translate-y-1"
                                                >
                                                    <div className="overflow-hidden rounded-xl">
                                                        <ArticleVisual
                                                            article={article}
                                                            size="md"
                                                        />
                                                    </div>
                                                    <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                                                        <div>
                                                            <div className="flex items-center justify-between gap-2 text-xs">
                                                                <span
                                                                    className={`font-extrabold ${accent.kicker}`}
                                                                >
                                                                    {
                                                                        article.type_label
                                                                    }
                                                                </span>
                                                                <span className="text-slate-600">
                                                                    {
                                                                        article.published_at
                                                                    }
                                                                </span>
                                                            </div>
                                                            <h3 className="mt-2 line-clamp-2 font-heading text-base leading-snug font-bold text-[#0F2744] transition group-hover:text-[#0C6C41]">
                                                                {article.title}
                                                            </h3>
                                                            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                                                                {
                                                                    article.excerpt
                                                                }
                                                            </p>
                                                        </div>

                                                        <div className="mt-4 flex items-center justify-between border-t border-slate-900/[0.07] pt-3 text-xs text-slate-600">
                                                            <span className="truncate font-medium">
                                                                {article
                                                                    .category
                                                                    ?.name ??
                                                                    'Umum'}
                                                            </span>
                                                            <span className="inline-flex shrink-0 items-center font-bold text-[#0F2744] group-hover:text-[#0C6C41]">
                                                                Baca{' '}
                                                                <ArrowRight className="ml-1 size-3.5" />
                                                            </span>
                                                        </div>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </section>
                            )}
                        </>
                    ) : (
                        /* Filtered / Paginated Editorial Desk View */
                        <div className="grid items-start gap-6 lg:grid-cols-12">
                            <section className="liquid-glass min-w-0 overflow-hidden rounded-[28px] p-5 shadow-xs sm:p-7 lg:col-span-8">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/[0.08] pb-4">
                                    <div>
                                        <span className="text-xs font-extrabold text-[#0C6C41]">
                                            Arsip Terfilter
                                        </span>
                                        <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                                            Menampilkan {articles.total}{' '}
                                            publikasi
                                            {filters.q
                                                ? ` untuk "${filters.q}"`
                                                : ''}
                                        </h2>
                                    </div>
                                    {hasActiveFilter && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={resetFilters}
                                            className="border-white/80 bg-white/70 text-xs text-[#0F2744]"
                                        >
                                            <RotateCcw className="mr-1.5 size-3.5" />
                                            Hapus Filter
                                        </Button>
                                    )}
                                </div>

                                <div className="divide-y divide-slate-900/[0.07]">
                                    {articles.data.map((article) => (
                                        <EditorialStoryRow
                                            key={article.id}
                                            article={article}
                                        />
                                    ))}
                                </div>
                            </section>

                            <div className="min-w-0 lg:col-span-4">
                                <EditorialSidebar
                                    popularArticles={popularArticles}
                                    upcomingAgendas={upcomingAgendas}
                                    onViewAllAgenda={() =>
                                        applyFilter({ type: 'agenda' })
                                    }
                                />
                            </div>
                        </div>
                    )}

                    {/* Pagination */}
                    {articles.last_page > 1 && (
                        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
                            {articles.links.map((link, idx) =>
                                link.url ? (
                                    <Link
                                        key={idx}
                                        href={link.url}
                                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                                            link.active
                                                ? 'bg-[#0F2744] text-slate-100 shadow-xs'
                                                : 'liquid-glass-pill text-slate-700 hover:text-[#0F2744]'
                                        }`}
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                ) : (
                                    <span
                                        key={idx}
                                        className="rounded-full px-3 py-1.5 text-xs text-slate-300"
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
        </>
    );
}
