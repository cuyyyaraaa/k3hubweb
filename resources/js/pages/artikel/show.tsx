import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    Clock,
    Eye,
    MapPin,
    TrendingUp,
    User,
} from 'lucide-react';
import { K3RichTextViewer } from '@/components/k3-rich-text-viewer';
import { index as artikelIndex, show as artikelShow } from '@/routes/artikel';

type ArticleDetail = {
    id: number;
    title: string;
    slug: string;
    type: string;
    type_label: string;
    content: string;
    excerpt: string | null;
    cover_image_url: string | null;
    event_date: string | null;
    location: string | null;
    author: string;
    published_at: string | null;
    view_count: number;
    reading_minutes: number;
    meta_title: string;
    meta_description: string;
    category: { name: string; slug: string } | null;
    tags: { name: string; slug: string }[];
};

type RelatedItem = {
    id: number;
    title: string;
    slug: string;
    type: string;
    type_label: string;
    excerpt: string;
    cover_image_url: string | null;
    published_at: string | null;
    event_date: string | null;
};

type PopularItem = {
    id: number;
    title: string;
    slug: string;
    type_label: string;
    published_at: string | null;
    view_count: number;
};

export default function ArtikelShow({
    article,
    relatedArticles,
    popularArticles = [],
}: {
    article: ArticleDetail;
    relatedArticles: RelatedItem[];
    popularArticles?: PopularItem[];
}) {
    return (
        <>
            <Head title={article.meta_title} />

            {/* Deep Navy Editorial Breadcrumb Masthead */}
            <section className="portal-hero text-slate-200">
                <div className="border-t border-white/10">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 text-xs sm:px-6 lg:px-8">
                        <Link
                            href={artikelIndex()}
                            className="inline-flex items-center gap-1.5 font-semibold text-amber-300 transition hover:text-amber-200"
                        >
                            <ArrowLeft className="size-3.5" /> Kembali ke Ruang
                            Redaksi K3
                        </Link>
                        <div className="hidden items-center gap-2 text-xs font-bold text-slate-300 sm:flex">
                            <span className="text-emerald-300">
                                {article.type_label}
                            </span>
                            {article.category && (
                                <>
                                    <span className="text-white/30">/</span>
                                    <span>{article.category.name}</span>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Left 8 Cols: NYT / Bloomberg Editorial Reading Column */}
                    <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs lg:col-span-8">
                        <div className="p-6 sm:p-9">
                            {/* Kicker */}
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span className="rounded-md bg-[#0C6C41] px-2.5 py-0.5 text-xs font-bold text-slate-100">
                                    {article.type_label}
                                </span>
                                {article.category && (
                                    <span className="rounded-md bg-[#E9EEF5] px-2.5 py-0.5 text-xs font-semibold text-[#0F2744]">
                                        {article.category.name}
                                    </span>
                                )}
                            </div>

                            {/* Headline & Editorial Deck */}
                            <h1 className="mt-4 font-heading text-2xl leading-[1.2] font-extrabold tracking-tight text-[#0F2744] sm:text-4xl">
                                {article.title}
                            </h1>

                            {article.excerpt && (
                                <p className="mt-3.5 text-base leading-relaxed font-medium text-slate-600 sm:text-lg">
                                    {article.excerpt}
                                </p>
                            )}

                            {/* Structured Byline Bar */}
                            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-slate-200/90 py-3.5 text-xs text-slate-600">
                                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F2744]">
                                    <User className="size-3.5 text-[#0C6C41]" />
                                    {article.author}
                                </span>
                                <span>
                                    Terbit: {article.published_at ?? '-'}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                    <Clock className="size-3.5 text-slate-300" />
                                    {article.reading_minutes} menit baca
                                </span>
                                <span className="inline-flex items-center gap-1 tabular-nums">
                                    <Eye className="size-3.5 text-slate-300" />
                                    {article.view_count} dibaca
                                </span>
                            </div>

                            {/* Feature Cover Image */}
                            {article.cover_image_url && (
                                <figure className="mt-6 overflow-hidden rounded-xl border border-slate-200/80 bg-[#E9EEF5]">
                                    <img
                                        src={article.cover_image_url}
                                        alt={article.title}
                                        className="max-h-[440px] w-full object-cover"
                                    />
                                </figure>
                            )}

                            {/* Agenda Info Callout */}
                            {article.type === 'agenda' &&
                                (article.event_date || article.location) && (
                                    <div className="mt-6 grid gap-3 rounded-xl border border-amber-300/80 bg-amber-50/80 p-4 text-sm sm:grid-cols-2">
                                        {article.event_date && (
                                            <div className="flex items-center gap-2 font-semibold text-[#0F2744]">
                                                <Calendar className="size-4 text-[#D97706]" />
                                                Tanggal: {article.event_date}
                                            </div>
                                        )}
                                        {article.location && (
                                            <div className="flex items-start gap-2 text-slate-700">
                                                <MapPin className="mt-0.5 size-4 shrink-0 text-[#0C6C41]" />
                                                Lokasi: {article.location}
                                            </div>
                                        )}
                                    </div>
                                )}

                            {/* Article Body */}
                            <K3RichTextViewer
                                content={article.content}
                                className="mt-7 text-[15.5px] leading-[1.85] text-slate-700"
                            />

                            {/* Tags */}
                            {article.tags.length > 0 && (
                                <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-slate-200/90 pt-5">
                                    <span className="mr-1 text-xs font-bold text-slate-600">
                                        Topik:
                                    </span>
                                    {article.tags.map((tag) => (
                                        <span
                                            key={tag.slug}
                                            className="rounded-lg border border-slate-200 bg-[#E9EEF5] px-2.5 py-1 text-xs font-semibold text-[#0F2744]"
                                        >
                                            #{tag.name}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </article>

                    {/* Right 4 Cols: Sticky Editorial Rail */}
                    <aside className="min-w-0 space-y-6 lg:col-span-4">
                        <div className="space-y-7 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:sticky lg:top-20">
                            {relatedArticles.length > 0 && (
                                <div>
                                    <div className="border-t-2 border-[#0F2744] pt-2.5">
                                        <h2 className="text-xs font-extrabold text-[#0F2744]">
                                            Publikasi Terkait
                                        </h2>
                                    </div>
                                    <div className="mt-3 divide-y divide-slate-200/80">
                                        {relatedArticles.map((item) => (
                                            <Link
                                                key={item.id}
                                                href={artikelShow(item.slug)}
                                                className="group block py-3 first:pt-2 last:pb-0"
                                            >
                                                <span className="text-xs font-bold text-[#0C6C41]">
                                                    {item.type_label}
                                                </span>
                                                <h3 className="mt-0.5 line-clamp-2 font-heading text-sm leading-snug font-bold text-[#0F2744] transition group-hover:text-[#0C6C41]">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                                                    {item.excerpt}
                                                </p>
                                                <p className="mt-1.5 text-xs text-slate-600">
                                                    {item.event_date ??
                                                        item.published_at}
                                                </p>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {popularArticles.length > 0 && (
                                <div>
                                    <div className="flex items-center justify-between border-t-2 border-[#0C6C41] pt-2.5">
                                        <h2 className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F2744]">
                                            <TrendingUp className="size-3.5 text-[#0C6C41]" />
                                            Terpopuler
                                        </h2>
                                    </div>
                                    <ol className="mt-3 divide-y divide-slate-200/80">
                                        {popularArticles.map((item, idx) => (
                                            <li
                                                key={item.id}
                                                className="py-3 first:pt-2 last:pb-0"
                                            >
                                                <Link
                                                    href={artikelShow(
                                                        item.slug,
                                                    )}
                                                    className="group flex items-start gap-3"
                                                >
                                                    <span className="w-6 shrink-0 font-heading text-lg leading-none font-extrabold text-slate-300 tabular-nums transition group-hover:text-[#0C6C41]">
                                                        {String(
                                                            idx + 1,
                                                        ).padStart(2, '0')}
                                                    </span>
                                                    <div className="min-w-0 flex-1">
                                                        <h3 className="line-clamp-2 font-heading text-xs leading-snug font-bold text-[#0F2744] transition group-hover:text-[#0C6C41]">
                                                            {item.title}
                                                        </h3>
                                                        <div className="mt-1 flex items-center gap-2 text-xs text-slate-600">
                                                            <span>
                                                                {
                                                                    item.published_at
                                                                }
                                                            </span>
                                                            <span>&bull;</span>
                                                            <span className="tabular-nums">
                                                                {
                                                                    item.view_count
                                                                }{' '}
                                                                dibaca
                                                            </span>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            )}

                            <div className="border-t border-slate-200/90 pt-4">
                                <Link
                                    href={artikelIndex()}
                                    className="inline-flex items-center text-xs font-bold text-[#0F2744] transition hover:text-[#0C6C41]"
                                >
                                    Jelajahi semua publikasi K3{' '}
                                    <ArrowRight className="ml-1 size-3.5" />
                                </Link>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
}
