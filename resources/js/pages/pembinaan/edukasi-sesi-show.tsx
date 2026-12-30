import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Calendar,
    Clock,
    Download,
    ExternalLink,
    FileText,
    Film,
    Lock,
    LogIn,
    MapPin,
    Newspaper,
    Radio,
    User,
    Video,
} from 'lucide-react';
import { K3RichTextViewer } from '@/components/k3-rich-text-viewer';
import { Button } from '@/components/ui/button';
import { login } from '@/routes';
import { show as artikelShow } from '@/routes/artikel';
import { index as edukasiIndex } from '@/routes/edukasi';
import { show as edukasiSessionShow } from '@/routes/edukasi/session';
import type { Auth } from '@/types';

type MaterialItem = {
    id: number;
    title: string;
    slug: string;
    detail_url: string;
    stream_url: string;
    document_number: string | null;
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
    recording_type: string;
    recording_type_label: string;
    recording_youtube_url: string | null;
    youtube_embed_url: string | null;
    has_local_recording: boolean;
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
    materials: MaterialItem[];
};

type RelatedSession = {
    id: number;
    slug: string;
    detail_url: string;
    title: string;
    display_label: string;
    session_date: string;
    speaker_name: string | null;
};

type Props = {
    canViewInternal: boolean;
    session: SessionDetail;
    relatedSessions: RelatedSession[];
};

