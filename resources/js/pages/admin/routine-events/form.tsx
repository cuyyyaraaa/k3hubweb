import { Head, Link, useForm } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowLeft,
    Calendar,
    CheckCircle2,
    ExternalLink,
    FileCheck2,
    FileText,
    FileUp,
    Film,
    Globe,
    HardDrive,
    ImagePlus,
    Lock,
    Newspaper,
    Plus,
    Radio,
    RefreshCw,
    Save,
    Trash2,
    Undo2,
    UploadCloud,
    User,
    Youtube,
} from 'lucide-react';
import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type DragEvent,
    type FormEvent,
} from 'react';
import InputError from '@/components/input-error';
import {
    K3RichTextEditor,
    stripHtmlToPlainText,
} from '@/components/k3-rich-text-editor';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { dashboard } from '@/routes';
import {
    index as adminRoutineEventsIndex,
    store,
    update,
    uploadAbort,
    uploadChunk,
    uploadComplete,
} from '@/routes/admin/routine-events';
import { show as publicArticleShow } from '@/routes/artikel';
import { show as edukasiMaterialShow } from '@/routes/edukasi/material';
import type { OptionItem } from '@/types';

type ProgramOption = {
    id: number;
    name: string;
    is_active: boolean;
    default_location: string;
    default_meeting_url: string;
    schedule_summary: string;
};

type AttachedDocument = {
    id: number;
    title: string;
    document_number: string | null;
    is_internal_only: boolean;
    slug: string;
    has_file?: boolean;
    file_size_label: string | null;
};

type ExistingDocumentOption = {
    id: number;
    title: string;
    document_number: string | null;
    type_label: string;
    is_internal_only: boolean;
    has_file?: boolean;
};

type SessionFormModel = {
    id: number;
    routine_program_id: number;
    category_id: number | string;
    edition_number: number | string;
    title: string;
    slug: string;
    speaker_name: string;
    speaker_title: string;
    summary: string;
    cover_image_url: string | null;
    session_date: string;
    start_time: string;
    end_time: string;
    location: string;
    meeting_url: string;
    recording_type: string;
    recording_youtube_url: string;
    has_recording_file: boolean;
    recording_file_name: string | null;
    recording_file_size_label: string | null;
    status: string;
    article_slug: string | null;
    attached_documents: AttachedDocument[];
};

type Props = {
    session: SessionFormModel | null;
    programs: ProgramOption[];
    categories: { id: number; name: string }[];
    existingDocuments: ExistingDocumentOption[];
    contentStatuses: OptionItem[];
    recordingTypes: OptionItem[];
    storageUsage: {
        bytes: number;
        formatted: string;
        file_count: number;
        youtube_count: number;
    };
    maxPdfMb: number;
    maxImageMb: number;
    maxVideoMb: number;
    videoChunkMb: number;
};

function getXsrfToken(): string {
    const match = document.cookie
        .split('; ')
        .find((row) => row.startsWith('XSRF-TOKEN='));
    return match ? decodeURIComponent(match.split('=')[1] ?? '') : '';
}

