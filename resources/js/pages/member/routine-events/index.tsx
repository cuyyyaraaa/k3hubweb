import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarClock,
    Clock,
    ExternalLink,
    FileText,
    Film,
    MapPin,
    PlayCircle,
    Radio,
    RotateCcw,
    User,
    Youtube,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import {
    index as routineEventsIndex,
    show as routineEventShow,
} from '@/routes/member/routine-events';
import type { Paginated } from '@/types';

type ProgramCard = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    schedule_summary: string;
    default_location: string | null;
    default_meeting_url: string | null;
    sessions_count: number;
};

type SessionCard = {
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
    session_full_date: string;
    session_day: string;
    session_month: string;
    is_upcoming: boolean;
    timing_status: 'ongoing' | 'upcoming' | 'past';
    relative_time_label: string;
    start_time: string | null;
    end_time: string | null;
    location: string | null;
    meeting_url: string | null;
    recording_type: string;
    recording_type_label: string;
    has_recording: boolean;
    documents_count: number;
    program: { name: string; slug: string };
    category: { name: string; slug: string } | null;
};

type TimeContext = {
    now_label: string;
    date_label: string;
    timezone: string;
};

type Props = {
    programs: ProgramCard[];
    upcomingSessions: SessionCard[];
    sessions: Paginated<SessionCard>;
    categories: { id: number; name: string; slug: string }[];
    years: number[];
    timeContext: TimeContext;
    filters: {
        q: string;
        program: string;
        category: string;
        year: string;
        media: string;
    };
};

