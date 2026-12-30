import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    CalendarClock,
    Clock,
    Download,
    ExternalLink,
    FileText,
    Film,
    Globe,
    Layers,
    Lock,
    MapPin,
    Newspaper,
    Pencil,
    VideoOff,
    Youtube,
} from 'lucide-react';
import { K3RichTextViewer } from '@/components/k3-rich-text-viewer';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { edit as adminEditRoutineSession } from '@/routes/admin/routine-events';
import { show as publicArticleShow } from '@/routes/artikel';
import {
    berkas as edukasiMaterialBerkas,
    show as edukasiMaterialShow,
} from '@/routes/edukasi/material';
import {
    index as routineEventsIndex,
    show as routineEventShow,
} from '@/routes/member/routine-events';
import type { Auth } from '@/types';

type AttachedDocument = {
    id: number;
    title: string;
    slug: string;
    document_number: string | null;
    type_label: string;
    is_internal_only: boolean;
    has_file: boolean;
    file_size_label: string | null;
    category_name: string;
};

type SessionDetail = {
    id: number;
    slug: string;
    title: string;
    edition_number: number | null;
    display_label: string;
    speaker_name: string | null;
    speaker_title: string | null;
    summary: string | null;
    cover_image_url: string | null;
    session_date: string;
    is_upcoming: boolean;
    start_time: string | null;
    end_time: string | null;
    location: string | null;
    meeting_url: string | null;
    status: string;
    status_label: string;
    recording_type: string;
    recording_type_label: string;
    recording_youtube_url: string | null;
    youtube_embed_url: string | null;
    recording_stream_url: string | null;
    recording_file_name: string | null;
    recording_file_size_label: string | null;
    program: {
        id: number;
        name: string;
        slug: string;
        schedule_summary: string;
    };
    category: { name: string; slug: string } | null;
    article: { title: string; slug: string } | null;
    documents: AttachedDocument[];
};

