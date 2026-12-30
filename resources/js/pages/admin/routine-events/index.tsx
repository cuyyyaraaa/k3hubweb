import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    AlertTriangle,
    CalendarClock,
    CheckCircle2,
    ExternalLink,
    FileText,
    Film,
    HardDrive,
    Link2,
    MapPin,
    Newspaper,
    Pencil,
    Plus,
    Radio,
    Save,
    Sparkles,
    Trash2,
    Youtube,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import InputError from '@/components/input-error';
import { ContentStatusBadge } from '@/components/k3-badges';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { dashboard } from '@/routes';
import {
    create as createSession,
    destroy as destroySession,
    edit as editSession,
    index as adminRoutineEventsIndex,
} from '@/routes/admin/routine-events';
import {
    destroy as destroyProgram,
    store as storeProgram,
    update as updateProgram,
} from '@/routes/admin/routine-programs';
import { show as memberRoutineEventShow } from '@/routes/member/routine-events';
import type { OptionItem, Paginated } from '@/types';

type ProgramRow = {
    id: number;
    name: string;
    slug: string;
    description: string;
    schedule_day: string;
    schedule_time: string;
    recurrence: string;
    recurrence_label: string;
    schedule_summary: string;
    default_location: string;
    default_meeting_url: string;
    is_active: boolean;
    sort_order: number;
    sessions_count: number;
};

type SessionRow = {
    id: number;
    slug: string;
    title: string;
    edition_number: number | null;
    display_label: string;
    program_name: string;
    category_name: string;
    speaker_name: string | null;
    session_date: string;
    status: string;
    status_label: string;
    recording_type: string;
    recording_type_label: string;
    has_recording_file?: boolean;
    recording_size_label: string | null;
    has_agenda: boolean;
    article_slug: string | null;
    documents_count: number;
};

type StorageUsage = {
    bytes: number;
    formatted: string;
    file_count: number;
    youtube_count: number;
};

type Props = {
    programs: ProgramRow[];
    sessions: Paginated<SessionRow>;
    storageUsage: StorageUsage;
    recurrenceOptions: OptionItem[];
    contentStatuses: OptionItem[];
    recordingTypes: OptionItem[];
    filters: {
        q: string;
        program: string;
        status: string;
        recording_type: string;
    };
};