function formatBytes(bytes: number): string {
    if (bytes < 1024) {
        return `${bytes} B`;
    }
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function extractYoutubeEmbedUrl(url: string): string | null {
    const trimmed = url.trim();
    if (!trimmed) {
        return null;
    }
    const match = trimmed.match(
        /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|live\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i,
    );
    return match?.[1] ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function AdminRoutineEventForm({
    session,
    programs,
    categories,
    existingDocuments,
    contentStatuses,
    storageUsage,
    maxPdfMb,
    maxImageMb,
    maxVideoMb,
    videoChunkMb,
}: Props) {
    const isEdit = session !== null;
    const defaultProgram = programs[0];

    const [attachedDocs, setAttachedDocs] = useState<AttachedDocument[]>(
        session?.attached_documents ?? [],
    );
    const [selectedExistingDocId, setSelectedExistingDocId] = useState('');
    const [coverPreviewUrl, setCoverPreviewUrl] = useState<string | null>(null);
    const [coverError, setCoverError] = useState<string | null>(null);
    const [isDraggingCover, setIsDraggingCover] = useState(false);
    const [pdfError, setPdfError] = useState<string | null>(null);
    const [isDraggingPdf, setIsDraggingPdf] = useState(false);
    const [videoError, setVideoError] = useState<string | null>(null);
    const [isDraggingVideo, setIsDraggingVideo] = useState(false);
    const [isUploadingVideo, setIsUploadingVideo] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploadedVideoLabel, setUploadedVideoLabel] = useState<string | null>(
        null,
    );

    const abortControllerRef = useRef<AbortController | null>(null);
    const activeUploadIdRef = useRef<string | null>(null);
    const coverInputRef = useRef<HTMLInputElement>(null);
    const pdfInputRef = useRef<HTMLInputElement>(null);
    const videoInputRef = useRef<HTMLInputElement>(null);

    const form = useForm({
        _method: isEdit ? 'put' : 'post',
        routine_program_id: session?.routine_program_id
            ? String(session.routine_program_id)
            : String(defaultProgram?.id ?? ''),
        category_id: session?.category_id ? String(session.category_id) : '',
        edition_number: session?.edition_number
            ? String(session.edition_number)
            : '',
        title: session?.title ?? '',
        speaker_name: session?.speaker_name ?? '',
        speaker_title: session?.speaker_title ?? '',
        summary: session?.summary ?? '',
        cover_image: null as File | null,
        remove_cover: false,
        session_date:
            session?.session_date ?? new Date().toISOString().slice(0, 10),
        start_time: session?.start_time ?? '08:30',
        end_time: session?.end_time ?? '10:30',
        location: session?.location ?? (defaultProgram?.default_location || ''),
        meeting_url:
            session?.meeting_url ?? (defaultProgram?.default_meeting_url || ''),
        recording_type: session?.recording_type ?? 'youtube',
        recording_youtube_url: session?.recording_youtube_url ?? '',
        uploaded_recording_path: '',
        uploaded_recording_name: '',
        uploaded_recording_mime: '',
        uploaded_recording_size: '',
        remove_recording_file: false,
        status: session?.status ?? 'published',
        presentation_files: [] as File[],
        presentation_titles: [] as string[],
        presentation_is_internal_only: false,
        attached_document_ids:
            session?.attached_documents.map((d) => d.id) ?? ([] as number[]),
    });

    useEffect(() => {
        if (!form.data.cover_image) {
            setCoverPreviewUrl(null);
            return;
        }

        const objectUrl = URL.createObjectURL(form.data.cover_image);
        setCoverPreviewUrl(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [form.data.cover_image]);

    const activeCoverPreview =
        coverPreviewUrl ??
        (!form.data.remove_cover ? (session?.cover_image_url ?? null) : null);

    const handleSelectCover = (file: File | null) => {
        if (!file) {
            return;
        }
        const allowed = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowed.includes(file.type)) {
            setCoverError('Format gambar harus JPG, PNG, atau WebP.');
            return;
        }
        if (file.size > maxImageMb * 1024 * 1024) {
            setCoverError(`Ukuran gambar maksimal ${maxImageMb} MB.`);
            return;
        }
        setCoverError(null);
        form.setData((prev) => ({
            ...prev,
            cover_image: file,
            remove_cover: false,
        }));
    };

    const handleClearCover = () => {
        setCoverError(null);
        if (coverInputRef.current) {
            coverInputRef.current.value = '';
        }
        if (form.data.cover_image) {
            form.setData('cover_image', null);
            return;
        }
        if (isEdit && session?.cover_image_url) {
            form.setData('remove_cover', true);
        }
    };

    const selectedProgram = programs.find(
        (p) => String(p.id) === form.data.routine_program_id,
    );
    const youtubePreviewUrl =
        form.data.recording_type === 'youtube'
            ? extractYoutubeEmbedUrl(form.data.recording_youtube_url)
            : null;

    const handleProgramChange = (programIdStr: string) => {
        const nextProgram = programs.find((p) => String(p.id) === programIdStr);
        form.setData((prev) => ({
            ...prev,
            routine_program_id: programIdStr,
            location:
                !isEdit && !prev.location && nextProgram
                    ? nextProgram.default_location
                    : prev.location,
            meeting_url:
                !isEdit && !prev.meeting_url && nextProgram
                    ? nextProgram.default_meeting_url
                    : prev.meeting_url,
        }));
    };

    const appendPdfFiles = (files: File[]) => {
        setPdfError(null);
        if (files.length === 0) {
            return;
        }

        const maxBytes = maxPdfMb * 1024 * 1024;
        const validFiles: File[] = [];
        for (const file of files) {
            if (!file.name.toLowerCase().endsWith('.pdf')) {
                setPdfError(
                    `File "${file.name}" bukan PDF. Presentasi hanya mendukung format PDF.`,
                );
                return;
            }
            if (file.size > maxBytes) {
                setPdfError(
                    `File "${file.name}" melebihi batas maksimal ${maxPdfMb} MB.`,
                );
                return;
            }
            validFiles.push(file);
        }

        const nextFiles = [...form.data.presentation_files, ...validFiles];
        const nextTitles = [
            ...form.data.presentation_titles,
            ...validFiles.map((f) => f.name.replace(/\.pdf$/i, '')),
        ];

        form.setData((prev) => ({
            ...prev,
            presentation_files: nextFiles,
            presentation_titles: nextTitles,
        }));
    };

    const handleAddPdfFiles = (e: ChangeEvent<HTMLInputElement>) => {
        appendPdfFiles(Array.from(e.target.files ?? []));
        if (pdfInputRef.current) {
            pdfInputRef.current.value = '';
        }
    };

    const handlePdfDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingPdf(false);
        appendPdfFiles(Array.from(e.dataTransfer.files ?? []));
    };

    const removePendingPdf = (index: number) => {
        form.setData((prev) => ({
            ...prev,
            presentation_files: prev.presentation_files.filter(
                (_, idx) => idx !== index,
            ),
            presentation_titles: prev.presentation_titles.filter(
                (_, idx) => idx !== index,
            ),
        }));
    };

    const updatePendingPdfTitle = (index: number, title: string) => {
        form.setData((prev) => ({
            ...prev,
            presentation_titles: prev.presentation_titles.map((t, idx) =>
                idx === index ? title : t,
            ),
        }));
    };

    const attachExistingDocument = () => {
        if (!selectedExistingDocId) {
            return;
        }
        const docId = Number(selectedExistingDocId);
        if (form.data.attached_document_ids.includes(docId)) {
            return;
        }
        const doc = existingDocuments.find((d) => d.id === docId);
        if (!doc) {
            return;
        }
        setAttachedDocs((prev) => [
            ...prev,
            {
                id: doc.id,
                title: doc.title,
                document_number: doc.document_number,
                is_internal_only: doc.is_internal_only,
                slug: '',
                has_file: doc.has_file ?? true,
                file_size_label: null,
            },
        ]);
        form.setData('attached_document_ids', [
            ...form.data.attached_document_ids,
            docId,
        ]);
        setSelectedExistingDocId('');
    };

    const detachDocument = (docId: number) => {
        setAttachedDocs((prev) => prev.filter((d) => d.id !== docId));
        form.setData(
            'attached_document_ids',
            form.data.attached_document_ids.filter((id) => id !== docId),
        );
    };

    const uploadVideoFile = async (file: File) => {
        setVideoError(null);

        const lowerName = file.name.toLowerCase();
        if (!lowerName.endsWith('.mp4') && !lowerName.endsWith('.webm')) {
            setVideoError(
                'Format video harus MP4 atau WebM agar ukuran lebih hemat.',
            );
            return;
        }

        const maxBytes = maxVideoMb * 1024 * 1024;
        if (file.size > maxBytes) {
            setVideoError(
                `Ukuran video (${formatBytes(file.size)}) melebihi batas maksimal ${maxVideoMb} MB. Sangat disarankan unggah ke YouTube lalu gunakan Link YouTube.`,
            );
            return;
        }

        const chunkSize = Math.max(1, videoChunkMb) * 1024 * 1024;
        const totalChunks = Math.max(1, Math.ceil(file.size / chunkSize));
        const uploadId = `vid_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

        activeUploadIdRef.current = uploadId;
        const controller = new AbortController();
        abortControllerRef.current = controller;

        setIsUploadingVideo(true);
        setUploadProgress(0);

        try {
            const xsrf = getXsrfToken();

            for (let i = 0; i < totalChunks; i++) {
                const start = i * chunkSize;
                const end = Math.min(file.size, start + chunkSize);
                const chunkBlob = file.slice(start, end);

                const body = new FormData();
                body.append('upload_id', uploadId);
                body.append('chunk_index', String(i));
                body.append('total_chunks', String(totalChunks));
                body.append('chunk', chunkBlob, `${i}.part`);

                const res = await fetch(uploadChunk().url, {
                    method: 'POST',
                    headers: {
                        Accept: 'application/json',
                        'X-XSRF-TOKEN': xsrf,
                    },
                    credentials: 'same-origin',
                    body,
                    signal: controller.signal,
                });

                if (!res.ok) {
                    const errJson = (await res.json().catch(() => ({}))) as {
                        message?: string;
                    };
                    throw new Error(
                        errJson.message || 'Gagal mengunggah potongan video.',
                    );
                }

                setUploadProgress(Math.round(((i + 1) / totalChunks) * 95));
            }

            const completeRes = await fetch(uploadComplete().url, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'X-XSRF-TOKEN': xsrf,
                },
                credentials: 'same-origin',
                body: JSON.stringify({
                    upload_id: uploadId,
                    total_chunks: totalChunks,
                    original_name: file.name,
                    mime_type: file.type,
                }),
                signal: controller.signal,
            });

            if (!completeRes.ok) {
                const errJson = (await completeRes
                    .json()
                    .catch(() => ({}))) as {
                    message?: string;
                    errors?: { video?: string[] };
                };
                throw new Error(
                    errJson.errors?.video?.[0] ||
                        errJson.message ||
                        'Gagal menggabungkan file video.',
                );
            }

            const assembled = (await completeRes.json()) as {
                path: string;
                name: string;
                mime: string;
                size: number;
                formatted_size: string;
            };

            setUploadProgress(100);
            setUploadedVideoLabel(
                `${assembled.name} (${assembled.formatted_size})`,
            );
            form.setData((prev) => ({
                ...prev,
                uploaded_recording_path: assembled.path,
                uploaded_recording_name: assembled.name,
                uploaded_recording_mime: assembled.mime,
                uploaded_recording_size: String(assembled.size),
                remove_recording_file: false,
            }));
        } catch (err) {
            if (err instanceof DOMException && err.name === 'AbortError') {
                setVideoError('Unggahan video dibatalkan.');
            } else {
                setVideoError(
                    err instanceof Error
                        ? err.message
                        : 'Terjadi kesalahan saat mengunggah video.',
                );
            }
        } finally {
            setIsUploadingVideo(false);
            abortControllerRef.current = null;
            activeUploadIdRef.current = null;
            if (videoInputRef.current) {
                videoInputRef.current.value = '';
            }
        }
    };

    const handleVideoSelect = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            void uploadVideoFile(file);
        }
    };

    const handleVideoDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingVideo(false);
        const file = e.dataTransfer.files?.[0];
        if (file && !isUploadingVideo) {
            void uploadVideoFile(file);
        }
    };

    const cancelVideoUpload = async () => {
        abortControllerRef.current?.abort();
        const uploadId = activeUploadIdRef.current;
        if (uploadId) {
            await fetch(uploadAbort().url, {
                method: 'DELETE',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'X-XSRF-TOKEN': getXsrfToken(),
                },
                credentials: 'same-origin',
                body: JSON.stringify({ upload_id: uploadId }),
            }).catch(() => undefined);
        }
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (isUploadingVideo) {
            return;
        }
        const target = isEdit ? update(session.id).url : store().url;
        form.post(target, {
            forceFormData: true,
        });
    };

    const showLocalFileReplaceNotice =
        isEdit &&
        session.has_recording_file &&
        form.data.recording_type !== 'file';

    const totalLinkedPdfs =
        attachedDocs.length + form.data.presentation_files.length;

    return (
        <>
            <Head
                title={
                    isEdit
                        ? `Ubah Sesi: ${session.title}`
                        : 'Tambah Sesi Acara Rutin'
                }
            />

            <form
                onSubmit={submit}
                className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6"
            >
                {/* Top Header Bar */}
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:flex-row sm:items-center">
                    <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                            <Link
                                href={adminRoutineEventsIndex()}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2744] hover:text-[#0C6C41]"
                            >
                                <ArrowLeft className="size-3.5" /> Kembali ke
                                Kelola Acara Rutin
                            </Link>
                            <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                                    isEdit
                                        ? 'bg-amber-100 text-amber-800'
                                        : 'bg-emerald-100 text-emerald-800'
                                }`}
                            >
                                {isEdit ? 'Mode Sunting' : 'Sesi Baru'}
                            </span>
                        </div>
                        <h1 className="mt-1.5 font-heading text-2xl font-bold text-[#0F2744]">
                            {isEdit
                                ? 'Sunting Sesi Acara Rutin'
                                : 'Tambah Sesi Acara Rutin Baru'}
                        </h1>
                        <p className="mt-0.5 text-xs text-slate-600">
                            Satu kali pengisian menyinkronkan jadwal ke Agenda
                            &amp; Kegiatan, materi PDF ke Dokumen K3 (Edukasi),
                            serta rekaman sesi pegawai.
                        </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                        <Button
                            asChild
                            type="button"
                            variant="outline"
                            className="border-slate-300 bg-[#DFE6EF] text-[#0F2744] hover:bg-slate-300/70"
                        >
                            <Link href={adminRoutineEventsIndex()}>Batal</Link>
                        </Button>
                        <Button
                            type="submit"
                            disabled={form.processing || isUploadingVideo}
                            className="bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                        >
                            {form.processing ? (
                                <Spinner className="mr-1.5 size-4" />
                            ) : (
                                <Save className="mr-1.5 size-4" />
                            )}
                            {isEdit ? 'Simpan Perubahan' : 'Simpan Sesi'}
                        </Button>
                    </div>
                </div>

                {/* 2-Column Editorial Layout */}
                <div className="grid gap-6 lg:grid-cols-12">
                    {/* Left 8 Columns: Identitas, Narasumber, Jadwal, Rekaman */}
                    <div className="min-w-0 space-y-6 lg:col-span-8">
                        {/* Card 1: Identitas Sesi & Narasumber */}
                        <section className="space-y-5 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:p-6">
                            <div className="flex items-center gap-2 border-b border-slate-300/80 pb-3">
                                <Radio className="size-4 text-[#0C6C41]" />
                                <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                    Identitas Sesi &amp; Narasumber
                                </h2>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="grid gap-1.5 sm:col-span-2">
                                    <Label className="text-xs font-semibold text-[#0F2744]">
                                        Program Acara Rutin *
                                    </Label>
                                    <K3Select
                                        value={form.data.routine_program_id}
                                        onValueChange={handleProgramChange}
                                        options={programs.map((p) => ({
                                            value: String(p.id),
                                            label: `${p.name} (${p.schedule_summary})`,
                                        }))}
                                    />
                                    <InputError
                                        message={form.errors.routine_program_id}
                                    />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="edition_number"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Nomor Edisi
                                    </Label>
                                    <div className="relative">
                                        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-xs font-bold text-slate-500">
                                            #
                                        </span>
                                        <Input
                                            id="edition_number"
                                            type="number"
                                            min={1}
                                            value={form.data.edition_number}
                                            onChange={(e) =>
                                                form.setData(
                                                    'edition_number',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="83"
                                            className="border-slate-300 bg-[#F3F5F8] pl-7 font-semibold text-[#0F2744]"
                                        />
                                    </div>
                                    <InputError
                                        message={form.errors.edition_number}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-1.5">
                                <Label
                                    htmlFor="title"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Judul Topik Sesi *
                                </Label>
                                <Input
                                    id="title"
                                    required
                                    value={form.data.title}
                                    onChange={(e) =>
                                        form.setData('title', e.target.value)
                                    }
                                    placeholder="Contoh: Pengendalian Paparan Gas Berbahaya di Ruang Terbatas..."
                                    className="h-11 border-slate-300 bg-[#F3F5F8] text-base font-semibold text-[#0F2744] placeholder:font-normal placeholder:text-slate-400"
                                />
                                <InputError message={form.errors.title} />
                            </div>

                            <div className="grid gap-4 rounded-xl border border-slate-300/80 bg-[#DFE6EF]/60 p-4 sm:grid-cols-2">
                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="speaker_name"
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2744]"
                                    >
                                        <User className="size-3.5 text-[#0C6C41]" />
                                        Nama Narasumber
                                    </Label>
                                    <Input
                                        id="speaker_name"
                                        value={form.data.speaker_name}
                                        onChange={(e) =>
                                            form.setData(
                                                'speaker_name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Nama lengkap & gelar"
                                        className="border-slate-300 bg-[#F3F5F8]"
                                    />
                                </div>
                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="speaker_title"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Jabatan / Instansi Narasumber
                                    </Label>
                                    <Input
                                        id="speaker_title"
                                        value={form.data.speaker_title}
                                        onChange={(e) =>
                                            form.setData(
                                                'speaker_title',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Penguji K3 Ahli Madya / Akademisi"
                                        className="border-slate-300 bg-[#F3F5F8]"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-1.5">
                                <div className="flex items-center justify-between">
                                    <Label
                                        htmlFor="summary"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Ringkasan &amp; Pokok Pembahasan
                                    </Label>
                                    <span className="text-[11px] text-slate-500">
                                        {
                                            stripHtmlToPlainText(
                                                form.data.summary,
                                            ).length
                                        }{' '}
                                        karakter
                                    </span>
                                </div>
                                <K3RichTextEditor
                                    id="summary"
                                    value={form.data.summary}
                                    onChange={(val) =>
                                        form.setData('summary', val)
                                    }
                                    minHeightClass="min-h-[180px]"
                                    placeholder="Uraikan pokok bahasan, sasaran peserta, dan poin pembelajaran utama sesi ini..."
                                />
                                <InputError message={form.errors.summary} />
                            </div>
                        </section>

                        {/* Card 2: Jadwal & Media Pelaksanaan */}
                        <section className="space-y-5 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:p-6">
                            <div className="flex items-center justify-between border-b border-slate-300/80 pb-3">
                                <div className="flex items-center gap-2">
                                    <Calendar className="size-4 text-[#0C6C41]" />
                                    <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                        Jadwal &amp; Media Pelaksanaan
                                    </h2>
                                </div>
                                {selectedProgram && (
                                    <span className="rounded-full bg-[#DFE6EF] px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                                        {selectedProgram.schedule_summary}
                                    </span>
                                )}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="session_date"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Tanggal Pelaksanaan *
                                    </Label>
                                    <Input
                                        id="session_date"
                                        type="date"
                                        required
                                        value={form.data.session_date}
                                        onChange={(e) =>
                                            form.setData(
                                                'session_date',
                                                e.target.value,
                                            )
                                        }
                                        className="border-slate-300 bg-[#F3F5F8]"
                                    />
                                    <InputError
                                        message={form.errors.session_date}
                                    />
                                </div>
                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="start_time"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Jam Mulai (WIB)
                                    </Label>
                                    <Input
                                        id="start_time"
                                        value={form.data.start_time}
                                        onChange={(e) =>
                                            form.setData(
                                                'start_time',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="08:30"
                                        className="border-slate-300 bg-[#F3F5F8]"
                                    />
                                </div>
                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="end_time"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Jam Selesai (WIB)
                                    </Label>
                                    <Input
                                        id="end_time"
                                        value={form.data.end_time}
                                        onChange={(e) =>
                                            form.setData(
                                                'end_time',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="10:30"
                                        className="border-slate-300 bg-[#F3F5F8]"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="location"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Lokasi / Platform
                                    </Label>
                                    <Input
                                        id="location"
                                        value={form.data.location}
                                        onChange={(e) =>
                                            form.setData(
                                                'location',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Zoom Meeting / Aula Kemnaker"
                                        className="border-slate-300 bg-[#F3F5F8]"
                                    />
                                </div>
                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="meeting_url"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Tautan Meeting (Zoom / Live)
                                    </Label>
                                    <Input
                                        id="meeting_url"
                                        type="url"
                                        value={form.data.meeting_url}
                                        onChange={(e) =>
                                            form.setData(
                                                'meeting_url',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="https://us06web.zoom.us/..."
                                        className="border-slate-300 bg-[#F3F5F8]"
                                    />
                                    <InputError
                                        message={form.errors.meeting_url}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Card 3: Rekaman Sesi (Recording) */}
                        <section className="space-y-5 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/80 pb-3">
                                <div className="flex items-center gap-2">
                                    <Film className="size-4 text-[#0C6C41]" />
                                    <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                        Rekaman Sesi (Recording)
                                    </h2>
                                </div>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DFE6EF] px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                                    <HardDrive className="size-3 text-amber-700" />
                                    Terpakai: {storageUsage.formatted} &bull;{' '}
                                    {storageUsage.file_count} file
                                </span>
                            </div>

                            {/* Recording Type Cards — YouTube first & recommended */}
                            <div className="grid gap-3 sm:grid-cols-3">
                                <button
                                    type="button"
                                    onClick={() =>
                                        form.setData(
                                            'recording_type',
                                            'youtube',
                                        )
                                    }
                                    className={`flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition ${
                                        form.data.recording_type === 'youtube'
                                            ? 'border-[#0C6C41] bg-emerald-50/90 ring-1 ring-[#0C6C41]'
                                            : 'border-slate-300 bg-[#F3F5F8] hover:border-[#0F2744]/40'
                                    }`}
                                >
                                    <div className="flex w-full items-center justify-between">
                                        <Youtube className="size-5 text-red-600" />
                                        <span className="rounded bg-[#0C6C41] px-2 py-0.5 text-[10px] font-bold text-white uppercase">
                                            Disarankan
                                        </span>
                                    </div>
                                    <div className="mt-2 font-heading text-sm font-bold text-[#0F2744]">
                                        Link YouTube
                                    </div>
                                    <p className="mt-0.5 text-[11px] text-slate-600">
                                        Hemat ruang server, pemutaran cepat
                                        &amp; stabil.
                                    </p>
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        form.setData('recording_type', 'none')
                                    }
                                    className={`flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition ${
                                        form.data.recording_type === 'none'
                                            ? 'border-[#0F2744] bg-[#DFE6EF] ring-1 ring-[#0F2744]'
                                            : 'border-slate-300 bg-[#F3F5F8] hover:border-[#0F2744]/40'
                                    }`}
                                >
                                    <Film className="size-5 text-slate-500" />
                                    <div className="mt-2 font-heading text-sm font-bold text-[#0F2744]">
                                        Belum Ada Rekaman
                                    </div>
                                    <p className="mt-0.5 text-[11px] text-slate-600">
                                        Untuk jadwal mendatang atau sesi tanpa
                                        rekaman.
                                    </p>
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        form.setData('recording_type', 'file')
                                    }
                                    className={`flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition ${
                                        form.data.recording_type === 'file'
                                            ? 'border-amber-500 bg-amber-50/90 ring-1 ring-amber-500'
                                            : 'border-slate-300 bg-[#F3F5F8] hover:border-[#0F2744]/40'
                                    }`}
                                >
                                    <UploadCloud className="size-5 text-amber-700" />
                                    <div className="mt-2 font-heading text-sm font-bold text-[#0F2744]">
                                        Unggah File Video
                                    </div>
                                    <p className="mt-0.5 text-[11px] text-slate-600">
                                        MP4 / WebM langsung ke server (maks.{' '}
                                        {maxVideoMb} MB).
                                    </p>
                                </button>
                            </div>

                            {showLocalFileReplaceNotice && (
                                <div className="rounded-xl border border-sky-200 bg-sky-50 p-3.5 text-xs text-sky-900">
                                    Sesi ini sebelumnya memiliki file video
                                    lokal (
                                    <strong>
                                        {session.recording_file_name}
                                        {session.recording_file_size_label
                                            ? ` • ${session.recording_file_size_label}`
                                            : ''}
                                    </strong>
                                    ). Saat disimpan, file video lokal tersebut
                                    akan otomatis dihapus untuk menghemat ruang
                                    server.
                                </div>
                            )}

                            {form.data.recording_type === 'youtube' && (
                                <div className="space-y-4">
                                    <div className="grid gap-1.5">
                                        <Label
                                            htmlFor="recording_youtube_url"
                                            className="text-xs font-semibold text-[#0F2744]"
                                        >
                                            Tautan Video YouTube *
                                        </Label>
                                        <Input
                                            id="recording_youtube_url"
                                            type="url"
                                            value={
                                                form.data.recording_youtube_url
                                            }
                                            onChange={(e) =>
                                                form.setData(
                                                    'recording_youtube_url',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="https://www.youtube.com/watch?v=... atau https://youtu.be/..."
                                            className="border-slate-300 bg-[#F3F5F8]"
                                        />
                                        <p className="text-[11px] text-slate-600">
                                            Tip: Video di YouTube dapat diatur
                                            sebagai{' '}
                                            <em>Unlisted (Tidak Publik)</em>{' '}
                                            bila hanya untuk akses internal
                                            pegawai melalui K3 Hub.
                                        </p>
                                        <InputError
                                            message={
                                                form.errors
                                                    .recording_youtube_url
                                            }
                                        />
                                    </div>

                                    {youtubePreviewUrl && (
                                        <div className="overflow-hidden rounded-xl border border-slate-300 bg-[#0B1626] p-3">
                                            <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-emerald-300">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <CheckCircle2 className="size-3.5" />
                                                    Pratinjau Video YouTube
                                                </span>
                                            </div>
                                            <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
                                                <iframe
                                                    src={youtubePreviewUrl}
                                                    title="Pratinjau YouTube"
                                                    className="h-full w-full"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                    allowFullScreen
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {form.data.recording_type === 'file' && (
                                <div className="space-y-4">
                                    {/* Mandatory Warning Banner recommending YouTube Link */}
                                    <div
                                        role="alert"
                                        className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950"
                                    >
                                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                            <div className="flex items-start gap-2.5">
                                                <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-700" />
                                                <div>
                                                    <p className="font-bold text-amber-950">
                                                        Peringatan Kapasitas
                                                        Server: Disarankan
                                                        Menggunakan Fitur Link
                                                        YouTube
                                                    </p>
                                                    <p className="mt-1 leading-relaxed text-amber-900">
                                                        Mengunggah file video
                                                        langsung (maksimal{' '}
                                                        <strong>
                                                            {maxVideoMb} MB
                                                        </strong>
                                                        ) akan memakan ruang
                                                        penyimpanan server yang
                                                        besar. Saat ini ruang
                                                        rekaman terpakai:{' '}
                                                        <strong>
                                                            {
                                                                storageUsage.formatted
                                                            }
                                                        </strong>{' '}
                                                        (
                                                        {
                                                            storageUsage.file_count
                                                        }{' '}
                                                        file). Sangat disarankan
                                                        mengunggah rekaman ke
                                                        YouTube (mode Publik
                                                        atau <em>Unlisted</em>)
                                                        lalu memakai fitur{' '}
                                                        <strong>
                                                            Link YouTube
                                                        </strong>
                                                        .
                                                    </p>
                                                </div>
                                            </div>
                                            <Button
                                                type="button"
                                                size="sm"
                                                onClick={() =>
                                                    form.setData(
                                                        'recording_type',
                                                        'youtube',
                                                    )
                                                }
                                                className="shrink-0 bg-[#0C6C41] text-xs text-white hover:bg-[#095633]"
                                            >
                                                <Youtube className="mr-1.5 size-3.5" />
                                                Gunakan Link YouTube
                                            </Button>
                                        </div>
                                    </div>

                                    {isEdit &&
                                        session.has_recording_file &&
                                        !uploadedVideoLabel && (
                                            <div className="flex items-center justify-between rounded-xl border border-slate-300 bg-[#F3F5F8] p-3.5 text-xs">
                                                <div className="flex items-center gap-2.5 text-[#0F2744]">
                                                    <FileCheck2 className="size-4 text-[#0C6C41]" />
                                                    <span>
                                                        File tersimpan saat ini:{' '}
                                                        <strong>
                                                            {
                                                                session.recording_file_name
                                                            }
                                                        </strong>{' '}
                                                        (
                                                        {
                                                            session.recording_file_size_label
                                                        }
                                                        )
                                                    </span>
                                                </div>
                                            </div>
                                        )}

                                    {uploadedVideoLabel && (
                                        <div className="flex items-center justify-between rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-950">
                                            <div className="flex items-center gap-2">
                                                <CheckCircle2 className="size-4 text-[#0C6C41]" />
                                                <span>
                                                    Video siap disimpan:{' '}
                                                    <strong>
                                                        {uploadedVideoLabel}
                                                    </strong>
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    <input
                                        ref={videoInputRef}
                                        type="file"
                                        accept=".mp4,.webm,video/mp4,video/webm"
                                        onChange={handleVideoSelect}
                                        className="sr-only"
                                    />

                                    <div
                                        onDragOver={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            setIsDraggingVideo(true);
                                        }}
                                        onDragLeave={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            setIsDraggingVideo(false);
                                        }}
                                        onDrop={handleVideoDrop}
                                        className={`rounded-xl border-2 border-dashed p-6 text-center transition ${
                                            isDraggingVideo
                                                ? 'border-[#0C6C41] bg-emerald-50/70'
                                                : 'border-slate-300 bg-[#F3F5F8]'
                                        }`}
                                    >
                                        <UploadCloud className="mx-auto size-8 text-slate-500" />
                                        <p className="mt-2 text-sm font-semibold text-[#0F2744]">
                                            Tarik &amp; lepas file video atau
                                            pilih dari komputer
                                        </p>
                                        <p className="mt-1 text-xs text-slate-600">
                                            Format .mp4 / .webm (maks.{' '}
                                            {maxVideoMb} MB) &bull; Diunggah
                                            bertahap per {videoChunkMb} MB.
                                        </p>

                                        <div className="mt-4 flex justify-center gap-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                disabled={isUploadingVideo}
                                                onClick={() =>
                                                    videoInputRef.current?.click()
                                                }
                                                className="border-slate-300 bg-white text-[#0F2744]"
                                            >
                                                {isUploadingVideo ? (
                                                    'Mengunggah...'
                                                ) : uploadedVideoLabel ||
                                                  (isEdit &&
                                                      session.has_recording_file) ? (
                                                    <>
                                                        <RefreshCw className="mr-1.5 size-3.5" />
                                                        Ganti File Video
                                                    </>
                                                ) : (
                                                    'Pilih File Video'
                                                )}
                                            </Button>

                                            {isUploadingVideo && (
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    onClick={cancelVideoUpload}
                                                >
                                                    Batalkan
                                                </Button>
                                            )}
                                        </div>

                                        {isUploadingVideo && (
                                            <div className="mx-auto mt-4 max-w-md">
                                                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                                                    <div
                                                        className="h-full bg-[#0C6C41] transition-all duration-200"
                                                        style={{
                                                            width: `${uploadProgress}%`,
                                                        }}
                                                    />
                                                </div>
                                                <p className="mt-1.5 text-xs font-semibold text-[#0F2744]">
                                                    Mengunggah rekaman:{' '}
                                                    {uploadProgress}%
                                                </p>
                                            </div>
                                        )}

                                        {videoError && (
                                            <p className="mt-2 text-xs font-medium text-red-600">
                                                {videoError}
                                            </p>
                                        )}
                                        <InputError
                                            message={
                                                form.errors
                                                    .uploaded_recording_path
                                            }
                                        />
                                    </div>
                                </div>
                            )}
                        </section>
                    </div>

                    {/* Right 4 Columns: Publikasi, Agenda Sync, Presentasi PDF, Ringkasan */}
                    <div className="min-w-0 space-y-6 lg:col-span-4">
                        {/* Card 1: Klasifikasi & Sinkronisasi Agenda */}
                        <section className="space-y-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                            <h2 className="border-b border-slate-300/80 pb-3 font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                Klasifikasi &amp; Publikasi
                            </h2>

                            <div className="grid min-w-0 gap-1.5">
                                <Label className="text-xs font-semibold text-[#0F2744]">
                                    Bidang / Kategori K3
                                </Label>
                                <K3Select
                                    value={form.data.category_id}
                                    onValueChange={(val) =>
                                        form.setData('category_id', val)
                                    }
                                    emptyOptionLabel="Pilih Bidang K3"
                                    options={categories.map((c) => ({
                                        value: String(c.id),
                                        label: c.name,
                                    }))}
                                />
                                <InputError message={form.errors.category_id} />
                            </div>

                            <div className="grid min-w-0 gap-1.5">
                                <Label className="text-xs font-semibold text-[#0F2744]">
                                    Status Publikasi *
                                </Label>
                                <K3Select
                                    value={form.data.status}
                                    onValueChange={(val) =>
                                        form.setData('status', val)
                                    }
                                    options={contentStatuses.map((s) => ({
                                        value: s.value,
                                        label: s.label,
                                    }))}
                                />
                                <InputError message={form.errors.status} />
                            </div>

                            <div className="rounded-xl border border-emerald-300 bg-emerald-50/90 p-3.5 text-xs leading-relaxed text-slate-700">
                                <span className="flex items-center gap-1.5 font-bold text-[#0F2744]">
                                    <Newspaper className="size-3.5 text-[#0C6C41]" />
                                    Otomatis Tersinkron ke Agenda &amp; Kegiatan
                                </span>
                                <span className="mt-0.5 block text-[11px] text-slate-600">
                                    Sesi acara rutin langsung tampil di halaman
                                    publik Artikel (Agenda &amp; Kegiatan) serta
                                    tersinkron 2 arah bila disunting dari sana.
                                </span>
                                {isEdit && session.article_slug && (
                                    <Link
                                        href={publicArticleShow(
                                            session.article_slug,
                                        )}
                                        target="_blank"
                                        className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#0C6C41] hover:underline"
                                    >
                                        Lihat Agenda Publik{' '}
                                        <ExternalLink className="size-3" />
                                    </Link>
                                )}
                            </div>
                        </section>

                        {/* Poster / Gambar Sampul */}
                        <section className="space-y-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                            <div className="flex items-center justify-between border-b border-slate-300/80 pb-2.5">
                                <div className="flex items-center gap-2">
                                    <ImagePlus className="size-4 text-[#0C6C41]" />
                                    <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                        Poster / Sampul
                                    </h2>
                                </div>
                                <span className="rounded-full bg-[#DFE6EF] px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                                    Maks. {maxImageMb} MB
                                </span>
                            </div>

                            <p className="text-[11px] leading-relaxed text-slate-600">
                                Poster atau flyer sesi akan otomatis tampil di
                                halaman Acara Rutin dan sebagai gambar sampul
                                Agenda &amp; Kegiatan.
                            </p>

                            <input
                                ref={coverInputRef}
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => {
                                    handleSelectCover(
                                        e.target.files?.[0] ?? null,
                                    );
                                    e.target.value = '';
                                }}
                                className="sr-only"
                            />

                            {activeCoverPreview ? (
                                <div className="group relative overflow-hidden rounded-xl border border-slate-300 bg-[#F3F5F8] shadow-xs">
                                    <img
                                        src={activeCoverPreview}
                                        alt="Pratinjau poster sesi"
                                        className="aspect-video w-full object-cover"
                                    />
                                    <div className="flex items-center justify-between border-t border-slate-200 bg-[#FAFBFD] px-3 py-2 text-[11px]">
                                        <span className="truncate font-semibold text-[#0F2744]">
                                            {form.data.cover_image
                                                ? form.data.cover_image.name
                                                : 'Poster tersimpan'}
                                        </span>
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    coverInputRef.current?.click()
                                                }
                                                className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 font-semibold text-[#0F2744] hover:border-[#0C6C41]"
                                            >
                                                <RefreshCw className="size-3" />{' '}
                                                Ganti
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleClearCover}
                                                className="inline-flex cursor-pointer items-center gap-1 rounded bg-red-600 px-2 py-0.5 font-semibold text-white hover:bg-red-700"
                                            >
                                                <Trash2 className="size-3" />{' '}
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div
                                    onDragOver={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setIsDraggingCover(true);
                                    }}
                                    onDragLeave={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setIsDraggingCover(false);
                                    }}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setIsDraggingCover(false);
                                        handleSelectCover(
                                            e.dataTransfer.files?.[0] ?? null,
                                        );
                                    }}
                                    onClick={() =>
                                        coverInputRef.current?.click()
                                    }
                                    className={`cursor-pointer rounded-xl border-2 border-dashed p-5 text-center transition ${
                                        isDraggingCover
                                            ? 'border-[#0C6C41] bg-emerald-50/70'
                                            : 'border-slate-300 bg-[#F3F5F8] hover:border-[#0C6C41]/60'
                                    }`}
                                >
                                    <ImagePlus className="mx-auto size-6 text-[#0C6C41]" />
                                    <p className="mt-1.5 text-xs font-bold text-[#0F2744]">
                                        Klik atau tarik poster ke sini
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-slate-500">
                                        JPG, PNG, atau WebP
                                    </p>
                                </div>
                            )}

                            {isEdit &&
                                session?.cover_image_url &&
                                form.data.remove_cover && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            form.setData('remove_cover', false)
                                        }
                                        className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#0C6C41] hover:underline"
                                    >
                                        <Undo2 className="size-3" /> Urungkan
                                        hapus poster
                                    </button>
                                )}

                            {coverError && (
                                <p className="text-xs font-medium text-red-600">
                                    {coverError}
                                </p>
                            )}
                            <InputError message={form.errors.cover_image} />
                        </section>

                        {/* Card 2: Dokumen Presentasi PDF -> Dokumen K3 */}
                        <section className="space-y-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                            <div className="flex items-center justify-between border-b border-slate-300/80 pb-2.5">
                                <div className="flex items-center gap-2">
                                    <FileUp className="size-4 text-[#0C6C41]" />
                                    <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                        Presentasi PDF
                                    </h2>
                                </div>
                                <span className="rounded-full bg-[#DFE6EF] px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                                    Maks. {maxPdfMb} MB
                                </span>
                            </div>

                            <p className="text-[11px] leading-relaxed text-slate-600">
                                Berkas PDF masuk otomatis ke Repositori Dokumen
                                K3 jenis{' '}
                                <strong className="text-[#0F2744]">
                                    Edukasi &amp; Materi K3
                                </strong>
                                .
                            </p>

                            {/* Access Mode Segmented Toggle */}
                            <div className="space-y-1.5">
                                <div className="text-[11px] font-semibold text-[#0F2744]">
                                    Akses Dokumen Baru di Dokumen K3:
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            form.setData(
                                                'presentation_is_internal_only',
                                                false,
                                            )
                                        }
                                        className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                                            !form.data
                                                .presentation_is_internal_only
                                                ? 'border-[#0C6C41] bg-emerald-50 text-[#0C6C41]'
                                                : 'border-slate-300 bg-[#F3F5F8] text-slate-600'
                                        }`}
                                    >
                                        <Globe className="size-3.5" /> Publik
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            form.setData(
                                                'presentation_is_internal_only',
                                                true,
                                            )
                                        }
                                        className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                                            form.data
                                                .presentation_is_internal_only
                                                ? 'border-amber-500 bg-amber-50 text-amber-800'
                                                : 'border-slate-300 bg-[#F3F5F8] text-slate-600'
                                        }`}
                                    >
                                        <Lock className="size-3.5" /> Internal
                                    </button>
                                </div>
                            </div>

                            {/* Drag-and-Drop PDF Dropzone */}
                            <input
                                ref={pdfInputRef}
                                type="file"
                                accept=".pdf,application/pdf"
                                multiple
                                onChange={handleAddPdfFiles}
                                className="sr-only"
                            />
                            <div
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setIsDraggingPdf(true);
                                }}
                                onDragLeave={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setIsDraggingPdf(false);
                                }}
                                onDrop={handlePdfDrop}
                                onClick={() => pdfInputRef.current?.click()}
                                className={`cursor-pointer rounded-xl border-2 border-dashed p-4 text-center transition ${
                                    isDraggingPdf
                                        ? 'border-[#0C6C41] bg-emerald-50/70'
                                        : 'border-slate-300 bg-[#F3F5F8] hover:border-[#0C6C41]/60'
                                }`}
                            >
                                <UploadCloud className="mx-auto size-6 text-[#0C6C41]" />
                                <p className="mt-1.5 text-xs font-bold text-[#0F2744]">
                                    Klik atau tarik file PDF ke sini
                                </p>
                                <p className="mt-0.5 text-[11px] text-slate-500">
                                    Dapat memilih beberapa PDF sekaligus
                                </p>
                            </div>

                            {pdfError && (
                                <p className="text-xs font-medium text-red-600">
                                    {pdfError}
                                </p>
                            )}
                            <InputError
                                message={form.errors.presentation_files}
                            />

                            {/* Pending New PDFs */}
                            {form.data.presentation_files.length > 0 && (
                                <div className="space-y-2">
                                    <div className="text-[11px] font-bold text-[#0C6C41] uppercase">
                                        Siap Diunggah (
                                        {form.data.presentation_files.length})
                                    </div>
                                    {form.data.presentation_files.map(
                                        (file, index) => (
                                            <div
                                                key={`${file.name}-${index}`}
                                                className="space-y-1.5 rounded-xl border border-emerald-300/90 bg-emerald-50/90 p-3 text-xs"
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="inline-flex min-w-0 items-center gap-1.5 font-semibold text-emerald-950">
                                                        <FileText className="size-3.5 shrink-0 text-[#0C6C41]" />
                                                        <span className="truncate">
                                                            {file.name}
                                                        </span>
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removePendingPdf(
                                                                index,
                                                            )
                                                        }
                                                        className="cursor-pointer text-red-600 hover:text-red-700"
                                                        title="Hapus"
                                                    >
                                                        <Trash2 className="size-3.5" />
                                                    </button>
                                                </div>
                                                <Input
                                                    value={
                                                        form.data
                                                            .presentation_titles[
                                                            index
                                                        ] ?? ''
                                                    }
                                                    onChange={(e) =>
                                                        updatePendingPdfTitle(
                                                            index,
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Judul dokumen di Dokumen K3"
                                                    className="h-8 border-emerald-200 bg-white text-xs"
                                                />
                                                <div className="text-[10px] font-medium text-emerald-800">
                                                    {formatBytes(file.size)}
                                                </div>
                                            </div>
                                        ),
                                    )}
                                </div>
                            )}

                            {/* Attached / Existing Documents */}
                            <div className="space-y-2.5 border-t border-slate-300/80 pt-3">
                                <div className="text-xs font-bold text-[#0F2744]">
                                    Dokumen Terhubung ({attachedDocs.length})
                                </div>

                                {attachedDocs.map((doc) => (
                                    <div
                                        key={doc.id}
                                        className="flex items-start justify-between gap-2 rounded-xl border border-slate-300 bg-[#F3F5F8] p-3 text-xs"
                                    >
                                        <div className="min-w-0">
                                            <div className="font-bold text-[#0F2744]">
                                                {doc.title}
                                            </div>
                                            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600">
                                                <span>
                                                    {doc.document_number ??
                                                        'PDF'}
                                                </span>
                                                {doc.file_size_label && (
                                                    <span>
                                                        &bull;{' '}
                                                        {doc.file_size_label}
                                                    </span>
                                                )}
                                                <span
                                                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                                        doc.is_internal_only
                                                            ? 'bg-amber-100 text-amber-800'
                                                            : 'bg-emerald-100 text-emerald-800'
                                                    }`}
                                                >
                                                    {doc.is_internal_only
                                                        ? 'Internal'
                                                        : 'Publik'}
                                                </span>
                                                {doc.has_file === false && (
                                                    <span className="rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                                                        Berkas PDF tidak
                                                        ditemukan
                                                    </span>
                                                )}
                                            </div>
                                            {doc.slug && (
                                                <Link
                                                    href={edukasiMaterialShow(
                                                        doc.slug,
                                                    )}
                                                    target="_blank"
                                                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0C6C41] hover:underline"
                                                >
                                                    Pratinjau Dokumen{' '}
                                                    <ExternalLink className="size-3" />
                                                </Link>
                                            )}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                detachDocument(doc.id)
                                            }
                                            className="shrink-0 cursor-pointer text-[11px] font-semibold text-red-600 hover:underline"
                                        >
                                            Lepas
                                        </button>
                                    </div>
                                ))}

                                <div className="flex items-center gap-2 pt-1">
                                    <div className="min-w-0 flex-1">
                                        <K3Select
                                            value={selectedExistingDocId}
                                            onValueChange={
                                                setSelectedExistingDocId
                                            }
                                            emptyOptionLabel="Tautkan dari Dokumen K3..."
                                            options={existingDocuments
                                                .filter(
                                                    (d) =>
                                                        !form.data.attached_document_ids.includes(
                                                            d.id,
                                                        ),
                                                )
                                                .map((d) => ({
                                                    value: String(d.id),
                                                    label: `[${d.type_label}] ${d.title}`,
                                                }))}
                                        />
                                    </div>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={attachExistingDocument}
                                        disabled={!selectedExistingDocId}
                                        className="shrink-0 border-slate-300 bg-[#FAFBFD]"
                                    >
                                        <Plus className="size-3.5" />
                                    </Button>
                                </div>
                            </div>
                        </section>

                        {/* Card 3: Ringkasan Kelengkapan & Simpan */}
                        <section className="space-y-3 rounded-2xl border border-slate-300/80 bg-[#DFE6EF] p-5">
                            <h3 className="font-heading text-xs font-bold tracking-wider text-[#0F2744] uppercase">
                                Ringkasan Kelengkapan
                            </h3>
                            <div className="space-y-2 text-xs">
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-600">
                                        Agenda &amp; Kegiatan
                                    </span>
                                    <span className="font-bold text-[#0C6C41]">
                                        Otomatis tersinkron
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-600">
                                        Poster / Sampul
                                    </span>
                                    <span className="font-bold text-[#0F2744]">
                                        {activeCoverPreview
                                            ? 'Ada'
                                            : 'Belum ada'}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-600">
                                        Materi PDF (Dokumen K3)
                                    </span>
                                    <span className="font-bold text-[#0F2744]">
                                        {totalLinkedPdfs} berkas
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-slate-600">
                                        Sumber Rekaman
                                    </span>
                                    <span className="font-bold text-[#0F2744]">
                                        {form.data.recording_type === 'youtube'
                                            ? 'Link YouTube'
                                            : form.data.recording_type ===
                                                'file'
                                              ? 'File Video Lokal'
                                              : 'Belum ada'}
                                    </span>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                disabled={form.processing || isUploadingVideo}
                                className="mt-2 w-full bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                            >
                                {form.processing ? (
                                    <Spinner className="mr-1.5 size-4" />
                                ) : (
                                    <Save className="mr-1.5 size-4" />
                                )}
                                {isEdit
                                    ? 'Simpan Perubahan'
                                    : 'Simpan Sesi Acara Rutin'}
                            </Button>
                        </section>
                    </div>
                </div>
            </form>
        </>
    );
}

AdminRoutineEventForm.layout = {
    breadcrumbs: [
        { title: 'Dasbor Pegawai', href: dashboard() },
        { title: 'Kelola Acara Rutin', href: adminRoutineEventsIndex() },
        { title: 'Formulir Sesi', href: '#' },
    ],
};
