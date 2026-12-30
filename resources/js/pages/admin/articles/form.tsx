import { Head, Link, useForm } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowLeft,
    BookOpen,
    Calendar,
    ExternalLink,
    FileText,
    Globe,
    ImagePlus,
    MapPin,
    Newspaper,
    Radio,
    RefreshCw,
    Save,
    Send,
    Tag as TagIcon,
    Trash2,
    Undo2,
    UploadCloud,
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
import {
    index as adminArticlesIndex,
    store,
    update,
} from '@/routes/admin/articles';
import { edit as editRoutineSession } from '@/routes/admin/routine-events';
import type { OptionItem } from '@/types';

type ArticleFormModel = {
    id: number;
    title: string;
    type: string;
    category_id: number | string;
    content: string;
    excerpt: string;
    event_date: string;
    location: string;
    status: string;
    status_label?: string;
    review_notes?: string | null;
    reviewer_name?: string | null;
    reviewed_at?: string | null;
    submitted_at?: string | null;
    meta_title: string;
    meta_description: string;
    cover_image_url: string | null;
    slug: string;
    tags: number[];
    routine_session: { id: number; label: string } | null;
};

type Props = {
    article: ArticleFormModel | null;
    categories: { id: number; name: string }[];
    tags: { id: number; name: string }[];
    articleTypes: OptionItem[];
    contentStatuses: OptionItem[];
    isAdmin: boolean;
    maxImageMb: number;
};