export default function MemberRoutineEventsIndex({
    programs,
    upcomingSessions,
    sessions,
    categories,
    years,
    timeContext,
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

        router.get(routineEventsIndex().url, clean, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    const resetFilters = () => {
        setQ('');
        router.get(routineEventsIndex().url);
    };

    return (
        <>
            <Head title="Acara Rutin" />

            <div className="space-y-6 p-4 sm:p-6">
                {/* Header Banner */}
                <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#0B1F3A] via-[#0F2744] to-[#1A365D] p-6 text-slate-100">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-0.5 text-xs font-semibold text-emerald-200">
                                <Radio className="size-3.5" /> Portal Edukasi
                                Pegawai
                            </span>
                            <h1 className="mt-2 font-heading text-2xl font-bold">
                                Acara Rutin Direktorat
                            </h1>
                            <p className="mt-1 max-w-2xl text-xs text-slate-300 sm:text-sm">
                                Jadwal rutin mingguan seperti Sharing Session
                                RADAR dan ReSTok, lengkap dengan tautan
                                pertemuan, dokumen presentasi PDF, serta rekaman
                                sesi.
                            </p>
                        </div>
                        <div className="shrink-0 text-right text-xs text-slate-300">
                            <div>Program Aktif</div>
                            <div className="font-heading text-2xl font-extrabold text-emerald-300">
                                {programs.length}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Program Cards Strip */}
                {programs.length > 0 && (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {programs.map((program) => {
                            const isSelected = filters.program === program.slug;
                            return (
                                <div
                                    key={program.id}
                                    className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                                        isSelected
                                            ? 'border-[#0C6C41] bg-emerald-50/70 shadow-xs'
                                            : 'border-slate-300/80 bg-[#E9EEF5] hover:border-[#0F2744]/40'
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-start justify-between gap-2">
                                            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2744]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0F2744]">
                                                <CalendarClock className="size-3.5 text-[#0C6C41]" />
                                                {program.schedule_summary}
                                            </span>
                                            <span className="text-xs font-semibold text-slate-600">
                                                {program.sessions_count} sesi
                                            </span>
                                        </div>
                                        <h2 className="mt-2.5 font-heading text-base font-bold text-[#0F2744]">
                                            {program.name}
                                        </h2>
                                        {program.default_location && (
                                            <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-slate-600">
                                                <MapPin className="size-3.5 shrink-0 text-[#0C6C41]" />
                                                {program.default_location}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-300/60 pt-3">
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant={
                                                isSelected
                                                    ? 'default'
                                                    : 'outline'
                                            }
                                            onClick={() =>
                                                applyFilter({
                                                    program: isSelected
                                                        ? ''
                                                        : program.slug,
                                                })
                                            }
                                            className={
                                                isSelected
                                                    ? 'bg-[#0F2744] text-xs text-slate-100'
                                                    : 'border-slate-300 bg-[#FAFBFD] text-xs'
                                            }
                                        >
                                            {isSelected
                                                ? 'Tampilkan Semua'
                                                : 'Filter Sesi Program'}
                                        </Button>
                                        {program.default_meeting_url && (
                                            <Button
                                                asChild
                                                size="sm"
                                                className="bg-[#0C6C41] text-xs text-slate-100 hover:bg-[#095633]"
                                            >
                                                <a
                                                    href={
                                                        program.default_meeting_url
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    Link Meeting{' '}
                                                    <ExternalLink className="ml-1 size-3" />
                                                </a>
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Upcoming Sessions Highlight */}
                {!filters.q && (
                    <section className="rounded-2xl border border-emerald-300/80 bg-emerald-50/50 p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                                    Jadwal Mendatang
                                </h2>
                                <p className="text-xs text-slate-600">
                                    Sesi edukasi rutin terdekat berdasarkan
                                    waktu server WIB.
                                </p>
                            </div>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-[#FAFBFD] px-3 py-1 text-xs font-semibold text-slate-700">
                                <Clock className="size-3.5 text-[#0C6C41]" />
                                {timeContext.now_label}
                            </span>
                        </div>

                        {upcomingSessions.length === 0 ? (
                            <div className="mt-4 rounded-xl border border-emerald-200 bg-[#FAFBFD] p-4 text-xs leading-relaxed text-slate-600">
                                Belum ada pengumuman topik sesi mendatang per{' '}
                                <strong>{timeContext.date_label}</strong>.
                                Jadwal rutin berlangsung setiap{' '}
                                <strong>Rabu pukul 08.30 WIB</strong> (Sharing
                                Session RADAR) dan{' '}
                                <strong>Kamis pukul 09.00 WIB</strong> (ReSTok).
                            </div>
                        ) : (
                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                {upcomingSessions.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex gap-4 rounded-xl border border-emerald-200 bg-[#FAFBFD] p-4 shadow-xs"
                                    >
                                        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#0F2744] text-slate-100">
                                            <span className="text-lg leading-none font-extrabold">
                                                {item.session_day}
                                            </span>
                                            <span className="mt-0.5 text-[10px] font-semibold text-emerald-300 uppercase">
                                                {item.session_month}
                                            </span>
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                                                <span className="rounded bg-[#0C6C41]/15 px-2 py-0.5 text-[#0C6C41]">
                                                    {item.display_label}
                                                </span>
                                                <span
                                                    className={`rounded px-2 py-0.5 ${
                                                        item.timing_status ===
                                                        'ongoing'
                                                            ? 'bg-emerald-600 text-white'
                                                            : 'bg-amber-100 text-amber-900'
                                                    }`}
                                                >
                                                    {item.relative_time_label}
                                                </span>
                                            </div>
                                            <p className="mt-1 inline-flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-slate-600">
                                                <span>
                                                    {item.session_full_date}
                                                </span>
                                                {item.start_time && (
                                                    <span className="inline-flex items-center gap-1">
                                                        &bull;{' '}
                                                        <Clock className="size-3 text-[#0C6C41]" />
                                                        {item.start_time}
                                                        {item.end_time
                                                            ? ` – ${item.end_time}`
                                                            : ''}{' '}
                                                        WIB
                                                    </span>
                                                )}
                                            </p>
                                            <Link
                                                href={routineEventShow(
                                                    item.slug,
                                                )}
                                                className="mt-1 block font-heading text-sm font-bold text-[#0F2744] hover:text-[#0C6C41]"
                                            >
                                                {item.title}
                                            </Link>
                                            {item.speaker_name && (
                                                <p className="mt-1 text-xs text-slate-600">
                                                    Narasumber:{' '}
                                                    {item.speaker_name}
                                                </p>
                                            )}
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    variant="outline"
                                                    className="border-slate-300 bg-[#F3F5F8] text-xs"
                                                >
                                                    <Link
                                                        href={routineEventShow(
                                                            item.slug,
                                                        )}
                                                    >
                                                        Buka Sesi &amp; Materi{' '}
                                                        <ArrowRight className="ml-1 size-3" />
                                                    </Link>
                                                </Button>
                                                {item.meeting_url && (
                                                    <Button
                                                        asChild
                                                        size="sm"
                                                        className="bg-[#0C6C41] text-xs text-slate-100 hover:bg-[#095633]"
                                                    >
                                                        <a
                                                            href={
                                                                item.meeting_url
                                                            }
                                                            target="_blank"
                                                            rel="noreferrer"
                                                        >
                                                            Gabung Meeting{' '}
                                                            <ExternalLink className="ml-1 size-3" />
                                                        </a>
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                {/* Search & Filters */}
                <div className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-4">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <K3SearchBar
                            value={q}
                            onChange={setQ}
                            onSubmit={handleSearch}
                            onClear={() => {
                                setQ('');
                                applyFilter({ q: '' });
                            }}
                            placeholder="Cari topik, narasumber, atau ringkasan sesi..."
                            size="sm"
                            className="w-full lg:max-w-sm"
                        />

                        <div className="flex flex-wrap items-center gap-2">
                            <div className="w-44">
                                <K3Select
                                    value={filters.program}
                                    onValueChange={(val) =>
                                        applyFilter({ program: val })
                                    }
                                    emptyOptionLabel="Semua Program"
                                    options={programs.map((p) => ({
                                        value: p.slug,
                                        label: p.name,
                                    }))}
                                />
                            </div>
                            <div className="w-44">
                                <K3Select
                                    value={filters.category}
                                    onValueChange={(val) =>
                                        applyFilter({ category: val })
                                    }
                                    emptyOptionLabel="Semua Bidang"
                                    options={categories.map((c) => ({
                                        value: c.slug,
                                        label: c.name,
                                    }))}
                                />
                            </div>
                            <div className="w-32">
                                <K3Select
                                    value={filters.year}
                                    onValueChange={(val) =>
                                        applyFilter({ year: val })
                                    }
                                    emptyOptionLabel="Semua Tahun"
                                    options={years.map((y) => ({
                                        value: String(y),
                                        label: String(y),
                                    }))}
                                />
                            </div>
                            <div className="w-40">
                                <K3Select
                                    value={filters.media}
                                    onValueChange={(val) =>
                                        applyFilter({ media: val })
                                    }
                                    emptyOptionLabel="Semua Media"
                                    options={[
                                        {
                                            value: 'recording',
                                            label: 'Ada Rekaman',
                                        },
                                        {
                                            value: 'presentation',
                                            label: 'Ada Presentasi PDF',
                                        },
                                    ]}
                                />
                            </div>
                            {(filters.q ||
                                filters.program ||
                                filters.category ||
                                filters.year ||
                                filters.media) && (
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    onClick={resetFilters}
                                    className="text-xs text-slate-600"
                                >
                                    <RotateCcw className="mr-1 size-3.5" />{' '}
                                    Reset
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sessions Archive Grid */}
                <div>
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                            Daftar &amp; Arsip Sesi ({sessions.total})
                        </h2>
                    </div>

                    {sessions.data.length > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {sessions.data.map((session) => (
                                <Link
                                    key={session.id}
                                    href={routineEventShow(session.slug)}
                                    className="group flex flex-col justify-between rounded-2xl border border-slate-300/80 bg-[#FAFBFD] p-5 transition hover:border-[#0C6C41]/60 hover:shadow-xs"
                                >
                                    <div>
                                        {session.cover_image_url && (
                                            <div className="mb-3 aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#E9EEF5]">
                                                <img
                                                    src={
                                                        session.cover_image_url
                                                    }
                                                    alt={session.title}
                                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                                                />
                                            </div>
                                        )}
                                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                                            <span className="rounded-md bg-[#0F2744]/10 px-2 py-0.5 text-[#0F2744]">
                                                {session.display_label}
                                            </span>
                                            <span
                                                className={
                                                    session.is_upcoming
                                                        ? 'rounded-md bg-emerald-100 px-2 py-0.5 text-emerald-800'
                                                        : 'text-slate-600'
                                                }
                                            >
                                                {session.session_date}
                                            </span>
                                        </div>

                                        <h3 className="mt-2.5 font-heading text-base font-bold text-[#0F2744] group-hover:text-[#0C6C41]">
                                            {session.title}
                                        </h3>

                                        {session.speaker_name && (
                                            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-600">
                                                <User className="size-3.5 shrink-0 text-slate-500" />
                                                <span className="line-clamp-1">
                                                    {session.speaker_name}
                                                </span>
                                            </p>
                                        )}

                                        {session.summary && (
                                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                                                {session.summary}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-[11px] font-semibold">
                                        <div className="flex flex-wrap items-center gap-1.5">
                                            {session.documents_count > 0 ? (
                                                <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-sky-800">
                                                    <FileText className="size-3" />
                                                    {session.documents_count}{' '}
                                                    PDF
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-slate-500">
                                                    <FileText className="size-3" />
                                                    Tanpa PDF
                                                </span>
                                            )}
                                            {session.recording_type ===
                                                'youtube' && (
                                                <span className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2 py-0.5 text-red-700">
                                                    <Youtube className="size-3" />
                                                    YouTube
                                                </span>
                                            )}
                                            {session.recording_type ===
                                                'file' && (
                                                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-emerald-800">
                                                    <Film className="size-3" />
                                                    Video
                                                </span>
                                            )}
                                            {!session.has_recording && (
                                                <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-slate-500">
                                                    <PlayCircle className="size-3" />
                                                    Tanpa Rekaman
                                                </span>
                                            )}
                                        </div>

                                        <span className="text-[#0C6C41]">
                                            Buka &rarr;
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-[#E9EEF5]/60 p-10 text-center text-sm text-slate-600">
                            Belum ada sesi acara rutin yang sesuai filter.
                        </div>
                    )}

                    {sessions.last_page > 1 && (
                        <div className="mt-6 flex flex-wrap justify-center gap-1.5">
                            {sessions.links.map((link, idx) =>
                                link.url ? (
                                    <Link
                                        key={idx}
                                        href={link.url}
                                        className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                                            link.active
                                                ? 'bg-[#0F2744] text-slate-100'
                                                : 'border border-slate-200 bg-[#FAFBFD] text-slate-700'
                                        }`}
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                ) : null,
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

MemberRoutineEventsIndex.layout = {
    breadcrumbs: [
        { title: 'Dasbor Pegawai', href: dashboard() },
        { title: 'Acara Rutin', href: routineEventsIndex() },
    ],
};
