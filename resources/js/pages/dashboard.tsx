import { Head, Link, usePage } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowRight,
    BookmarkCheck,
    CalendarClock,
    ClipboardCheck,
    ExternalLink,
    FileCheck2,
    FileText,
    History,
    Lock,
    Mail,
    MapPin,
    Newspaper,
    PenSquare,
    Radio,
    ShieldCheck,
    Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import {
    create as adminArticlesCreate,
    edit as adminArticlesEdit,
    index as adminArticlesIndex,
    review as adminArticlesReview,
} from '@/routes/admin/articles';
import { index as adminAuditLogsIndex } from '@/routes/admin/audit-logs';
import { index as adminContactMessagesIndex } from '@/routes/admin/contact-messages';
import { index as adminRegulationsIndex } from '@/routes/admin/regulations';
import { index as adminRoutineEventsIndex } from '@/routes/admin/routine-events';
import { index as adminUsersIndex } from '@/routes/admin/users';
import {
    index as memberRoutineEventsIndex,
    show as memberRoutineEventShow,
} from '@/routes/member/routine-events';
import { index as regulasiIndex } from '@/routes/regulasi';
import type { Auth } from '@/types';

type FavoriteDoc = {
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
    category_name: string;
};

type InternalHighlight = {
    id: number;
    title: string;
    slug: string;
    detail_url: string;
    type_label: string;
    document_number: string | null;
    year: number | null;
    category_name: string;
};

type RoutineSessionSummary = {
    id: number;
    title: string;
    slug: string;
    display_label: string;
    speaker_name: string | null;
    session_date: string;
    start_time: string | null;
    location: string | null;
    meeting_url: string | null;
};

type AdminStats = {
    pendingUsers: number;
    activeUsers: number;
    publishedDocuments: number;
    publishedRegulations: number;
    publishedSni: number;
    publishedSkkni: number;
    publishedEducationMaterials: number;
    draftDocuments: number;
    publishedArticles: number;
    pendingReviewArticles: number;
    routineSessionsCount: number;
    unreadContactMessages: number;
    publishedFaqs: number;
    publishedHelpGuides: number;
    recentLogs: {
        id: number;
        action: string;
        actor: string;
        created_at: string | null;
    }[];
} | null;

type EditorialStats = {
    mode: 'writer' | 'reviewer' | 'both';
    draftCount?: number;
    writerPendingReviewCount?: number;
    writerNeedsRevisionCount?: number;
    publishedCount?: number;
    revisionArticles?: {
        id: number;
        title: string;
        type_label: string;
        reviewer_name: string | null;
        review_notes: string | null;
        reviewed_at: string | null;
    }[];
    pendingReviewCount?: number;
    reviewerNeedsRevisionCount?: number;
    publishedByMeCount?: number;
    reviewQueue?: {
        id: number;
        title: string;
        type_label: string;
        author_name: string;
        submitted_at: string | null;
    }[];
} | null;

type DashboardProps = {
    favorites: FavoriteDoc[];
    internalHighlights: InternalHighlight[];
    upcomingRoutineSessions: RoutineSessionSummary[];
    stats: {
        favoritesCount: number;
        internalDocsCount: number;
        publicDocsCount: number;
        routineSessionsCount: number;
    };
    adminStats: AdminStats;
    editorialStats: EditorialStats;
};