type RelatedSession = {
    id: number;
    slug: string;
    title: string;
    display_label: string;
    session_date: string;
    has_recording: boolean;
    documents_count: number;
};

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function MemberRoutineEventShow({
    session,
    relatedSessions,
}: {
    session: SessionDetail;
    relatedSessions: RelatedSession[];
}) {
    const { auth } = usePage<{ auth: Auth }>().props;
    const isAdmin = Boolean(auth.user?.is_admin && auth.user?.is_approved);

    const timeLabel =
        session.start_time || session.end_time
            ? `${session.start_time ?? ''}${session.end_time ? ` – ${session.end_time}` : ''} WIB`.trim()
            : 'Sesuai jadwal program';

    const mediaSummary = `${session.documents.length} PDF • ${
        session.recording_type === 'youtube'
            ? 'YouTube'
            : session.recording_type === 'file'
              ? 'Video Internal'
              : 'Tanpa Rekaman'
    }`;

    return (
        <>
            <Head title={`${session.display_label}: ${session.title}`} />

            <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
                {/* Top Utility Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="border-slate-300 bg-[#E9EEF5] text-[#0F2744] hover:bg-[#DFE6EF]"
                    >
                        <Link href={routineEventsIndex()}>
                            <ArrowLeft className="mr-1.5 size-4" /> Kembali ke
                            Acara Rutin
                        </Link>
                    </Button>

                    <div className="flex flex-wrap items-center gap-2">
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                                session.is_upcoming
                                    ? 'border-emerald-300 bg-emerald-50 text-[#0C6C41]'
                                    : 'border-slate-300 bg-[#E9EEF5] text-slate-700'
                            }`}
                        >
                            {session.is_upcoming && (
                                <span className="size-2 animate-pulse rounded-full bg-[#0C6C41]" />
                            )}
                            {session.is_upcoming
                                ? 'Jadwal Mendatang'
                                : 'Arsip Sesi'}
                        </span>

                        {session.article && (
                            <Button
                                asChild
                                variant="outline"
                                size="sm"
                                className="border-slate-300 bg-[#FAFBFD] text-xs text-[#0F2744]"
                            >
                                <Link
                                    href={publicArticleShow(
                                        session.article.slug,
                                    )}
                                >
                                    <Newspaper className="mr-1.5 size-3.5 text-[#0C6C41]" />
                                    Agenda &amp; Kegiatan
                                </Link>
                            </Button>
                        )}

                        {isAdmin && (
                            <Button
                                asChild
                                size="sm"
                                className="bg-[#0F2744] text-xs text-slate-100 hover:bg-[#1A365D]"
                            >
                                <Link
                                    href={adminEditRoutineSession(session.id)}
                                >
                                    <Pencil className="mr-1.5 size-3.5" />
                                    Sunting Sesi
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>

                {/* Elevated Hero Header Card */}
                <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0B1F3A] via-[#0F2744] to-[#1A365D] p-6 text-slate-100 shadow-sm sm:p-8">
                    <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-emerald-500/15 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -left-24 size-64 rounded-full bg-amber-400/10 blur-3xl" />

                    <div className="relative space-y-5">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                            <span className="rounded-md bg-[#0C6C41] px-2.5 py-1 text-slate-100">
                                {session.display_label}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-slate-200">
                                <CalendarClock className="size-3.5 text-emerald-300" />
                                {session.program.schedule_summary}
                            </span>
                            {session.category && (
                                <span className="rounded-md bg-amber-400/20 px-2.5 py-1 text-amber-200">
                                    {session.category.name}
                                </span>
                            )}
                        </div>

                        <h1 className="max-w-4xl font-heading text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
                            {session.title}
                        </h1>

                        {(session.speaker_name || session.meeting_url) && (
                            <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center">
                                {session.speaker_name ? (
                                    <div className="flex items-center gap-3.5">
                                        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 font-heading text-sm font-bold text-emerald-200 ring-1 ring-emerald-400/30">
                                            {getInitials(session.speaker_name)}
                                        </div>
                                        <div>
                                            <div className="text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                                                Narasumber
                                            </div>
                                            <div className="font-heading text-sm font-bold text-slate-100">
                                                {session.speaker_name}
                                            </div>
                                            {session.speaker_title && (
                                                <div className="text-xs text-slate-300">
                                                    {session.speaker_title}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <div />
                                )}

                                {session.meeting_url && (
                                    <Button
                                        asChild
                                        className="shrink-0 bg-[#0C6C41] text-slate-100 shadow-sm hover:bg-[#095633]"
                                    >
                                        <a
                                            href={session.meeting_url}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            Gabung Pertemuan{' '}
                                            <ExternalLink className="ml-1.5 size-4" />
                                        </a>
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>
                </section>

                {/* 4-Column Metadata Strip */}
                <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-start gap-3 rounded-xl border border-slate-300/80 bg-[#E9EEF5] p-4">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#0F2744]/10 text-[#0F2744]">
                            <Calendar className="size-4 text-[#0C6C41]" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-slate-500 uppercase">
                                Tanggal Pelaksanaan
                            </div>
                            <div className="mt-0.5 text-xs font-bold text-[#0F2744]">
                                {session.session_date}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl border border-slate-300/80 bg-[#E9EEF5] p-4">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#0F2744]/10 text-[#0F2744]">
                            <Clock className="size-4 text-[#0C6C41]" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-slate-500 uppercase">
                                Waktu
                            </div>
                            <div className="mt-0.5 text-xs font-bold text-[#0F2744]">
                                {timeLabel}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl border border-slate-300/80 bg-[#E9EEF5] p-4">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#0F2744]/10 text-[#0F2744]">
                            <MapPin className="size-4 text-[#0C6C41]" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-slate-500 uppercase">
                                Lokasi / Media
                            </div>
                            <div className="mt-0.5 truncate text-xs font-bold text-[#0F2744]">
                                {session.location || '-'}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl border border-slate-300/80 bg-[#E9EEF5] p-4">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#0F2744]/10 text-[#0F2744]">
                            <Layers className="size-4 text-[#0C6C41]" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-slate-500 uppercase">
                                Materi &amp; Rekaman
                            </div>
                            <div className="mt-0.5 text-xs font-bold text-[#0F2744]">
                                {mediaSummary}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Main 12-Col Content Grid */}
                <div className="grid gap-6 lg:grid-cols-12">
                    {/* Left 8 Columns: Theater Recording Stage + Summary */}
                    <div className="min-w-0 space-y-6 lg:col-span-8">
                        {/* Video Theater Stage */}
                        <section className="overflow-hidden rounded-2xl border border-slate-300/80 bg-[#E9EEF5]">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/80 px-5 py-4">
                                <div className="flex items-center gap-2">
                                    {session.recording_type === 'youtube' ? (
                                        <Youtube className="size-5 text-red-600" />
                                    ) : (
                                        <Film className="size-5 text-[#0C6C41]" />
                                    )}
                                    <h2 className="font-heading text-base font-bold text-[#0F2744]">
                                        Rekaman Sesi (Recording)
                                    </h2>
                                </div>
                                <div className="flex items-center gap-2">
                                    {session.recording_file_size_label && (
                                        <span className="rounded-full bg-[#DFE6EF] px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                                            {session.recording_file_size_label}
                                        </span>
                                    )}
                                    {session.recording_type === 'youtube' &&
                                        session.recording_youtube_url && (
                                            <a
                                                href={
                                                    session.recording_youtube_url
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-bold text-red-700 hover:bg-red-100"
                                            >
                                                Buka di YouTube{' '}
                                                <ExternalLink className="size-3" />
                                            </a>
                                        )}
                                </div>
                            </div>

                            {session.recording_type === 'youtube' &&
                            session.youtube_embed_url ? (
                                <div className="bg-[#0B1626] p-3 sm:p-4">
                                    <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                                        <iframe
                                            src={session.youtube_embed_url}
                                            title={session.title}
                                            className="h-full w-full"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                    </div>
                                </div>
                            ) : session.recording_type === 'file' &&
                              session.recording_stream_url ? (
                                <div className="bg-[#0B1626] p-3 sm:p-4">
                                    <video
                                        controls
                                        preload="metadata"
                                        className="aspect-video w-full rounded-xl bg-black"
                                        src={session.recording_stream_url}
                                    />
                                    {session.recording_file_name && (
                                        <p className="mt-2.5 px-1 text-xs text-slate-300">
                                            Berkas:{' '}
                                            {session.recording_file_name}
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <div className="p-6">
                                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-[#FAFBFD] px-6 py-12 text-center">
                                        <VideoOff className="size-8 text-slate-400" />
                                        <p className="mt-2.5 text-sm font-bold text-[#0F2744]">
                                            Rekaman belum tersedia untuk sesi
                                            ini.
                                        </p>
                                        <p className="mt-1 max-w-md text-xs text-slate-600">
                                            Admin akan menautkan rekaman YouTube
                                            atau berkas video setelah kegiatan
                                            berakhir.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </section>

                        {/* Ringkasan & Pokok Pembahasan */}
                        {session.summary && (
                            <section className="rounded-2xl border border-slate-300/80 bg-[#FAFBFD] p-6">
                                <h2 className="border-b border-slate-200 pb-3 font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                    Ringkasan &amp; Pokok Pembahasan
                                </h2>
                                <K3RichTextViewer
                                    content={session.summary}
                                    className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base"
                                />
                            </section>
                        )}
                    </div>

                    {/* Right 4 Columns: Poster, Presentasi PDF, Sesi Terkait */}
                    <div className="min-w-0 space-y-6 lg:col-span-4">
                        {session.cover_image_url && (
                            <section className="overflow-hidden rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-3">
                                <img
                                    src={session.cover_image_url}
                                    alt={session.title}
                                    className="w-full rounded-xl object-cover"
                                />
                            </section>
                        )}

                        {/* Dokumen Presentasi PDF */}
                        <section className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:p-6">
                            <div className="flex items-center justify-between gap-2 border-b border-slate-300/80 pb-3">
                                <div className="flex items-center gap-2">
                                    <FileText className="size-4 text-[#0C6C41]" />
                                    <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                        Presentasi PDF
                                    </h2>
                                </div>
                                <span className="rounded-full bg-[#DFE6EF] px-2.5 py-0.5 text-[11px] font-bold text-[#0F2744]">
                                    {session.documents.length} berkas
                                </span>
                            </div>

                            <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                                Tersinkron dengan Repositori Dokumen K3 (jenis
                                Edukasi &amp; Materi K3).
                            </p>

                            <div className="mt-4 space-y-3">
                                {session.documents.map((doc) => (
                                    <div
                                        key={doc.id}
                                        className="rounded-xl border border-slate-300 bg-[#FAFBFD] p-4 shadow-2xs"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2744]/10 text-[#0F2744]">
                                                <FileText className="size-5 text-[#0C6C41]" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                                                    <span className="text-[#0C6C41] uppercase">
                                                        {doc.type_label}
                                                    </span>
                                                    {doc.is_internal_only ? (
                                                        <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 text-amber-800">
                                                            <Lock className="size-2.5" />
                                                            Internal
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">
                                                            <Globe className="size-2.5" />
                                                            Publik
                                                        </span>
                                                    )}
                                                </div>
                                                <h3 className="mt-1 font-heading text-sm leading-snug font-bold text-[#0F2744]">
                                                    {doc.title}
                                                </h3>
                                                {doc.file_size_label && (
                                                    <p className="mt-1 text-[11px] text-slate-500">
                                                        Ukuran:{' '}
                                                        {doc.file_size_label}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-200 pt-3">
                                            {doc.has_file && (
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    className="flex-1 bg-[#0C6C41] text-xs text-slate-100 hover:bg-[#095633]"
                                                >
                                                    <a
                                                        href={
                                                            edukasiMaterialBerkas(
                                                                doc.slug,
                                                            ).url
                                                        }
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        <Download className="mr-1.5 size-3.5" />
                                                        Buka PDF
                                                    </a>
                                                </Button>
                                            )}
                                            <Button
                                                asChild
                                                size="sm"
                                                variant="outline"
                                                className="flex-1 border-slate-300 bg-[#F3F5F8] text-xs text-[#0F2744]"
                                            >
                                                <Link
                                                    href={edukasiMaterialShow(
                                                        doc.slug,
                                                    )}
                                                >
                                                    Detail Dokumen
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                ))}

                                {session.documents.length === 0 && (
                                    <div className="rounded-xl border border-dashed border-slate-300 bg-[#FAFBFD] p-6 text-center text-xs text-slate-500">
                                        Belum ada berkas presentasi PDF yang
                                        ditautkan ke sesi ini.
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* Sesi Lainnya di Program */}
                        {relatedSessions.length > 0 && (
                            <section className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:p-6">
                                <div className="flex items-center justify-between gap-2 border-b border-slate-300/80 pb-3">
                                    <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                        Sesi Lainnya
                                    </h2>
                                    <Link
                                        href={routineEventsIndex({
                                            query: {
                                                program: session.program.slug,
                                            },
                                        })}
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C6C41] hover:underline"
                                    >
                                        Semua <ArrowRight className="size-3" />
                                    </Link>
                                </div>

                                <div className="mt-3 space-y-2.5">
                                    {relatedSessions.map((rel) => (
                                        <Link
                                            key={rel.id}
                                            href={routineEventShow(rel.slug)}
                                            className="block rounded-xl border border-slate-300 bg-[#FAFBFD] p-3.5 transition hover:border-[#0C6C41]"
                                        >
                                            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                                                <span className="text-[#0C6C41]">
                                                    {rel.display_label}
                                                </span>
                                                <span className="text-slate-500">
                                                    {rel.session_date}
                                                </span>
                                            </div>
                                            <div className="mt-1 font-heading text-sm font-bold text-[#0F2744]">
                                                {rel.title}
                                            </div>
                                            <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-semibold text-slate-600">
                                                {rel.documents_count > 0 && (
                                                    <span className="rounded bg-sky-50 px-1.5 py-0.5 text-sky-800">
                                                        {rel.documents_count}{' '}
                                                        PDF
                                                    </span>
                                                )}
                                                {rel.has_recording && (
                                                    <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-emerald-800">
                                                        Ada Rekaman
                                                    </span>
                                                )}
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

MemberRoutineEventShow.layout = {
    breadcrumbs: [
        { title: 'Dasbor Pegawai', href: dashboard() },
        { title: 'Acara Rutin', href: routineEventsIndex() },
        { title: 'Detail Sesi', href: '#' },
    ],
};
