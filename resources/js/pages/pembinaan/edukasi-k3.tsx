import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarClock,
    Clock,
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
import { FadeInSection } from '@/components/fade-in-section';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import { home } from '@/routes';
import { index as artikelIndex } from '@/routes/artikel';
import { index as edukasiIndex } from '@/routes/edukasi';
import { show as edukasiSessionShow } from '@/routes/edukasi/session';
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
    detail_url: string;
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
    materials_count: number;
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

export default function EdukasiK3Index({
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
        const cleanParams: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v) {
                cleanParams[k] = v;
            }
        });

        router.get(edukasiIndex().url, cleanParams, {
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
        router.get(edukasiIndex().url);
    };

    return (
        <>
            <Head title="Edukasi K3 & Acara Rutin" />

            {/* HERO */}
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
                        <Link href={home()} className="hover:text-amber-300">
                            Beranda
                        </Link>
                        <span className="text-white/30">/</span>
                        <span>Pembinaan &amp; E-Learning</span>
                        <span className="text-white/30">/</span>
                        <span className="font-semibold text-amber-300">
                            Edukasi K3
                        </span>
                    </nav>

                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                        <div className="max-w-3xl">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#0C6C41]/25 px-3 py-1 text-xs font-bold text-emerald-200">
                                <Radio className="size-3.5" /> Acara Rutin &amp;
                                Pustaka Edukasi K3
                            </span>
                            <h1 className="mt-3 font-heading text-2xl font-extrabold sm:text-4xl">
                                Edukasi K3 &amp; Acara Rutin
                            </h1>
                            <p className="mt-2 text-sm leading-relaxed text-slate-300">
                                Pusat jadwal dan materi{' '}
                                <strong>Sharing Session RADAR</strong>,{' '}
                                <strong>ReSTok</strong>, serta pustaka bahan
                                paparan edukasi K3 terbuka bagi publik maupun
                                pegawai Kemnaker.
                            </p>
                        </div>

                        <Link
                            href={artikelIndex({ query: { type: 'agenda' } })}
                            className="inline-flex min-h-[48px] w-fit shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-slate-100 transition hover:bg-white/20"
                        >
                            Lihat di Artikel &amp; Agenda{' '}
                            <ArrowRight className="size-3.5" />
                        </Link>
                    </div>
                </FadeInSection>
            </section>

            <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
                {/* Programs Grid */}
                {programs.length > 0 && (
                    <section>
                        <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                            Program Edukasi Rutin Berjalan
                        </h2>
                        <div className="mt-3 grid gap-4 md:grid-cols-2">
                            {programs.map((program) => {
                                const isActive =
                                    filters.program === program.slug;
                                return (
                                    <div
                                        key={program.id}
                                        className={`rounded-2xl border p-5 transition ${
                                            isActive
                                                ? 'border-[#0C6C41] bg-emerald-50/40 shadow-sm'
                                                : 'border-[#D6DFE9] bg-white'
                                        }`}
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C6C41]/10 px-2.5 py-0.5 text-xs font-bold text-[#0C6C41]">
                                                    <Radio className="size-3" />{' '}
                                                    {program.schedule_summary}
                                                </span>
                                                <h3 className="mt-2 font-heading text-base font-bold text-[#0B1F3A] sm:text-lg">
                                                    {program.name}
                                                </h3>
                                            </div>
                                            <span className="shrink-0 rounded-lg bg-[#EDF1F7] px-2.5 py-1 text-xs font-bold text-[#0F2744]">
                                                {program.sessions_count} Sesi
                                            </span>
                                        </div>

                                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#D6DFE9] pt-3 text-xs">
                                            {program.default_location && (
                                                <span className="inline-flex items-center gap-1 text-slate-600">
                                                    <MapPin className="size-3.5 text-[#0C6C41]" />
                                                    {program.default_location}
                                                </span>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    applyFilter({
                                                        program: isActive
                                                            ? ''
                                                            : program.slug,
                                                    })
                                                }
                                                className="cursor-pointer font-bold text-[#0F2744] hover:text-[#0C6C41]"
                                            >
                                                {isActive
                                                    ? 'Tampilkan Semua Program'
                                                    : 'Saring Sesi Program →'}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* Upcoming Sessions Highlight with WIB Time Context */}
                {!filters.q && (
                    <section>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-[#0F2744]">
                                <CalendarClock className="size-5 text-[#0C6C41]" />
                                Jadwal Sesi Terdekat
                            </h2>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D6DFE9] bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                                <Clock className="size-3.5 text-[#0C6C41]" />
                                Acuan waktu: {timeContext.now_label}
                            </span>
                        </div>

                        {upcomingSessions.length === 0 ? (
                            <div className="mt-3 rounded-2xl border border-[#D6DFE9] bg-white p-5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                <p className="font-bold text-[#0F2744]">
                                    Belum ada pengumuman topik sesi mendatang
                                    per {timeContext.date_label}.
                                </p>
                                <p className="mt-1">
                                    Jadwal rutin berlangsung setiap{' '}
                                    <strong>Rabu pukul 08.30 WIB</strong>{' '}
                                    (Sharing Session RADAR via Zoom Meeting) dan{' '}
                                    <strong>Kamis pukul 09.00 WIB</strong>{' '}
                                    (ReSTok via Live TikTok @binapengujiank3).
                                    Arsip sesi yang telah terlaksana tersedia di
                                    bawah.
                                </p>
                            </div>
                        ) : (
                            <div className="mt-3 grid gap-4 md:grid-cols-2">
                                {upcomingSessions.map((session) => (
                                    <Link
                                        key={session.id}
                                        href={edukasiSessionShow(session.slug)}
                                        className="group flex items-start gap-4 rounded-2xl border border-[#0C6C41]/30 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-[#0C6C41] hover:shadow-md"
                                    >
                                        <div className="flex w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#0F2744] py-2.5 text-center text-slate-100">
                                            <span className="text-lg leading-none font-extrabold">
                                                {session.session_day}
                                            </span>
                                            <span className="mt-1 text-xs font-semibold text-amber-300">
                                                {session.session_month}
                                            </span>
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="rounded-md bg-[#0C6C41]/10 px-2 py-0.5 text-xs font-bold text-[#0C6C41]">
                                                    {session.display_label}
                                                </span>
                                                <span
                                                    className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                                                        session.timing_status ===
                                                        'ongoing'
                                                            ? 'bg-emerald-600 text-white'
                                                            : 'bg-amber-100 text-amber-900'
                                                    }`}
                                                >
                                                    {
                                                        session.relative_time_label
                                                    }
                                                </span>
                                            </div>
                                            <p className="mt-1 inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-600">
                                                <span>
                                                    {session.session_full_date}
                                                </span>
                                                {session.start_time && (
                                                    <span className="inline-flex items-center gap-1">
                                                        &bull;{' '}
                                                        <Clock className="size-3 text-[#0C6C41]" />
                                                        {session.start_time}
                                                        {session.end_time
                                                            ? ` – ${session.end_time}`
                                                            : ''}{' '}
                                                        WIB
                                                    </span>
                                                )}
                                            </p>
                                            <h3 className="mt-1 line-clamp-2 font-heading text-sm font-bold text-[#0B1F3A] group-hover:text-[#0C6C41] sm:text-base">
                                                {session.title}
                                            </h3>
                                            {session.speaker_name && (
                                                <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-600">
                                                    <User className="size-3" />
                                                    {session.speaker_name}
                                                </p>
                                            )}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                {/* Filter Bar */}
                <section className="rounded-2xl border border-[#D6DFE9] bg-white p-4">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                        <K3SearchBar
                            value={q}
                            onChange={setQ}
                            onSubmit={handleSearch}
                            onClear={() => {
                                setQ('');
                                applyFilter({ q: '' });
                            }}
                            placeholder="Cari sesi acara rutin, narasumber, atau materi edukasi..."
                            className="flex-1"
                        />

                        <div className="flex flex-wrap gap-2">
                            <div className="w-40">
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
                                    options={years.map((yr) => ({
                                        value: String(yr),
                                        label: String(yr),
                                    }))}
                                />
                            </div>
                            <div className="w-44">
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
                                            label: 'Ada Materi Slide',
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
                                    variant="outline"
                                    onClick={resetFilters}
                                    className="min-h-[48px] border-[#D6DFE9] bg-[#F3F5F8] text-xs"
                                >
                                    <RotateCcw className="mr-1 size-3.5" />{' '}
                                    Reset
                                </Button>
                            )}
                        </div>
                    </div>
                </section>

                {/* Sessions Archive Grid */}
                <section>
                    <div className="flex items-center justify-between">
                        <h2 className="font-heading text-lg font-bold text-[#0F2744]">
                            Arsip &amp; Sesi Acara Rutin ({sessions.total})
                        </h2>
                    </div>

                    {sessions.data.length === 0 ? (
                        <div className="mt-4 rounded-2xl border border-[#D6DFE9] bg-white p-10 text-center text-sm text-slate-600">
                            Belum ada sesi acara rutin yang sesuai dengan
                            filter.
                        </div>
                    ) : (
                        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {sessions.data.map((session) => (
                                <Link
                                    key={session.id}
                                    href={edukasiSessionShow(session.slug)}
                                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D6DFE9] bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#0C6C41]/60 hover:shadow-md"
                                >
                                    <div>
                                        <div className="aspect-[16/9] w-full overflow-hidden bg-[#0F2744]">
                                            {session.cover_image_url ? (
                                                <img
                                                    src={
                                                        session.cover_image_url
                                                    }
                                                    alt={session.title}
                                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                                                />
                                            ) : (
                                                <div className="portal-hero flex h-full w-full flex-col items-center justify-center p-4 text-center text-slate-200">
                                                    <Radio className="size-8 text-amber-300" />
                                                    <span className="mt-2 text-xs font-bold text-emerald-300">
                                                        {session.display_label}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-5">
                                            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                                                <span className="rounded-md bg-[#0F2744]/10 px-2 py-0.5 text-[#0F2744]">
                                                    {session.display_label}
                                                </span>
                                                <span className="text-slate-600">
                                                    {session.session_date}
                                                </span>
                                            </div>
                                            <h3 className="mt-2 line-clamp-2 font-heading text-base font-bold text-[#0B1F3A] group-hover:text-[#0C6C41]">
                                                {session.title}
                                            </h3>
                                            {session.speaker_name && (
                                                <p className="mt-1.5 truncate text-xs text-slate-600">
                                                    Narasumber:{' '}
                                                    {session.speaker_name}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-2 border-t border-[#D6DFE9] bg-[#F3F5F8]/60 px-5 py-3 text-xs font-semibold text-slate-600">
                                        <div className="flex items-center gap-3">
                                            {session.has_recording && (
                                                <span className="inline-flex items-center gap-1 text-[#0C6C41]">
                                                    {session.recording_type ===
                                                    'youtube' ? (
                                                        <Youtube className="size-3.5" />
                                                    ) : (
                                                        <Film className="size-3.5" />
                                                    )}
                                                    Rekaman
                                                </span>
                                            )}
                                            <span className="inline-flex items-center gap-1">
                                                <FileText className="size-3.5 text-[#0F2744]" />
                                                {session.materials_count > 0
                                                    ? `${session.materials_count} Materi PDF`
                                                    : 'Belum ada PDF'}
                                            </span>
                                        </div>
                                        <span className="inline-flex items-center gap-1 text-[#0F2744] group-hover:text-[#0C6C41]">
                                            Buka Sesi{' '}
                                            <PlayCircle className="size-3.5" />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {sessions.last_page > 1 && (
                        <div className="mt-6 flex flex-wrap justify-center gap-1.5">
                            {sessions.links.map((link, idx) =>
                                link.url ? (
                                    <Link
                                        key={idx}
                                        href={link.url}
                                        className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                                            link.active
                                                ? 'bg-[#0F2744] text-slate-100'
                                                : 'border border-[#D6DFE9] bg-white text-slate-700 hover:bg-slate-200'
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
                </section>
            </div>
        </>
    );
}