export default function Dashboard({
    favorites,
    internalHighlights,
    upcomingRoutineSessions,
    stats,
    adminStats,
    editorialStats,
}: DashboardProps) {
    const { auth } = usePage<{ auth: Auth }>().props;
    const user = auth.user!;

    return (
        <>
            <Head title="Dasbor Pegawai" />

            <div className="space-y-6 p-4 sm:p-6">
                {/* Welcome Header */}
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-[#0B1F3A] to-[#1A365D] p-6 text-slate-100 sm:flex-row sm:items-center">
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-0.5 text-xs font-semibold text-emerald-200">
                            <ShieldCheck className="size-3.5" />{' '}
                            {user.role_label ?? 'Pegawai Terverifikasi'}
                        </span>
                        <h1 className="mt-2 font-heading text-2xl font-bold">
                            Selamat Datang, {user.name}
                        </h1>
                        <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                            {user.unit_kerja}{' '}
                            {user.identity_number
                                ? `• NIP/ID: ${user.identity_number}`
                                : ''}
                        </p>
                    </div>
                    <Button
                        asChild
                        className="bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                    >
                        <Link href={regulasiIndex()}>
                            Jelajahi Regulasi K3{' '}
                            <ArrowRight className="ml-2 size-4" />
                        </Link>
                    </Button>
                </div>

                {/* Member Summary Metrics */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 uppercase">
                            <span>Dokumen Favorit Saya</span>
                            <BookmarkCheck className="size-4 text-[#0C6C41]" />
                        </div>
                        <div className="mt-2 font-heading text-3xl font-extrabold text-[#0F2744]">
                            {stats.favoritesCount}
                        </div>
                    </div>
                    <div className="rounded-xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 uppercase">
                            <span>Kajian Internal Tersedia</span>
                            <Lock className="size-4 text-[#D97706]" />
                        </div>
                        <div className="mt-2 font-heading text-3xl font-extrabold text-[#0F2744]">
                            {stats.internalDocsCount}
                        </div>
                    </div>
                    <div className="rounded-xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 uppercase">
                            <span>Dokumen Publik Terbuka</span>
                            <FileCheck2 className="size-4 text-[#0F2744]" />
                        </div>
                        <div className="mt-2 font-heading text-3xl font-extrabold text-[#0F2744]">
                            {stats.publicDocsCount}
                        </div>
                    </div>
                    <Link
                        href={memberRoutineEventsIndex()}
                        className="rounded-xl border border-emerald-300/80 bg-emerald-50/70 p-5 transition hover:border-[#0C6C41]"
                    >
                        <div className="flex items-center justify-between text-xs font-semibold text-[#0C6C41] uppercase">
                            <span>Sesi Acara Rutin</span>
                            <CalendarClock className="size-4 text-[#0C6C41]" />
                        </div>
                        <div className="mt-2 font-heading text-3xl font-extrabold text-[#0F2744]">
                            {stats.routineSessionsCount}
                        </div>
                    </Link>
                </div>

                {/* Admin Quick Overview Panel */}
                {adminStats && (
                    <div className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300/80 pb-4">
                            <div>
                                <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                                    Ringkasan Pengelolaan Administrator
                                </h2>
                                <p className="text-xs text-slate-600">
                                    Pantau antrean persetujuan pegawai dan
                                    status publikasi konten K3 Hub.
                                </p>
                            </div>
                            {adminStats.pendingUsers > 0 && (
                                <Button
                                    asChild
                                    className="bg-[#D97706] text-slate-50 hover:bg-[#B45309]"
                                >
                                    <Link
                                        href={`${adminUsersIndex().url}?status=pending`}
                                    >
                                        Tinjau {adminStats.pendingUsers} Akun
                                        Menunggu Persetujuan
                                    </Link>
                                </Button>
                            )}
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                            <Link
                                href={adminUsersIndex()}
                                className="rounded-xl border border-slate-300 bg-[#DFE6EF] p-4 transition hover:border-[#0F2744]/40"
                            >
                                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                                    <span>Akun Pending / Aktif</span>
                                    <Users className="size-4 text-[#D97706]" />
                                </div>
                                <div className="mt-1.5 font-heading text-xl font-bold text-[#0F2744]">
                                    {adminStats.pendingUsers} /{' '}
                                    {adminStats.activeUsers}
                                </div>
                            </Link>

                            <Link
                                href={adminRegulationsIndex()}
                                className="rounded-xl border border-slate-300 bg-[#DFE6EF] p-4 transition hover:border-[#0F2744]/40"
                            >
                                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                                    <span>Dokumen Terbit / Draf</span>
                                    <FileText className="size-4 text-[#0C6C41]" />
                                </div>
                                <div className="mt-1.5 font-heading text-xl font-bold text-[#0F2744]">
                                    {adminStats.publishedDocuments} /{' '}
                                    {adminStats.draftDocuments}
                                </div>
                                <div className="mt-0.5 text-[11px] text-slate-600">
                                    Reg {adminStats.publishedRegulations} • SNI{' '}
                                    {adminStats.publishedSni} • SKKNI{' '}
                                    {adminStats.publishedSkkni}
                                </div>
                            </Link>

                            <Link
                                href={adminArticlesIndex()}
                                className="rounded-xl border border-slate-300 bg-[#DFE6EF] p-4 transition hover:border-[#0F2744]/40"
                            >
                                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                                    <span>Artikel &amp; Agenda Terbit</span>
                                    <Newspaper className="size-4 text-[#0F2744]" />
                                </div>
                                <div className="mt-1.5 font-heading text-xl font-bold text-[#0F2744]">
                                    {adminStats.publishedArticles}
                                </div>
                                {adminStats.pendingReviewArticles > 0 && (
                                    <div className="mt-0.5 text-[11px] font-semibold text-amber-700">
                                        {adminStats.pendingReviewArticles}{' '}
                                        menunggu review
                                    </div>
                                )}
                            </Link>

                            <Link
                                href={adminRoutineEventsIndex()}
                                className="rounded-xl border border-slate-300 bg-[#DFE6EF] p-4 transition hover:border-[#0F2744]/40"
                            >
                                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                                    <span>Sesi Acara Rutin</span>
                                    <Radio className="size-4 text-[#0C6C41]" />
                                </div>
                                <div className="mt-1.5 font-heading text-xl font-bold text-[#0F2744]">
                                    {adminStats.routineSessionsCount}
                                </div>
                            </Link>

                            <Link
                                href={`${adminContactMessagesIndex().url}?status=new`}
                                className="rounded-xl border border-slate-300 bg-[#DFE6EF] p-4 transition hover:border-[#0F2744]/40"
                            >
                                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                                    <span>Pesan Kontak Baru</span>
                                    <Mail className="size-4 text-[#D97706]" />
                                </div>
                                <div className="mt-1.5 font-heading text-xl font-bold text-[#0F2744]">
                                    {adminStats.unreadContactMessages}
                                </div>
                                <div className="mt-0.5 text-[11px] text-slate-600">
                                    {adminStats.publishedFaqs} FAQ &bull;{' '}
                                    {adminStats.publishedHelpGuides} Panduan
                                </div>
                            </Link>

                            <Link
                                href={adminAuditLogsIndex()}
                                className="rounded-xl border border-slate-300 bg-[#DFE6EF] p-4 transition hover:border-[#0F2744]/40"
                            >
                                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                                    <span>Log Aktivitas Terbaru</span>
                                    <History className="size-4 text-slate-600" />
                                </div>
                                <div className="mt-1.5 text-xs font-semibold text-[#0C6C41]">
                                    Buka Audit Trail &rarr;
                                </div>
                            </Link>
                        </div>

                        {adminStats.recentLogs.length > 0 && (
                            <div className="mt-5 rounded-xl border border-slate-300 bg-[#DFE6EF] p-4">
                                <h3 className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                                    Aktivitas Sistem Terakhir
                                </h3>
                                <ul className="mt-2.5 divide-y divide-slate-300/70 text-xs">
                                    {adminStats.recentLogs.map((log) => (
                                        <li
                                            key={log.id}
                                            className="flex items-center justify-between gap-2 py-2"
                                        >
                                            <span>
                                                <span className="font-semibold text-[#0F2744]">
                                                    {log.actor}
                                                </span>{' '}
                                                &mdash;{' '}
                                                <code className="rounded bg-slate-300/70 px-1.5 py-0.5 text-[11px]">
                                                    {log.action}
                                                </code>
                                            </span>
                                            <span className="shrink-0 text-slate-600">
                                                {log.created_at}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}

                {/* Editorial Panel for Writer & Reviewer */}
                {editorialStats &&
                    (editorialStats.mode === 'writer' ||
                        editorialStats.mode === 'both') && (
                        <div className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-6">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300/80 pb-4">
                                <div>
                                    <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                                        Meja Kerja Penulis (Writer)
                                    </h2>
                                    <p className="text-xs text-slate-600">
                                        Susun draf berita/agenda, pantau status
                                        tinjauan Reviewer, dan tindak lanjuti
                                        catatan revisi.
                                    </p>
                                </div>
                                <Button
                                    asChild
                                    className="bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                                >
                                    <Link href={adminArticlesCreate()}>
                                        <PenSquare className="mr-1.5 size-4" />{' '}
                                        Tulis Artikel Baru
                                    </Link>
                                </Button>
                            </div>

                            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                <Link
                                    href={adminArticlesIndex({
                                        query: { status: 'draft' },
                                    })}
                                    className="rounded-xl border border-slate-300 bg-[#DFE6EF] p-4 transition hover:border-[#0F2744]/40"
                                >
                                    <div className="text-xs font-medium text-slate-600">
                                        Draf Saya
                                    </div>
                                    <div className="mt-1 font-heading text-2xl font-bold text-[#0F2744]">
                                        {editorialStats.draftCount ?? 0}
                                    </div>
                                </Link>
                                <Link
                                    href={adminArticlesIndex({
                                        query: { status: 'pending_review' },
                                    })}
                                    className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 transition hover:border-sky-400"
                                >
                                    <div className="text-xs font-medium text-sky-800">
                                        Menunggu Review
                                    </div>
                                    <div className="mt-1 font-heading text-2xl font-bold text-[#0F2744]">
                                        {editorialStats.writerPendingReviewCount ??
                                            0}
                                    </div>
                                </Link>
                                <Link
                                    href={adminArticlesIndex({
                                        query: { status: 'needs_revision' },
                                    })}
                                    className="rounded-xl border border-amber-300 bg-amber-50/80 p-4 transition hover:border-amber-500"
                                >
                                    <div className="text-xs font-medium text-amber-900">
                                        Perlu Revisi
                                    </div>
                                    <div className="mt-1 font-heading text-2xl font-bold text-amber-900">
                                        {editorialStats.writerNeedsRevisionCount ??
                                            0}
                                    </div>
                                </Link>
                                <Link
                                    href={adminArticlesIndex({
                                        query: { status: 'published' },
                                    })}
                                    className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 transition hover:border-[#0C6C41]"
                                >
                                    <div className="text-xs font-medium text-[#0C6C41]">
                                        Sudah Terbit
                                    </div>
                                    <div className="mt-1 font-heading text-2xl font-bold text-[#0F2744]">
                                        {editorialStats.publishedCount ?? 0}
                                    </div>
                                </Link>
                            </div>

                            {(editorialStats.revisionArticles ?? []).length >
                                0 && (
                                <div className="mt-5 space-y-2.5">
                                    <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-900 uppercase">
                                        <AlertCircle className="size-3.5" />{' '}
                                        Perlu Revisi dari Reviewer
                                    </h3>
                                    <div className="grid gap-3 md:grid-cols-2">
                                        {(
                                            editorialStats.revisionArticles ??
                                            []
                                        ).map((art) => (
                                            <div
                                                key={art.id}
                                                className="flex flex-col justify-between rounded-xl border border-amber-300 bg-amber-50/90 p-4"
                                            >
                                                <div>
                                                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-amber-900">
                                                        <span>
                                                            {art.type_label}
                                                        </span>
                                                        <span>
                                                            {art.reviewed_at ??
                                                                ''}
                                                        </span>
                                                    </div>
                                                    <p className="mt-1 font-heading text-sm font-bold text-[#0F2744]">
                                                        {art.title}
                                                    </p>
                                                    {art.review_notes && (
                                                        <p className="mt-1.5 line-clamp-2 rounded-lg bg-white/80 p-2 text-xs text-slate-700">
                                                            &ldquo;
                                                            {art.review_notes}
                                                            &rdquo;
                                                        </p>
                                                    )}
                                                </div>
                                                <div className="mt-3 flex justify-end">
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        className="bg-amber-600 text-xs text-white hover:bg-amber-700"
                                                    >
                                                        <Link
                                                            href={adminArticlesEdit(
                                                                art.id,
                                                            )}
                                                        >
                                                            Perbaiki Sekarang
                                                            <ArrowRight className="ml-1 size-3.5" />
                                                        </Link>
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                {editorialStats &&
                    (editorialStats.mode === 'reviewer' ||
                        editorialStats.mode === 'both') && (
                        <div className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-6">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300/80 pb-4">
                                <div>
                                    <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                                        Antrean Peninjauan Artikel (Reviewer)
                                    </h2>
                                    <p className="text-xs text-slate-600">
                                        Periksa kelayakan naskah dari penulis
                                        lain, berikan catatan revisi, atau
                                        terbitkan ke publik.
                                    </p>
                                </div>
                                <Button
                                    asChild
                                    className="bg-[#0F2744] text-slate-100 hover:bg-[#0C6C41]"
                                >
                                    <Link
                                        href={adminArticlesIndex({
                                            query: { status: 'pending_review' },
                                        })}
                                    >
                                        <ClipboardCheck className="mr-1.5 size-4" />{' '}
                                        Buka Antrean Review
                                    </Link>
                                </Button>
                            </div>

                            <div className="mt-4 grid gap-4 sm:grid-cols-3">
                                <Link
                                    href={adminArticlesIndex({
                                        query: { status: 'pending_review' },
                                    })}
                                    className="rounded-xl border border-sky-200 bg-sky-50/80 p-4 transition hover:border-sky-400"
                                >
                                    <div className="text-xs font-medium text-sky-800">
                                        Menunggu Review
                                    </div>
                                    <div className="mt-1 font-heading text-2xl font-bold text-[#0F2744]">
                                        {editorialStats.pendingReviewCount ?? 0}
                                    </div>
                                </Link>
                                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                                    <div className="text-xs font-medium text-amber-900">
                                        Dikembalikan Revisi oleh Saya
                                    </div>
                                    <div className="mt-1 font-heading text-2xl font-bold text-[#0F2744]">
                                        {editorialStats.reviewerNeedsRevisionCount ??
                                            0}
                                    </div>
                                </div>
                                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                                    <div className="text-xs font-medium text-[#0C6C41]">
                                        Diterbitkan oleh Saya
                                    </div>
                                    <div className="mt-1 font-heading text-2xl font-bold text-[#0F2744]">
                                        {editorialStats.publishedByMeCount ?? 0}
                                    </div>
                                </div>
                            </div>

                            {(editorialStats.reviewQueue ?? []).length > 0 ? (
                                <div className="mt-5 space-y-2.5">
                                    <h3 className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                                        Naskah Siap Ditinjau
                                    </h3>
                                    <div className="divide-y divide-slate-300/70 overflow-hidden rounded-xl border border-slate-300 bg-[#FAFBFD]">
                                        {(editorialStats.reviewQueue ?? []).map(
                                            (item) => (
                                                <div
                                                    key={item.id}
                                                    className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                                                >
                                                    <div className="min-w-0">
                                                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                                                            <span className="rounded bg-[#0F2744]/10 px-2 py-0.5 font-semibold text-[#0F2744]">
                                                                {
                                                                    item.type_label
                                                                }
                                                            </span>
                                                            <span>
                                                                Penulis:{' '}
                                                                <strong className="text-slate-700">
                                                                    {
                                                                        item.author_name
                                                                    }
                                                                </strong>
                                                            </span>
                                                            {item.submitted_at && (
                                                                <span>
                                                                    &bull;
                                                                    Diajukan{' '}
                                                                    {
                                                                        item.submitted_at
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="mt-1 font-heading text-sm font-bold text-[#0F2744]">
                                                            {item.title}
                                                        </p>
                                                    </div>
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        className="shrink-0 bg-[#0C6C41] text-xs text-slate-100 hover:bg-[#095633]"
                                                    >
                                                        <Link
                                                            href={adminArticlesReview(
                                                                item.id,
                                                            )}
                                                        >
                                                            Tinjau &amp;
                                                            Putuskan
                                                            <ArrowRight className="ml-1 size-3.5" />
                                                        </Link>
                                                    </Button>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-[#DFE6EF]/70 p-6 text-center text-xs text-slate-600">
                                    Tidak ada naskah penulis lain yang sedang
                                    menunggu tinjauan saat ini.
                                </div>
                            )}
                        </div>
                    )}

                {/* Acara Rutin Terdekat */}
                <div className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                                Acara Rutin Terdekat
                            </h2>
                            <p className="mt-0.5 text-xs text-slate-600">
                                Jadwal Sharing Session RADAR &amp; kegiatan
                                edukasi rutin mingguan beserta materi dan
                                rekaman.
                            </p>
                        </div>
                        <Link
                            href={memberRoutineEventsIndex()}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C6C41] hover:underline"
                        >
                            Lihat Semua Acara Rutin{' '}
                            <ArrowRight className="size-3.5" />
                        </Link>
                    </div>

                    {upcomingRoutineSessions.length > 0 ? (
                        <div className="mt-4 grid gap-4 md:grid-cols-3">
                            {upcomingRoutineSessions.map((session) => (
                                <div
                                    key={session.id}
                                    className="flex flex-col justify-between rounded-xl border border-slate-300 bg-[#DFE6EF] p-4"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                                            <span className="rounded-md bg-[#0C6C41]/15 px-2 py-0.5 text-[#0C6C41]">
                                                {session.display_label}
                                            </span>
                                            <span className="text-slate-600">
                                                {session.session_date}
                                            </span>
                                        </div>
                                        <Link
                                            href={memberRoutineEventShow(
                                                session.slug,
                                            )}
                                            className="mt-2 block font-heading text-sm font-bold text-[#0F2744] hover:text-[#0C6C41]"
                                        >
                                            {session.title}
                                        </Link>
                                        {session.speaker_name && (
                                            <p className="mt-1 text-xs text-slate-600">
                                                Narasumber:{' '}
                                                {session.speaker_name}
                                            </p>
                                        )}
                                        {session.location && (
                                            <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-600">
                                                <MapPin className="size-3 shrink-0" />
                                                {session.location}
                                            </p>
                                        )}
                                    </div>
                                    <div className="mt-3 flex flex-wrap gap-2 pt-2">
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                            className="border-slate-300 bg-[#FAFBFD] text-xs"
                                        >
                                            <Link
                                                href={memberRoutineEventShow(
                                                    session.slug,
                                                )}
                                            >
                                                Detail &amp; Materi
                                            </Link>
                                        </Button>
                                        {session.meeting_url && (
                                            <Button
                                                asChild
                                                size="sm"
                                                className="bg-[#0C6C41] text-xs text-slate-100 hover:bg-[#095633]"
                                            >
                                                <a
                                                    href={session.meeting_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    Gabung{' '}
                                                    <ExternalLink className="ml-1 size-3" />
                                                </a>
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-[#DFE6EF]/70 p-6 text-center text-xs text-slate-600">
                            Belum ada jadwal acara rutin mendatang. Buka halaman
                            Acara Rutin untuk melihat arsip sesi, materi
                            presentasi, dan rekaman sebelumnya.
                        </div>
                    )}
                </div>

                {/* Member Content Grid */}
                <div className="grid gap-6 lg:grid-cols-12">
                    <div className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-6 lg:col-span-7">
                        <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                            Dokumen Favorit Tersimpan
                        </h2>
                        <p className="mt-1 text-xs text-slate-600">
                            Daftar regulasi dan standar yang Anda tandai untuk
                            akses cepat.
                        </p>

                        <div className="mt-4 space-y-3">
                            {favorites.map((doc) => (
                                <Link
                                    key={`${doc.catalog_key}-${doc.id}`}
                                    href={doc.detail_url}
                                    className="block rounded-xl border border-slate-300 bg-[#DFE6EF] p-4 transition hover:border-[#0C6C41]/50"
                                >
                                    <div className="flex items-center justify-between text-[11px] font-semibold">
                                        <span className="text-[#0C6C41]">
                                            {doc.type_label} &bull;{' '}
                                            {doc.category_name}
                                        </span>
                                        <span className="text-slate-600">
                                            {doc.year}
                                        </span>
                                    </div>
                                    <h3 className="mt-1 font-heading text-sm font-bold text-[#0F2744]">
                                        {doc.title}
                                    </h3>
                                </Link>
                            ))}

                            {favorites.length === 0 && (
                                <div className="rounded-xl border border-dashed border-slate-300 bg-[#DFE6EF]/70 p-8 text-center text-xs text-slate-600">
                                    Anda belum menandai dokumen favorit. Buka
                                    halaman detail dokumen untuk menyimpan ke
                                    daftar ini.
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-6 lg:col-span-5">
                        <div className="flex items-center justify-between">
                            <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                                Dokumen Internal Pegawai
                            </h2>
                            <Link
                                href={`${regulasiIndex().url}?access=internal`}
                                className="text-xs font-semibold text-[#0C6C41] hover:underline"
                            >
                                Lihat Semua
                            </Link>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">
                            Kajian teknis dan riset internal yang terbuka khusus
                            untuk akun terverifikasi.
                        </p>

                        <div className="mt-4 space-y-3">
                            {internalHighlights.map((doc) => (
                                <Link
                                    key={`${doc.type_label}-${doc.id}`}
                                    href={doc.detail_url}
                                    className="block rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 transition hover:border-amber-400"
                                >
                                    <div className="flex items-center justify-between text-[11px] font-semibold text-amber-800">
                                        <span className="inline-flex items-center gap-1">
                                            <Lock className="size-3" />{' '}
                                            {doc.category_name}
                                        </span>
                                        <span>{doc.year}</span>
                                    </div>
                                    <h3 className="mt-1 font-heading text-sm font-bold text-[#0F2744]">
                                        {doc.title}
                                    </h3>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dasbor Pegawai',
            href: dashboard(),
        },
    ],
};