const typeIcons: Record<string, typeof Newspaper> = {
    news: Newspaper,
    lesson_learned: BookOpen,
    agenda: Calendar,
};

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function formatFileSize(bytes: number): string {
    if (bytes < 1024) {
        return `${bytes} B`;
    }
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AdminArticleForm({
    article,
    categories,
    tags,
    articleTypes,
    contentStatuses,
    isAdmin,
    maxImageMb,
}: Props) {
    const isEdit = article !== null;
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [localImageError, setLocalImageError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const initialStatus = isAdmin
        ? (article?.status ?? 'published')
        : article?.status === 'pending_review'
          ? 'pending_review'
          : 'draft';

    const form = useForm({
        _method: isEdit ? 'put' : 'post',
        title: article?.title ?? '',
        type: article?.type ?? 'news',
        category_id: article?.category_id ? String(article.category_id) : '',
        content: article?.content ?? '',
        excerpt: article?.excerpt ?? '',
        event_date: article?.event_date ?? '',
        location: article?.location ?? '',
        status: initialStatus,
        meta_title: article?.meta_title ?? '',
        meta_description: article?.meta_description ?? '',
        cover_image: null as File | null,
        remove_cover: false,
        tags: article?.tags ?? ([] as number[]),
    });

    useEffect(() => {
        if (!form.data.cover_image) {
            setPreviewUrl(null);
            return;
        }

        const objectUrl = URL.createObjectURL(form.data.cover_image);
        setPreviewUrl(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [form.data.cover_image]);

    const toggleTag = (tagId: number) => {
        const exists = form.data.tags.includes(tagId);
        form.setData(
            'tags',
            exists
                ? form.data.tags.filter((id) => id !== tagId)
                : [...form.data.tags, tagId],
        );
    };

    const submitWithStatus = (targetStatus: string) => {
        const url = isEdit ? update(article.id).url : store().url;
        form.transform((data) => ({
            ...data,
            status: targetStatus,
        }));
        form.post(url, { forceFormData: true });
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        submitWithStatus(form.data.status);
    };

    const handleSelectImage = (file: File | null) => {
        if (!file) {
            return;
        }

        if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
            setLocalImageError('Format file harus berupa JPG, PNG, atau WebP.');
            return;
        }

        if (file.size > maxImageMb * 1024 * 1024) {
            setLocalImageError(
                `Ukuran gambar melebihi batas maksimal ${maxImageMb} MB.`,
            );
            return;
        }

        setLocalImageError(null);
        form.setData((prev) => ({
            ...prev,
            cover_image: file,
            remove_cover: false,
        }));
    };

    const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        handleSelectImage(e.target.files?.[0] ?? null);
        e.target.value = '';
    };

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isDragging) {
            setIsDragging(true);
        }
    };

    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files?.[0] ?? null;
        handleSelectImage(droppedFile);
    };

    const handleClearCover = () => {
        setLocalImageError(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }

        if (form.data.cover_image) {
            form.setData('cover_image', null);
            return;
        }

        if (isEdit && article?.cover_image_url) {
            form.setData('remove_cover', true);
        }
    };

    const activeCoverPreview =
        previewUrl ??
        (!form.data.remove_cover ? (article?.cover_image_url ?? null) : null);
    const plainContent = stripHtmlToPlainText(form.data.content);
    const wordCount = plainContent ? plainContent.split(/\s+/).length : 0;

    return (
        <>
            <Head
                title={
                    isEdit ? 'Ubah Artikel / Agenda' : 'Tambah Artikel / Agenda'
                }
            />

            <form
                onSubmit={submit}
                className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6"
            >
                {/* Header Bar */}
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:flex-row sm:items-center">
                    <div>
                        <Link
                            href={adminArticlesIndex()}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2744] hover:text-[#0C6C41]"
                        >
                            <ArrowLeft className="size-3.5" /> Kembali ke Daftar
                            Artikel &amp; Agenda
                        </Link>
                        <h1 className="mt-1.5 font-heading text-2xl font-bold text-[#0F2744]">
                            {isEdit
                                ? 'Sunting Publikasi & Agenda'
                                : 'Buat Artikel / Agenda Baru'}
                        </h1>
                        <p className="mt-0.5 text-xs text-slate-600">
                            Susun berita direktorat, pembelajaran lapangan
                            (lesson learned), atau jadwal kegiatan pembinaan K3.
                        </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                        <Button
                            asChild
                            type="button"
                            variant="outline"
                            className="border-slate-300 bg-[#DFE6EF] text-[#0F2744] hover:bg-slate-300/70"
                        >
                            <Link href={adminArticlesIndex()}>Batal</Link>
                        </Button>
                        {isAdmin ? (
                            <Button
                                type="submit"
                                disabled={form.processing}
                                className="cursor-pointer bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                            >
                                {form.processing ? (
                                    <Spinner />
                                ) : (
                                    <Save className="mr-1.5 size-4" />
                                )}
                                {isEdit
                                    ? 'Simpan Perubahan'
                                    : 'Terbitkan / Simpan'}
                            </Button>
                        ) : (
                            <>
                                <Button
                                    type="button"
                                    disabled={form.processing}
                                    onClick={() => submitWithStatus('draft')}
                                    variant="outline"
                                    className="cursor-pointer border-slate-300 bg-white text-[#0F2744] hover:bg-slate-100"
                                >
                                    <Save className="mr-1.5 size-4" />
                                    Simpan sebagai Draf
                                </Button>
                                <Button
                                    type="button"
                                    disabled={form.processing}
                                    onClick={() =>
                                        submitWithStatus('pending_review')
                                    }
                                    className="cursor-pointer bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                                >
                                    {form.processing ? (
                                        <Spinner />
                                    ) : (
                                        <Send className="mr-1.5 size-4" />
                                    )}
                                    Simpan &amp; Ajukan Review
                                </Button>
                            </>
                        )}
                    </div>
                </div>

                {/* Reviewer Revision Notes Banner */}
                {article?.status === 'needs_revision' &&
                    article.review_notes && (
                        <div className="rounded-2xl border border-amber-300 bg-amber-50/90 p-5 text-amber-950">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="mt-0.5 size-5 shrink-0 text-amber-700" />
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="font-heading text-sm font-extrabold">
                                            Naskah Dikembalikan oleh Reviewer —
                                            Perlu Revisi
                                        </p>
                                        <span className="text-xs font-medium text-amber-800">
                                            {article.reviewer_name ??
                                                'Reviewer'}{' '}
                                            {article.reviewed_at
                                                ? `• ${article.reviewed_at}`
                                                : ''}
                                        </span>
                                    </div>
                                    <p className="mt-2 rounded-xl border border-amber-200 bg-white/85 p-3 text-sm leading-relaxed whitespace-pre-wrap text-slate-800">
                                        {article.review_notes}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                {/* 2-Way Sync Notice for Linked Routine Session */}
                {article?.routine_session && (
                    <div className="flex flex-col justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50/90 p-4 text-xs text-emerald-950 sm:flex-row sm:items-center">
                        <div className="flex items-start gap-2.5">
                            <Radio className="mt-0.5 size-4 shrink-0 text-[#0C6C41]" />
                            <div>
                                <p className="font-bold text-[#0F2744]">
                                    Terhubung 2 Arah dengan Acara Rutin:{' '}
                                    {article.routine_session.label}
                                </p>
                                <p className="mt-0.5 text-slate-700">
                                    Perubahan judul, ringkasan, tanggal, lokasi,
                                    sampul, atau status di sini akan otomatis
                                    memperbarui sesi Acara Rutin. Untuk mengatur
                                    presentasi PDF &amp; rekaman video, kelola
                                    lewat sesi Acara Rutin.
                                </p>
                            </div>
                        </div>
                        <Button
                            asChild
                            size="sm"
                            variant="outline"
                            className="shrink-0 border-emerald-300 bg-white text-[#0C6C41] hover:bg-emerald-100/70"
                        >
                            <Link
                                href={editRoutineSession(
                                    article.routine_session.id,
                                )}
                            >
                                Kelola Sesi &amp; Rekaman{' '}
                                <ExternalLink className="ml-1.5 size-3.5" />
                            </Link>
                        </Button>
                    </div>
                )}

                {/* 2-Column Editorial Layout */}
                <div className="grid gap-6 lg:grid-cols-12">
                    {/* Left 8 Columns: Main Content Editor */}
                    <div className="space-y-6 lg:col-span-8">
                        <div className="space-y-5 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:p-6">
                            <div className="flex items-center gap-2 border-b border-slate-300/80 pb-3">
                                <FileText className="size-4 text-[#0C6C41]" />
                                <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                    Materi Utama Publikasi
                                </h2>
                            </div>

                            <div className="grid gap-1.5">
                                <Label
                                    htmlFor="title"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Judul Artikel / Agenda *
                                </Label>
                                <Input
                                    id="title"
                                    required
                                    value={form.data.title}
                                    onChange={(e) =>
                                        form.setData('title', e.target.value)
                                    }
                                    placeholder="Contoh: Harmonisasi Standar Pengujian K3 Tahun 2026..."
                                    className="h-11 border-slate-300 bg-[#F3F5F8] text-base font-semibold text-[#0F2744] placeholder:font-normal placeholder:text-slate-400"
                                />
                                <InputError message={form.errors.title} />
                            </div>

                            <div className="grid gap-1.5">
                                <div className="flex items-center justify-between">
                                    <Label
                                        htmlFor="excerpt"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Ringkasan Singkat (Excerpt)
                                    </Label>
                                    <span className="text-[11px] text-slate-500">
                                        {form.data.excerpt.length} / 1000
                                        karakter
                                    </span>
                                </div>
                                <textarea
                                    id="excerpt"
                                    rows={2}
                                    maxLength={1000}
                                    value={form.data.excerpt}
                                    onChange={(e) =>
                                        form.setData('excerpt', e.target.value)
                                    }
                                    placeholder="Ringkasan pendek yang tampil pada kartu beranda dan pratinjau daftar artikel..."
                                    className="w-full rounded-xl border border-slate-300 bg-[#F3F5F8] p-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F2744] focus:outline-none"
                                />
                                <InputError message={form.errors.excerpt} />
                            </div>

                            <div className="grid gap-1.5">
                                <div className="flex items-center justify-between">
                                    <Label
                                        htmlFor="content"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Isi Konten Lengkap *
                                    </Label>
                                    <span className="text-[11px] text-slate-500">
                                        {wordCount} kata
                                    </span>
                                </div>
                                <K3RichTextEditor
                                    id="content"
                                    required
                                    value={form.data.content}
                                    onChange={(val) =>
                                        form.setData('content', val)
                                    }
                                    minHeightClass="min-h-[320px]"
                                    placeholder="Tuliskan isi berita, uraian teknis lesson learned, atau susunan detail kegiatan..."
                                />
                                <InputError message={form.errors.content} />
                            </div>
                        </div>

                        {/* SEO Metadata Card */}
                        <div className="space-y-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:p-6">
                            <div className="flex items-center gap-2 border-b border-slate-300/80 pb-3">
                                <Globe className="size-4 text-[#0F2744]" />
                                <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                    Optimasi Pencarian (SEO — Opsional)
                                </h2>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="grid gap-1.5 sm:col-span-2">
                                    <Label
                                        htmlFor="meta_title"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Meta Title
                                    </Label>
                                    <Input
                                        id="meta_title"
                                        value={form.data.meta_title}
                                        onChange={(e) =>
                                            form.setData(
                                                'meta_title',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Kosongkan untuk otomatis mengikuti judul publikasi"
                                        className="border-slate-300 bg-[#F3F5F8]"
                                    />
                                    <InputError
                                        message={form.errors.meta_title}
                                    />
                                </div>

                                <div className="grid gap-1.5 sm:col-span-2">
                                    <Label
                                        htmlFor="meta_description"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Meta Description
                                    </Label>
                                    <textarea
                                        id="meta_description"
                                        rows={2}
                                        maxLength={500}
                                        value={form.data.meta_description}
                                        onChange={(e) =>
                                            form.setData(
                                                'meta_description',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Deskripsi singkat untuk hasil mesin pencari..."
                                        className="w-full rounded-xl border border-slate-300 bg-[#F3F5F8] p-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F2744] focus:outline-none"
                                    />
                                    <InputError
                                        message={form.errors.meta_description}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right 4 Columns: Settings, Agenda Details, Cover Image, Tags */}
                    <div className="min-w-0 space-y-6 lg:col-span-4">
                        {/* Publication Settings Card */}
                        <div className="space-y-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                            <h2 className="border-b border-slate-300/80 pb-3 font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                Pengaturan Publikasi
                            </h2>

                            <div className="grid gap-2">
                                <Label className="text-xs font-semibold text-[#0F2744]">
                                    Jenis Publikasi *
                                </Label>
                                <div className="grid gap-2">
                                    {articleTypes.map((at) => {
                                        const Icon =
                                            typeIcons[at.value] ?? Newspaper;
                                        const selected =
                                            form.data.type === at.value;

                                        return (
                                            <button
                                                key={at.value}
                                                type="button"
                                                onClick={() =>
                                                    form.setData(
                                                        'type',
                                                        at.value,
                                                    )
                                                }
                                                className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                                                    selected
                                                        ? 'border-[#0F2744] bg-[#0F2744] text-slate-100 shadow-xs'
                                                        : 'border-slate-300 bg-[#DFE6EF] text-[#0F2744] hover:bg-slate-300/70'
                                                }`}
                                            >
                                                <Icon className="size-4 shrink-0" />
                                                <span>{at.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                                <InputError message={form.errors.type} />
                            </div>

                            <div className="grid min-w-0 gap-1.5">
                                <Label
                                    htmlFor="category_id"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Bidang Terkait
                                </Label>
                                <K3Select
                                    id="category_id"
                                    value={form.data.category_id}
                                    onValueChange={(val) =>
                                        form.setData('category_id', val)
                                    }
                                    emptyOptionLabel="Umum / Lintas Bidang"
                                    options={categories.map((cat) => ({
                                        value: String(cat.id),
                                        label: cat.name,
                                    }))}
                                />
                                <InputError message={form.errors.category_id} />
                            </div>

                            {isAdmin ? (
                                <div className="grid min-w-0 gap-1.5">
                                    <Label
                                        htmlFor="status"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Status Tayang *
                                    </Label>
                                    <K3Select
                                        id="status"
                                        value={form.data.status}
                                        onValueChange={(val) =>
                                            form.setData('status', val)
                                        }
                                        options={contentStatuses.map((cs) => ({
                                            value: cs.value,
                                            label: cs.label,
                                        }))}
                                    />
                                    <InputError message={form.errors.status} />
                                </div>
                            ) : (
                                <div className="rounded-xl border border-slate-300 bg-[#FAFBFD] p-3 text-xs text-slate-600">
                                    <p className="font-bold text-[#0F2744]">
                                        Alur Penerbitan Writer
                                    </p>
                                    <p className="mt-1 leading-relaxed">
                                        Naskah yang Anda simpan akan berstatus{' '}
                                        <strong>Draf</strong> atau{' '}
                                        <strong>Menunggu Review</strong>.
                                        Penerbitan ke publik dilakukan oleh{' '}
                                        <strong>Reviewer</strong>.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Conditional Agenda Schedule Card */}
                        {form.data.type === 'agenda' && (
                            <div className="space-y-4 rounded-2xl border border-amber-300/90 bg-amber-50/80 p-5">
                                <div className="flex items-center gap-2 border-b border-amber-200 pb-2.5 text-amber-950">
                                    <Calendar className="size-4 text-amber-700" />
                                    <h2 className="font-heading text-sm font-bold tracking-wider uppercase">
                                        Jadwal &amp; Lokasi Agenda
                                    </h2>
                                </div>

                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="event_date"
                                        className="text-xs font-semibold text-amber-950"
                                    >
                                        Tanggal Pelaksanaan
                                    </Label>
                                    <Input
                                        id="event_date"
                                        type="date"
                                        value={form.data.event_date}
                                        onChange={(e) =>
                                            form.setData(
                                                'event_date',
                                                e.target.value,
                                            )
                                        }
                                        className="border-amber-300 bg-[#F3F5F8]"
                                    />
                                    <InputError
                                        message={form.errors.event_date}
                                    />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="location"
                                        className="flex items-center gap-1 text-xs font-semibold text-amber-950"
                                    >
                                        <MapPin className="size-3.5 text-amber-700" />{' '}
                                        Lokasi Kegiatan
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
                                        placeholder="Contoh: Ruang Rapat Kemnaker Lt. 6 / Hybrid"
                                        className="border-amber-300 bg-[#F3F5F8]"
                                    />
                                    <InputError
                                        message={form.errors.location}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Cover Image Card */}
                        <div className="space-y-3.5 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                            <div className="flex items-center justify-between border-b border-slate-300/80 pb-2.5">
                                <div className="flex items-center gap-2">
                                    <ImagePlus className="size-4 text-[#0C6C41]" />
                                    <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                        Gambar Sampul
                                    </h2>
                                </div>
                                <span className="rounded-full bg-[#DFE6EF] px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                                    Opsional
                                </span>
                            </div>

                            <input
                                ref={fileInputRef}
                                id="cover_image"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleFileInputChange}
                                className="sr-only"
                            />

                            {activeCoverPreview ? (
                                <div className="group relative overflow-hidden rounded-xl border border-slate-300/90 bg-[#0B1F3A] shadow-xs">
                                    <div className="aspect-[16/10] w-full overflow-hidden">
                                        <img
                                            src={activeCoverPreview}
                                            alt="Pratinjau sampul"
                                            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                                        />
                                    </div>

                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent"
                                    />

                                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
                                        <div className="min-w-0 text-slate-100">
                                            {form.data.cover_image ? (
                                                <>
                                                    <p className="truncate text-xs font-semibold">
                                                        {
                                                            form.data
                                                                .cover_image
                                                                .name
                                                        }
                                                    </p>
                                                    <p className="text-[11px] text-emerald-300">
                                                        Siap diunggah &bull;{' '}
                                                        {formatFileSize(
                                                            form.data
                                                                .cover_image
                                                                .size,
                                                        )}
                                                    </p>
                                                </>
                                            ) : (
                                                <p className="text-xs font-medium text-slate-200">
                                                    Gambar sampul tersimpan
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex shrink-0 items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    fileInputRef.current?.click()
                                                }
                                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/25 bg-white/15 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-white/25"
                                            >
                                                <RefreshCw className="size-3" />
                                                Ganti
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleClearCover}
                                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-red-600/90 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-xs transition hover:bg-red-700"
                                            >
                                                <Trash2 className="size-3" />
                                                {form.data.cover_image
                                                    ? 'Batal'
                                                    : 'Hapus'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div
                                    role="button"
                                    tabIndex={0}
                                    onClick={() =>
                                        fileInputRef.current?.click()
                                    }
                                    onKeyDown={(e) => {
                                        if (
                                            e.key === 'Enter' ||
                                            e.key === ' '
                                        ) {
                                            e.preventDefault();
                                            fileInputRef.current?.click();
                                        }
                                    }}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    className={`group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-7 text-center transition focus:ring-2 focus:ring-[#0C6C41]/40 focus:outline-none ${
                                        isDragging
                                            ? 'border-[#0C6C41] bg-[#0C6C41]/10'
                                            : 'border-slate-300 bg-[#F3F5F8] hover:border-[#0C6C41]/60 hover:bg-[#FAFBFD]'
                                    }`}
                                >
                                    <div
                                        className={`flex size-11 items-center justify-center rounded-xl transition ${
                                            isDragging
                                                ? 'bg-[#0C6C41] text-white'
                                                : 'bg-[#0F2744]/10 text-[#0F2744] group-hover:bg-[#0C6C41]/15 group-hover:text-[#0C6C41]'
                                        }`}
                                    >
                                        <UploadCloud className="size-5" />
                                    </div>

                                    <p className="mt-3 text-xs font-bold text-[#0F2744]">
                                        {isDragging
                                            ? 'Lepaskan gambar di sini'
                                            : 'Klik untuk unggah atau seret gambar'}
                                    </p>
                                    <p className="mt-1 text-[11px] text-slate-500">
                                        JPG, PNG, atau WebP &bull; Maks.{' '}
                                        {maxImageMb} MB
                                    </p>
                                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-300/90 bg-white px-3 py-1 text-[11px] font-semibold text-[#0F2744] shadow-2xs transition group-hover:border-[#0C6C41]/40 group-hover:text-[#0C6C41]">
                                        <ImagePlus className="size-3.5" />
                                        Pilih File Gambar
                                    </span>
                                </div>
                            )}

                            {isEdit &&
                                article?.cover_image_url &&
                                form.data.remove_cover &&
                                !previewUrl && (
                                    <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-300/90 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
                                        <span>
                                            Gambar sampul akan dihapus saat
                                            disimpan.
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                form.setData(
                                                    'remove_cover',
                                                    false,
                                                )
                                            }
                                            className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-bold text-[#0F2744] hover:underline"
                                        >
                                            <Undo2 className="size-3" />
                                            Urungkan
                                        </button>
                                    </div>
                                )}

                            <InputError
                                message={
                                    localImageError ?? form.errors.cover_image
                                }
                            />
                        </div>

                        {/* Tags Card */}
                        <div className="space-y-3 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                            <div className="flex items-center gap-2 border-b border-slate-300/80 pb-2.5">
                                <TagIcon className="size-4 text-[#0F2744]" />
                                <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                    Topik / Tag Terkait
                                </h2>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                                {tags.map((tag) => {
                                    const active = form.data.tags.includes(
                                        tag.id,
                                    );

                                    return (
                                        <button
                                            key={tag.id}
                                            type="button"
                                            onClick={() => toggleTag(tag.id)}
                                            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                                                active
                                                    ? 'bg-[#0F2744] text-slate-100 shadow-xs'
                                                    : 'border border-slate-300 bg-[#DFE6EF] text-slate-700 hover:bg-slate-300/70'
                                            }`}
                                        >
                                            #{tag.name}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
}

AdminArticleForm.layout = {
    breadcrumbs: [
        {
            title: 'Kelola Artikel & Agenda',
            href: adminArticlesIndex(),
        },
        {
            title: 'Formulir Publikasi',
            href: adminArticlesIndex(),
        },
    ],
};