export default function EdukasiSesiShow({
    canViewInternal,
    session,
    relatedSessions,
}: Props) {
    const { auth } = usePage<{ auth: Auth }>().props;
    const user = auth.user;

    return (
        <>
            <Head title={`${session.display_label}: ${session.title}`} />

            {/* Deep Navy Breadcrumb */}
            <section className="portal-hero text-slate-200">
                <div className="border-t border-white/10">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs sm:px-6 lg:px-8">
                        <Link
                            href={edukasiIndex()}
                            className="inline-flex items-center gap-1.5 font-semibold text-amber-300 transition hover:text-amber-200"
                        >
                            <ArrowLeft className="size-3.5" /> Kembali ke
                            Edukasi K3
                        </Link>
                        <span className="text-white/30">/</span>
                        <span>{session.program.name}</span>
                        {session.category && (
                            <>
                                <span className="text-white/30">/</span>
                                <span className="font-semibold text-slate-100">
                                    {session.category.name}
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-8">
                        <article className="overflow-hidden rounded-2xl border border-[#D6DFE9] bg-white shadow-xs">
                            {session.cover_image_url && (
                                <div className="aspect-[16/7] w-full overflow-hidden bg-[#0F2744]">
                                    <img
                                        src={session.cover_image_url}
                                        alt={session.title}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            )}

                            <div className="p-6 sm:p-8">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="inline-flex items-center gap-1 rounded-md bg-[#0F2744] px-2.5 py-1 text-xs font-bold text-amber-300">
                                        <Radio className="size-3" />{' '}
                                        {session.display_label}
                                    </span>
                                    {session.category && (
                                        <span className="rounded-md bg-[#E9EEF5] px-2.5 py-1 text-xs font-semibold text-[#0C6C41]">
                                            {session.category.name}
                                        </span>
                                    )}
                                </div>

                                <h1 className="mt-4 font-heading text-2xl leading-snug font-extrabold text-[#0B1F3A] sm:text-3xl">
                                    {session.title}
                                </h1>

                                <dl className="mt-5 grid gap-3 rounded-xl border border-[#D6DFE9] bg-[#F3F5F8] p-4 text-xs sm:grid-cols-2 sm:text-sm">
                                    <div className="flex items-start gap-2.5">
                                        <Calendar className="mt-0.5 size-4 shrink-0 text-[#0C6C41]" />
                                        <div>
                                            <dt className="text-xs text-slate-600">
                                                Tanggal Pelaksanaan
                                            </dt>
                                            <dd className="font-semibold text-[#0F2744]">
                                                {session.session_date}
                                            </dd>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-2.5">
                                        <Clock className="mt-0.5 size-4 shrink-0 text-[#0C6C41]" />
                                        <div>
                                            <dt className="text-xs text-slate-600">
                                                Waktu
                                            </dt>
                                            <dd className="font-semibold text-[#0F2744]">
                                                {session.start_time
                                                    ? `${session.start_time}${session.end_time ? ` – ${session.end_time}` : ''} WIB`
                                                    : session.program
                                                          .schedule_summary}
                                            </dd>
                                        </div>
                                    </div>
                                    {session.speaker_name && (
                                        <div className="flex items-start gap-2.5">
                                            <User className="mt-0.5 size-4 shrink-0 text-[#0C6C41]" />
                                            <div>
                                                <dt className="text-xs text-slate-600">
                                                    Narasumber
                                                </dt>
                                                <dd className="font-semibold text-[#0F2744]">
                                                    {session.speaker_name}
                                                    {session.speaker_title && (
                                                        <span className="block text-xs font-normal text-slate-600">
                                                            {
                                                                session.speaker_title
                                                            }
                                                        </span>
                                                    )}
                                                </dd>
                                            </div>
                                        </div>
                                    )}
                                    {session.location && (
                                        <div className="flex items-start gap-2.5">
                                            <MapPin className="mt-0.5 size-4 shrink-0 text-[#0C6C41]" />
                                            <div>
                                                <dt className="text-xs text-slate-600">
                                                    Lokasi / Media
                                                </dt>
                                                <dd className="font-semibold text-[#0F2744]">
                                                    {session.location}
                                                </dd>
                                            </div>
                                        </div>
                                    )}
                                </dl>

                                {session.summary && (
                                    <div className="mt-6">
                                        <h2 className="font-heading text-sm font-bold text-slate-600">
                                            Ringkasan Materi &amp; Pembahasan
                                        </h2>
                                        <K3RichTextViewer
                                            content={session.summary}
                                            className="mt-2 text-sm leading-relaxed text-slate-700"
                                        />
                                    </div>
                                )}

                                {/* Video Recording Section */}
                                {(session.youtube_embed_url ||
                                    session.has_local_recording) && (
                                    <div className="mt-7 border-t border-[#D6DFE9] pt-6">
                                        <h2 className="flex items-center gap-2 font-heading text-base font-bold text-[#0F2744]">
                                            <Film className="size-5 text-[#0C6C41]" />{' '}
                                            Rekaman Video Sesi
                                        </h2>

                                        {session.youtube_embed_url ? (
                                            <div className="mt-3 overflow-hidden rounded-xl border border-[#D6DFE9] bg-black">
                                                <div className="aspect-video w-full">
                                                    <iframe
                                                        src={
                                                            session.youtube_embed_url
                                                        }
                                                        title={session.title}
                                                        className="h-full w-full"
                                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                        allowFullScreen
                                                    />
                                                </div>
                                            </div>
                                        ) : session.recording_stream_url ? (
                                            <div className="mt-3 overflow-hidden rounded-xl border border-[#D6DFE9] bg-black">
                                                <video
                                                    controls
                                                    preload="metadata"
                                                    className="aspect-video w-full"
                                                    src={
                                                        session.recording_stream_url
                                                    }
                                                />
                                            </div>
                                        ) : (
                                            <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
                                                <div className="flex items-center gap-2 font-bold">
                                                    <Lock className="size-4 text-amber-700" />
                                                    Rekaman Internal Pegawai
                                                </div>
                                                <p className="mt-1">
                                                    Rekaman video internal sesi
                                                    ini hanya tersedia untuk
                                                    pegawai Direktorat / Penguji
                                                    K3 yang sudah disetujui
                                                    Admin.
                                                </p>
                                                {!user && (
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        className="mt-3 bg-[#0F2744] text-white"
                                                    >
                                                        <Link href={login()}>
                                                            <LogIn className="mr-1.5 size-3.5" />{' '}
                                                            Masuk Akun Pegawai
                                                        </Link>
                                                    </Button>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </article>
                    </div>

                    <aside className="space-y-5 lg:col-span-4">
                        {/* Meeting & Agenda links */}
                        {(session.meeting_url || session.article) && (
                            <div className="space-y-3 rounded-2xl border border-[#D6DFE9] bg-white p-5">
                                <h2 className="font-heading text-sm font-bold text-[#0F2744]">
                                    Tautan Terkait Sesi
                                </h2>
                                {session.meeting_url && (
                                    <Button
                                        asChild
                                        className="min-h-[48px] w-full bg-[#0C6C41] text-white hover:bg-[#095633]"
                                    >
                                        <a
                                            href={session.meeting_url}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            <Video className="mr-2 size-4" />
                                            Gabung Ruang Meeting{' '}
                                            <ExternalLink className="ml-1.5 size-3.5" />
                                        </a>
                                    </Button>
                                )}
                                {session.article && (
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="min-h-[48px] w-full border-[#D6DFE9] bg-[#F3F5F8] text-[#0F2744]"
                                    >
                                        <Link
                                            href={artikelShow(
                                                session.article.slug,
                                            )}
                                        >
                                            <Newspaper className="mr-2 size-4 text-[#0C6C41]" />
                                            Lihat Agenda di Artikel &amp; Berita
                                        </Link>
                                    </Button>
                                )}
                            </div>
                        )}

                        {/* Attached Education Materials */}
                        <div className="rounded-2xl border border-[#D6DFE9] bg-white p-5">
                            <h2 className="flex items-center gap-2 font-heading text-sm font-bold text-[#0F2744]">
                                <FileText className="size-4 text-[#0C6C41]" />{' '}
                                Materi Presentasi ({session.materials.length})
                            </h2>

                            {session.materials.length === 0 ? (
                                <p className="mt-2 text-xs text-slate-600">
                                    Belum ada berkas materi presentasi yang
                                    dilampirkan untuk sesi ini.
                                </p>
                            ) : (
                                <div className="mt-3 space-y-2.5">
                                    {session.materials.map((mat) => (
                                        <div
                                            key={mat.id}
                                            className="rounded-xl border border-[#D6DFE9] bg-[#F3F5F8] p-3.5"
                                        >
                                            <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                                                <span className="text-[#0C6C41]">
                                                    {mat.document_number ??
                                                        'Materi Edukasi'}
                                                </span>
                                                {mat.is_internal_only && (
                                                    <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 text-xs text-amber-800">
                                                        <Lock className="size-2.5" />
                                                        {canViewInternal
                                                            ? 'Internal'
                                                            : 'Pegawai'}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="mt-1 line-clamp-2 text-xs font-bold text-[#0F2744]">
                                                {mat.title}
                                            </p>
                                            {mat.file_size_label && (
                                                <p className="mt-1 text-xs text-slate-600">
                                                    PDF &bull;{' '}
                                                    {mat.file_size_label}
                                                </p>
                                            )}

                                            <div className="mt-3">
                                                {mat.is_internal_only &&
                                                !canViewInternal ? (
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        className="w-full bg-[#0F2744] text-xs text-white hover:bg-[#1A365D]"
                                                    >
                                                        <Link
                                                            href={
                                                                user
                                                                    ? '/status-akun'
                                                                    : login()
                                                            }
                                                        >
                                                            <LogIn className="mr-1.5 size-3.5" />
                                                            {user
                                                                ? 'Lihat Status Akun'
                                                                : 'Masuk untuk Buka PDF'}
                                                        </Link>
                                                    </Button>
                                                ) : (
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        className="w-full bg-[#0C6C41] text-xs text-white hover:bg-[#095633]"
                                                    >
                                                        <a
                                                            href={
                                                                mat.stream_url
                                                            }
                                                            target="_blank"
                                                            rel="noreferrer"
                                                        >
                                                            <Download className="mr-1.5 size-3.5" />
                                                            Buka / Unduh PDF
                                                        </a>
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {relatedSessions.length > 0 && (
                            <div className="rounded-2xl border border-[#D6DFE9] bg-white p-5">
                                <h3 className="font-heading text-sm font-bold text-[#0F2744]">
                                    Sesi Lainnya dalam Program Ini
                                </h3>
                                <div className="mt-3 space-y-2.5">
                                    {relatedSessions.map((rel) => (
                                        <Link
                                            key={rel.id}
                                            href={edukasiSessionShow(rel.slug)}
                                            className="block rounded-xl border border-[#D6DFE9] bg-[#F3F5F8] p-3 transition hover:border-[#0C6C41]/60"
                                        >
                                            <div className="flex items-center justify-between text-xs font-semibold text-[#0C6C41]">
                                                <span>{rel.display_label}</span>
                                                <span>{rel.session_date}</span>
                                            </div>
                                            <p className="mt-1 line-clamp-2 text-xs font-bold text-[#0F2744]">
                                                {rel.title}
                                            </p>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </>
    );
}