export default function AdminRoutineEventsIndex({
    programs,
    sessions,
    storageUsage,
    recurrenceOptions,
    contentStatuses,
    recordingTypes,
    filters,
}: Props) {
    const [q, setQ] = useState(filters.q);
    const [programModalOpen, setProgramModalOpen] = useState(false);
    const [editingProgram, setEditingProgram] = useState<ProgramRow | null>(
        null,
    );
    const [deletingProgram, setDeletingProgram] = useState<ProgramRow | null>(
        null,
    );
    const [deletingSession, setDeletingSession] = useState<SessionRow | null>(
        null,
    );
    const [deleteSessionDocs, setDeleteSessionDocs] = useState(false);

    const programForm = useForm({
        name: '',
        description: '',
        schedule_day: '',
        schedule_time: '',
        recurrence: 'weekly',
        default_location: '',
        default_meeting_url: '',
        is_active: true,
        sort_order: '0',
    });

    const openCreateProgram = () => {
        setEditingProgram(null);
        programForm.setData({
            name: '',
            description: '',
            schedule_day: 'Rabu',
            schedule_time: '08:30 WIB',
            recurrence: 'weekly',
            default_location: '',
            default_meeting_url: '',
            is_active: true,
            sort_order: String(programs.length + 1),
        });
        programForm.clearErrors();
        setProgramModalOpen(true);
    };

    const openEditProgram = (program: ProgramRow) => {
        setEditingProgram(program);
        programForm.setData({
            name: program.name,
            description: program.description,
            schedule_day: program.schedule_day,
            schedule_time: program.schedule_time,
            recurrence: program.recurrence,
            default_location: program.default_location,
            default_meeting_url: program.default_meeting_url,
            is_active: program.is_active,
            sort_order: String(program.sort_order),
        });
        programForm.clearErrors();
        setProgramModalOpen(true);
    };

    const submitProgram = (e: FormEvent) => {
        e.preventDefault();
        if (editingProgram) {
            programForm.put(updateProgram(editingProgram.id).url, {
                preserveScroll: true,
                onSuccess: () => setProgramModalOpen(false),
            });
        } else {
            programForm.post(storeProgram().url, {
                preserveScroll: true,
                onSuccess: () => setProgramModalOpen(false),
            });
        }
    };

    const confirmDeleteProgram = () => {
        if (!deletingProgram) {
            return;
        }
        router.delete(destroyProgram(deletingProgram.id).url, {
            preserveScroll: true,
            onFinish: () => setDeletingProgram(null),
        });
    };

    const confirmDeleteSession = () => {
        if (!deletingSession) {
            return;
        }
        router.delete(destroySession(deletingSession.id).url, {
            data: { delete_documents: deleteSessionDocs },
            preserveScroll: true,
            onFinish: () => {
                setDeletingSession(null);
                setDeleteSessionDocs(false);
            },
        });
    };

    const applyFilter = (patch: Partial<Props['filters']>) => {
        const next = { ...filters, ...patch };
        const clean: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v) {
                clean[k] = v;
            }
        });
        router.get(adminRoutineEventsIndex().url, clean, {
            preserveState: true,
        });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    return (
        <>
            <Head title="Kelola Acara Rutin" />

            <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="font-heading text-2xl font-extrabold text-[#0F2744]">
                            Kelola Acara Rutin Direktorat
                        </h1>
                        <p className="mt-1 text-sm text-slate-600">
                            Kelola program mingguan (RADAR, ReSTok, dll.), sesi
                            edukasi, presentasi PDF ke Dokumen K3, Agenda &amp;
                            Kegiatan, dan rekaman video.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={openCreateProgram}
                            className="border-slate-300 bg-[#FAFBFD]"
                        >
                            <Plus className="mr-1.5 size-4" /> Tambah Program
                        </Button>
                        <Button
                            asChild
                            className="bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                        >
                            <Link href={createSession()}>
                                <Plus className="mr-1.5 size-4" /> Tambah Sesi
                                Acara
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Storage Usage Monitor */}
                <div className="flex flex-col justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3">
                        <HardDrive className="mt-0.5 size-5 shrink-0 text-amber-700" />
                        <div className="text-xs text-amber-950">
                            <p className="font-bold">
                                Pemakaian Ruang Rekaman Video Lokal:{' '}
                                {storageUsage.formatted} (
                                {storageUsage.file_count} file video lokal)
                                &bull; {storageUsage.youtube_count} sesi memakai
                                Link YouTube
                            </p>
                            <p className="mt-0.5 text-amber-900">
                                Demi efisiensi ruang penyimpanan server, selalu
                                utamakan unggah rekaman ke YouTube lalu tempel
                                tautannya. Mengubah rekaman dari File ke Link
                                YouTube akan otomatis menghapus file video lokal
                                dari server.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Programs Strip */}
                <section className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-5">
                    <div className="flex items-center justify-between gap-2">
                        <div>
                            <h2 className="font-heading text-base font-bold text-[#0F2744]">
                                Daftar Program Acara Rutin ({programs.length})
                            </h2>
                            <p className="text-xs text-slate-600">
                                Tambah, ubah, atau nonaktifkan program rutin
                                yang tampil di halaman Acara Rutin pegawai.
                            </p>
                        </div>
                    </div>

                    <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {programs.map((program) => (
                            <div
                                key={program.id}
                                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F3F5F8] p-4"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0C6C41]">
                                            <CalendarClock className="size-3.5" />
                                            {program.schedule_summary}
                                        </span>
                                        <span
                                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                                                program.is_active
                                                    ? 'bg-emerald-100 text-emerald-800'
                                                    : 'bg-slate-200 text-slate-600'
                                            }`}
                                        >
                                            {program.is_active
                                                ? 'Aktif'
                                                : 'Nonaktif'}
                                        </span>
                                    </div>
                                    <h3 className="mt-1.5 font-heading text-sm font-bold text-[#0F2744]">
                                        {program.name}
                                    </h3>
                                    {program.description && (
                                        <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                                            {program.description}
                                        </p>
                                    )}
                                </div>

                                <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5 text-xs">
                                    <span className="font-semibold text-slate-600">
                                        {program.sessions_count} sesi
                                    </span>
                                    <div className="flex gap-1">
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="ghost"
                                            title="Ubah program"
                                            onClick={() =>
                                                openEditProgram(program)
                                            }
                                        >
                                            <Pencil className="size-3.5 text-[#0F2744]" />
                                        </Button>
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="ghost"
                                            title="Hapus program"
                                            onClick={() =>
                                                setDeletingProgram(program)
                                            }
                                        >
                                            <Trash2 className="size-3.5 text-red-600" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Sessions Filters */}
                <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4 lg:flex-row lg:items-center lg:justify-between">
                    <K3SearchBar
                        value={q}
                        onChange={setQ}
                        onSubmit={handleSearch}
                        onClear={() => {
                            setQ('');
                            applyFilter({ q: '' });
                        }}
                        placeholder="Cari judul topik atau narasumber..."
                        size="sm"
                        className="w-full sm:max-w-sm"
                    />

                    <div className="flex flex-wrap gap-2">
                        <div className="w-44">
                            <K3Select
                                value={filters.program}
                                onValueChange={(val) =>
                                    applyFilter({ program: val })
                                }
                                emptyOptionLabel="Semua Program"
                                options={programs.map((p) => ({
                                    value: String(p.id),
                                    label: p.name,
                                }))}
                            />
                        </div>
                        <div className="w-36">
                            <K3Select
                                value={filters.status}
                                onValueChange={(val) =>
                                    applyFilter({ status: val })
                                }
                                emptyOptionLabel="Semua Status"
                                options={contentStatuses.map((s) => ({
                                    value: s.value,
                                    label: s.label,
                                }))}
                            />
                        </div>
                        <div className="w-44">
                            <K3Select
                                value={filters.recording_type}
                                onValueChange={(val) =>
                                    applyFilter({ recording_type: val })
                                }
                                emptyOptionLabel="Semua Rekaman"
                                options={recordingTypes.map((r) => ({
                                    value: r.value,
                                    label: r.label,
                                }))}
                            />
                        </div>
                    </div>
                </div>

                {/* Sessions Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-[#FAFBFD]">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-slate-200 bg-[#EDF1F7] text-xs font-bold text-[#0F2744] uppercase">
                            <tr>
                                <th className="px-4 py-3">Sesi &amp; Topik</th>
                                <th className="px-4 py-3">
                                    Sinkronisasi &amp; Rekaman
                                </th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/80">
                            {sessions.data.map((item) => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-[#F3F5F8]/80"
                                >
                                    <td className="max-w-md px-4 py-3.5 align-top">
                                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                                            <span className="rounded bg-[#0F2744]/10 px-2 py-0.5 text-[#0F2744]">
                                                {item.display_label}
                                            </span>
                                            <span className="text-slate-500">
                                                {item.session_date}
                                            </span>
                                        </div>
                                        <div className="mt-1 font-bold text-[#0F2744]">
                                            {item.title}
                                        </div>
                                        <div className="mt-0.5 text-xs text-slate-600">
                                            {item.category_name}
                                            {item.speaker_name
                                                ? ` • ${item.speaker_name}`
                                                : ''}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5 align-top text-xs">
                                        <div className="flex flex-wrap gap-1.5">
                                            {item.has_agenda && (
                                                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
                                                    <Newspaper className="size-3" />{' '}
                                                    Agenda
                                                </span>
                                            )}
                                            {item.documents_count > 0 ? (
                                                <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-semibold text-sky-800">
                                                    <FileText className="size-3" />{' '}
                                                    {item.documents_count} PDF
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-semibold text-slate-500">
                                                    <FileText className="size-3" />{' '}
                                                    Tanpa PDF
                                                </span>
                                            )}
                                        </div>
                                        <div className="mt-1.5 flex items-center gap-1.5 text-slate-600">
                                            {item.recording_type ===
                                            'youtube' ? (
                                                <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                                                    <Youtube className="size-3.5" />{' '}
                                                    YouTube
                                                </span>
                                            ) : item.recording_type ===
                                              'file' ? (
                                                item.has_recording_file ===
                                                false ? (
                                                    <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                                                        <Film className="size-3.5" />{' '}
                                                        File video tidak
                                                        ditemukan
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 font-semibold text-amber-800">
                                                        <Film className="size-3.5" />{' '}
                                                        File Lokal{' '}
                                                        {item.recording_size_label
                                                            ? `(${item.recording_size_label})`
                                                            : ''}
                                                    </span>
                                                )
                                            ) : (
                                                <span className="text-slate-400">
                                                    Belum ada rekaman
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5 align-top">
                                        <ContentStatusBadge
                                            status={item.status}
                                            label={item.status_label}
                                        />
                                    </td>
                                    <td className="px-4 py-3.5 align-top">
                                        <div className="flex items-center justify-end gap-1">
                                            <Button
                                                asChild
                                                size="icon"
                                                variant="ghost"
                                                title="Lihat di halaman pegawai"
                                            >
                                                <Link
                                                    href={memberRoutineEventShow(
                                                        item.slug,
                                                    )}
                                                >
                                                    <ExternalLink className="size-4 text-slate-600" />
                                                </Link>
                                            </Button>
                                            <Button
                                                asChild
                                                size="icon"
                                                variant="ghost"
                                                title="Ubah sesi"
                                            >
                                                <Link
                                                    href={editSession(item.id)}
                                                >
                                                    <Pencil className="size-4 text-[#0F2744]" />
                                                </Link>
                                            </Button>
                                            <Button
                                                type="button"
                                                size="icon"
                                                variant="ghost"
                                                title="Hapus sesi"
                                                onClick={() => {
                                                    setDeleteSessionDocs(false);
                                                    setDeletingSession(item);
                                                }}
                                            >
                                                <Trash2 className="size-4 text-red-600" />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {sessions.data.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="px-4 py-12 text-center text-sm text-slate-500"
                                    >
                                        <Radio className="mx-auto mb-2 size-8 text-slate-400" />
                                        Belum ada sesi acara rutin yang
                                        tercatat.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {sessions.last_page > 1 && (
                    <div className="flex flex-wrap justify-center gap-1.5">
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

            {/* Create / Edit Program Dialog */}
            <Dialog open={programModalOpen} onOpenChange={setProgramModalOpen}>
                <DialogContent className="max-h-[90vh] overflow-hidden border-slate-300 bg-[#E9EEF5] p-0 text-[#0F172A] sm:max-w-2xl">
                    <div className="bg-gradient-to-r from-[#0B1F3A] via-[#0F2744] to-[#1A365D] px-6 py-5 text-slate-100">
                        <DialogHeader className="text-left">
                            <div className="flex items-start gap-3.5 pr-6">
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                                    <CalendarClock className="size-5" />
                                </div>
                                <div>
                                    <DialogTitle className="font-heading text-lg font-bold text-slate-100">
                                        {editingProgram
                                            ? `Sunting Program: ${editingProgram.name}`
                                            : 'Tambah Program Acara Rutin'}
                                    </DialogTitle>
                                    <DialogDescription className="mt-1 text-xs text-slate-300">
                                        Atur identitas program, jadwal rutin,
                                        serta lokasi/link meeting bawaan untuk
                                        mempercepat pembuatan sesi mingguan.
                                    </DialogDescription>
                                </div>
                            </div>
                        </DialogHeader>
                    </div>

                    <form onSubmit={submitProgram} className="flex flex-col">
                        <div className="max-h-[calc(90vh-178px)] space-y-5 overflow-y-auto px-6 py-5">
                            {/* Live Preview Kartu Program */}
                            <div className="rounded-xl border border-slate-300/90 bg-[#FAFBFD] p-4 shadow-2xs">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2744]/10 px-2.5 py-1 text-[11px] font-bold text-[#0F2744]">
                                        <CalendarClock className="size-3.5 text-[#0C6C41]" />
                                        {[
                                            recurrenceOptions.find(
                                                (o) =>
                                                    o.value ===
                                                    programForm.data.recurrence,
                                            )?.label ?? 'Mingguan',
                                            programForm.data.schedule_day.trim(),
                                            programForm.data.schedule_time.trim(),
                                        ]
                                            .filter(Boolean)
                                            .join(' • ')}
                                    </span>
                                    <span
                                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                                            programForm.data.is_active
                                                ? 'bg-emerald-100 text-emerald-800'
                                                : 'bg-slate-200 text-slate-600'
                                        }`}
                                    >
                                        {programForm.data.is_active
                                            ? 'Aktif'
                                            : 'Nonaktif'}
                                    </span>
                                </div>
                                <div className="mt-2 font-heading text-sm font-bold text-[#0F2744]">
                                    {programForm.data.name.trim() ||
                                        'Pratinjau Nama Program Acara Rutin'}
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin className="size-3 text-[#0C6C41]" />
                                        {programForm.data.default_location.trim() ||
                                            'Lokasi bawaan belum diisi'}
                                    </span>
                                    {programForm.data.default_meeting_url.trim() && (
                                        <span className="inline-flex items-center gap-1 font-medium text-[#0C6C41]">
                                            <Link2 className="size-3" />
                                            Tautan meeting tersedia
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Section 1: Identitas Program */}
                            <div className="space-y-3.5 rounded-xl border border-slate-300/80 bg-[#DFE6EF]/60 p-4">
                                <div className="flex items-center gap-2 border-b border-slate-300/80 pb-2.5">
                                    <Sparkles className="size-4 text-[#0C6C41]" />
                                    <h3 className="font-heading text-xs font-bold tracking-wider text-[#0F2744] uppercase">
                                        Identitas Program
                                    </h3>
                                </div>

                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="prog_name"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Nama Program *
                                    </Label>
                                    <Input
                                        id="prog_name"
                                        value={programForm.data.name}
                                        onChange={(e) =>
                                            programForm.setData(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Contoh: Sharing Session RADAR"
                                        className="h-10 border-slate-300 bg-[#F3F5F8] font-semibold text-[#0F2744] placeholder:font-normal placeholder:text-slate-400"
                                        required
                                    />
                                    <InputError
                                        message={programForm.errors.name}
                                    />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="prog_desc"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Deskripsi Singkat
                                    </Label>
                                    <textarea
                                        id="prog_desc"
                                        rows={2}
                                        value={programForm.data.description}
                                        onChange={(e) =>
                                            programForm.setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Jelaskan fokus kegiatan, peserta sasaran, atau manfaat program rutin ini..."
                                        className="w-full rounded-xl border border-slate-300 bg-[#F3F5F8] p-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F2744] focus:outline-none"
                                    />
                                    <InputError
                                        message={programForm.errors.description}
                                    />
                                </div>
                            </div>

                            {/* Section 2: Jadwal Rutin & Media Bawaan */}
                            <div className="space-y-3.5 rounded-xl border border-slate-300/80 bg-[#DFE6EF]/60 p-4">
                                <div className="flex items-center gap-2 border-b border-slate-300/80 pb-2.5">
                                    <CalendarClock className="size-4 text-[#0C6C41]" />
                                    <h3 className="font-heading text-xs font-bold tracking-wider text-[#0F2744] uppercase">
                                        Jadwal Rutin &amp; Media Bawaan
                                    </h3>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="grid gap-1.5">
                                        <Label className="text-xs font-semibold text-[#0F2744]">
                                            Frekuensi Pelaksanaan *
                                        </Label>
                                        <K3Select
                                            value={programForm.data.recurrence}
                                            onValueChange={(val) =>
                                                programForm.setData(
                                                    'recurrence',
                                                    val,
                                                )
                                            }
                                            options={recurrenceOptions.map(
                                                (o) => ({
                                                    value: o.value,
                                                    label: o.label,
                                                }),
                                            )}
                                        />
                                        <InputError
                                            message={
                                                programForm.errors.recurrence
                                            }
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label
                                            htmlFor="prog_time"
                                            className="text-xs font-semibold text-[#0F2744]"
                                        >
                                            Jam Rutin
                                        </Label>
                                        <Input
                                            id="prog_time"
                                            value={
                                                programForm.data.schedule_time
                                            }
                                            onChange={(e) =>
                                                programForm.setData(
                                                    'schedule_time',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="08:30 WIB"
                                            className="border-slate-300 bg-[#F3F5F8]"
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-2">
                                    <Label
                                        htmlFor="prog_day"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Hari Rutin
                                    </Label>
                                    <div className="flex flex-wrap gap-1.5">
                                        {[
                                            'Senin',
                                            'Selasa',
                                            'Rabu',
                                            'Kamis',
                                            'Jumat',
                                            'Sabtu',
                                        ].map((day) => {
                                            const active =
                                                programForm.data.schedule_day.toLowerCase() ===
                                                day.toLowerCase();
                                            return (
                                                <button
                                                    key={day}
                                                    type="button"
                                                    onClick={() =>
                                                        programForm.setData(
                                                            'schedule_day',
                                                            day,
                                                        )
                                                    }
                                                    className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                                                        active
                                                            ? 'border-[#0C6C41] bg-[#0C6C41] text-white'
                                                            : 'border-slate-300 bg-[#F3F5F8] text-slate-700 hover:border-[#0F2744]/40'
                                                    }`}
                                                >
                                                    {day}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <Input
                                        id="prog_day"
                                        value={programForm.data.schedule_day}
                                        onChange={(e) =>
                                            programForm.setData(
                                                'schedule_day',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Atau ketik hari/pola lain, mis. Rabu"
                                        className="border-slate-300 bg-[#F3F5F8]"
                                    />
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="grid gap-1.5">
                                        <Label
                                            htmlFor="prog_loc"
                                            className="text-xs font-semibold text-[#0F2744]"
                                        >
                                            Lokasi / Media Bawaan
                                        </Label>
                                        <Input
                                            id="prog_loc"
                                            value={
                                                programForm.data
                                                    .default_location
                                            }
                                            onChange={(e) =>
                                                programForm.setData(
                                                    'default_location',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Zoom Meeting / Ruang Rapat"
                                            className="border-slate-300 bg-[#F3F5F8]"
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label
                                            htmlFor="prog_url"
                                            className="text-xs font-semibold text-[#0F2744]"
                                        >
                                            Link Meeting Bawaan
                                        </Label>
                                        <Input
                                            id="prog_url"
                                            type="url"
                                            value={
                                                programForm.data
                                                    .default_meeting_url
                                            }
                                            onChange={(e) =>
                                                programForm.setData(
                                                    'default_meeting_url',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="https://us06web.zoom.us/..."
                                            className="border-slate-300 bg-[#F3F5F8]"
                                        />
                                        <InputError
                                            message={
                                                programForm.errors
                                                    .default_meeting_url
                                            }
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Section 3: Status & Urutan */}
                            <div className="grid items-stretch gap-3 sm:grid-cols-12">
                                <label
                                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition sm:col-span-9 ${
                                        programForm.data.is_active
                                            ? 'border-emerald-300 bg-emerald-50/90'
                                            : 'border-slate-300 bg-[#DFE6EF]'
                                    }`}
                                >
                                    <Checkbox
                                        checked={programForm.data.is_active}
                                        onCheckedChange={(checked) =>
                                            programForm.setData(
                                                'is_active',
                                                Boolean(checked),
                                            )
                                        }
                                        className="mt-0.5"
                                    />
                                    <span className="text-xs leading-relaxed text-slate-700">
                                        <span className="flex items-center gap-1.5 font-bold text-[#0F2744]">
                                            <CheckCircle2 className="size-3.5 text-[#0C6C41]" />
                                            Tampilkan di Halaman Acara Rutin
                                            Pegawai
                                        </span>
                                        <span className="mt-0.5 block text-[11px] text-slate-600">
                                            Nonaktifkan sementara jika program
                                            lama tidak lagi berjalan rutin.
                                        </span>
                                    </span>
                                </label>

                                <div className="flex flex-col justify-center rounded-xl border border-slate-300/80 bg-[#DFE6EF]/60 p-3 sm:col-span-3">
                                    <Label
                                        htmlFor="prog_order"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Urutan Tampil
                                    </Label>
                                    <Input
                                        id="prog_order"
                                        type="number"
                                        min={0}
                                        value={programForm.data.sort_order}
                                        onChange={(e) =>
                                            programForm.setData(
                                                'sort_order',
                                                e.target.value,
                                            )
                                        }
                                        className="mt-1 border-slate-300 bg-[#F3F5F8]"
                                    />
                                </div>
                            </div>
                        </div>

                        <DialogFooter className="border-t border-slate-300/80 bg-[#DFE6EF] px-6 py-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setProgramModalOpen(false)}
                                className="border-slate-300 bg-[#FAFBFD] text-[#0F2744] hover:bg-slate-200/70"
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={programForm.processing}
                                className="bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                            >
                                {programForm.processing ? (
                                    <Spinner className="mr-1.5 size-4" />
                                ) : (
                                    <Save className="mr-1.5 size-4" />
                                )}
                                {editingProgram
                                    ? 'Simpan Perubahan'
                                    : 'Simpan Program'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Delete Program Confirm Dialog */}
            <Dialog
                open={deletingProgram !== null}
                onOpenChange={(open) => !open && setDeletingProgram(null)}
            >
                <DialogContent className="border-slate-300 bg-[#E9EEF5] text-[#0F172A]">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 font-heading text-red-700">
                            <AlertTriangle className="size-5" /> Hapus Program
                            Rutin?
                        </DialogTitle>
                        <DialogDescription className="text-xs leading-relaxed text-slate-700">
                            Program{' '}
                            <strong>{deletingProgram?.name ?? ''}</strong>{' '}
                            memiliki{' '}
                            <strong>
                                {deletingProgram?.sessions_count ?? 0} sesi
                            </strong>
                            . Menghapus program akan ikut menghapus seluruh
                            sesi, agenda terkait, dan file video lokalnya. Jika
                            hanya ingin menyembunyikan program lama, sebaiknya
                            ubah status program menjadi Nonaktif.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setDeletingProgram(null)}
                            className="border-slate-300 bg-[#FAFBFD] text-[#0F2744]"
                        >
                            Batal
                        </Button>
                        <Button
                            type="button"
                            variant="destructive"
                            onClick={confirmDeleteProgram}
                        >
                            Ya, Hapus Program
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Session Confirm Dialog */}
            <Dialog
                open={deletingSession !== null}
                onOpenChange={(open) => !open && setDeletingSession(null)}
            >
                <DialogContent className="border-slate-300 bg-[#E9EEF5] text-[#0F172A]">
                    <DialogHeader>
                        <DialogTitle className="font-heading text-[#0F2744]">
                            Hapus Sesi Acara Rutin?
                        </DialogTitle>
                        <DialogDescription className="text-xs leading-relaxed text-slate-700">
                            Sesi <strong>{deletingSession?.title ?? ''}</strong>{' '}
                            beserta rekaman video lokal dan artikel agendanya
                            akan dihapus.
                        </DialogDescription>
                    </DialogHeader>

                    {deletingSession && deletingSession.documents_count > 0 && (
                        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
                            <Checkbox
                                checked={deleteSessionDocs}
                                onCheckedChange={(checked) =>
                                    setDeleteSessionDocs(Boolean(checked))
                                }
                            />
                            <span>
                                Hapus juga{' '}
                                <strong>
                                    {deletingSession.documents_count} dokumen
                                    PDF presentasi
                                </strong>{' '}
                                dari Repositori Dokumen K3 (hanya yang tidak
                                dipakai oleh sesi lain).
                            </span>
                        </label>
                    )}

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setDeletingSession(null)}
                            className="border-slate-300 bg-[#FAFBFD] text-[#0F2744]"
                        >
                            Batal
                        </Button>
                        <Button
                            type="button"
                            variant="destructive"
                            onClick={confirmDeleteSession}
                        >
                            Hapus Sesi
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminRoutineEventsIndex.layout = {
    breadcrumbs: [
        { title: 'Dasbor Pegawai', href: dashboard() },
        { title: 'Kelola Acara Rutin', href: adminRoutineEventsIndex() },
    ],
};
