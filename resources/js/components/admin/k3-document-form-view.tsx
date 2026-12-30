import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    ExternalLink,
    FileCheck2,
    FileText,
    FileUp,
    Globe,
    Lock,
    RefreshCw,
    Save,
    Scale,
    Tag as TagIcon,
    Trash2,
    Undo2,
    UploadCloud,
} from 'lucide-react';
import {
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
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import type { OptionItem } from '@/types';

export type AdminDocFormModel = {
    id: number;
    title: string;
    document_number: string;
    category_id: number;
    year: number | string;
    legal_status: string;
    legal_note: string;
    replaced_by_id: number | string;
    abstract: string;
    external_url: string;
    is_internal_only: boolean;
    status: string;
    meta_title: string;
    meta_description: string;
    has_file: boolean;
    file_size_label: string | null;
    slug: string;
    public_url: string;
    tags: number[];
};

export type AdminCatalogFormProps = {
    catalog: {
        key: string;
        title: string;
        short_label: string;
        number_label: string;
        number_placeholder: string;
    };
    document: AdminDocFormModel | null;
    categories: { id: number; name: string }[];
    tags: { id: number; name: string }[];
    replacementCandidates: { id: number; label: string }[];
    legalStatuses: OptionItem[];
    contentStatuses: OptionItem[];
    maxPdfMb: number;
};

type ViewProps = AdminCatalogFormProps & {
    indexUrl: string;
    submitUrl: string;
};

function formatFileSize(bytes: number): string {
    if (bytes < 1024) {
        return `${bytes} B`;
    }
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function K3DocumentFormView({
    catalog,
    document: doc,
    categories,
    tags,
    replacementCandidates,
    legalStatuses,
    contentStatuses,
    maxPdfMb,
    indexUrl,
    submitUrl,
}: ViewProps) {
    const isEdit = doc !== null;
    const isSni = catalog.key === 'sni';
    const [isDragging, setIsDragging] = useState(false);
    const [localFileError, setLocalFileError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const form = useForm({
        _method: isEdit ? 'put' : 'post',
        title: doc?.title ?? '',
        document_number: doc?.document_number ?? '',
        category_id: doc?.category_id
            ? String(doc.category_id)
            : String(categories[0]?.id ?? ''),
        year: doc?.year ? String(doc.year) : String(new Date().getFullYear()),
        legal_status: doc?.legal_status ?? 'berlaku',
        legal_note: doc?.legal_note ?? '',
        replaced_by_id: doc?.replaced_by_id ? String(doc.replaced_by_id) : '',
        abstract: doc?.abstract ?? '',
        external_url: doc?.external_url ?? '',
        is_internal_only: doc?.is_internal_only ?? false,
        status: doc?.status ?? 'published',
        meta_title: doc?.meta_title ?? '',
        meta_description: doc?.meta_description ?? '',
        file: null as File | null,
        remove_file: false,
        tags: doc?.tags ?? ([] as number[]),
    });

    const toggleTag = (tagId: number) => {
        const exists = form.data.tags.includes(tagId);
        form.setData(
            'tags',
            exists
                ? form.data.tags.filter((id) => id !== tagId)
                : [...form.data.tags, tagId],
        );
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(submitUrl, {
            forceFormData: true,
        });
    };

    const handleSelectPdf = (file: File | null) => {
        if (!file) {
            return;
        }

        const isPdf =
            file.type === 'application/pdf' ||
            file.name.toLowerCase().endsWith('.pdf');

        if (!isPdf) {
            setLocalFileError('Format berkas harus berupa PDF (.pdf).');
            return;
        }

        if (file.size > maxPdfMb * 1024 * 1024) {
            setLocalFileError(
                `Ukuran berkas melebihi batas maksimal ${maxPdfMb} MB.`,
            );
            return;
        }

        setLocalFileError(null);
        form.setData((prev) => ({
            ...prev,
            file,
            remove_file: false,
        }));
    };

    const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        handleSelectPdf(e.target.files?.[0] ?? null);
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
        handleSelectPdf(e.dataTransfer.files?.[0] ?? null);
    };

    const handleClearFile = () => {
        setLocalFileError(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }

        if (form.data.file) {
            form.setData('file', null);
            return;
        }

        if (isEdit && doc?.has_file) {
            form.setData('remove_file', true);
        }
    };

    const pageHeading = isEdit
        ? `Sunting ${catalog.short_label}`
        : `Tambah ${catalog.short_label} Baru`;

    return (
        <>
            <Head title={`${pageHeading} - ${catalog.title}`} />

            <form
                onSubmit={submit}
                className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6"
            >
                {/* Header Bar */}
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:flex-row sm:items-center">
                    <div>
                        <Link
                            href={indexUrl}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2744] hover:text-[#0C6C41]"
                        >
                            <ArrowLeft
                                className="size-3.5"
                                aria-hidden="true"
                            />{' '}
                            Kembali ke Daftar {catalog.title}
                        </Link>
                        <h1 className="mt-1.5 font-heading text-2xl font-bold text-[#0F2744]">
                            {pageHeading}
                        </h1>
                        <p className="mt-0.5 text-xs text-slate-600">
                            Kelola metadata {catalog.title}, status keberlakuan,
                            serta lampiran PDF atau tautan resmi.
                        </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                        <Button
                            asChild
                            type="button"
                            variant="outline"
                            className="border-slate-300 bg-[#DFE6EF] text-[#0F2744] hover:bg-slate-300/70"
                        >
                            <Link href={indexUrl}>Batal</Link>
                        </Button>
                        <Button
                            type="submit"
                            disabled={form.processing}
                            className="cursor-pointer bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                        >
                            {form.processing ? (
                                <Spinner />
                            ) : (
                                <Save
                                    className="mr-1.5 size-4"
                                    aria-hidden="true"
                                />
                            )}
                            {isEdit ? 'Simpan Perubahan' : 'Simpan Data'}
                        </Button>
                    </div>
                </div>

                {/* 2-Column Layout */}
                <div className="grid gap-6 lg:grid-cols-12">
                    <div className="min-w-0 space-y-6 lg:col-span-8">
                        {/* Identitas & Ringkasan */}
                        <div className="space-y-5 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:p-6">
                            <div className="flex items-center gap-2 border-b border-slate-300/80 pb-3">
                                <FileText
                                    className="size-4 text-[#0C6C41]"
                                    aria-hidden="true"
                                />
                                <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                    Identitas &amp; Ringkasan{' '}
                                    {catalog.short_label}
                                </h2>
                            </div>

                            <div className="grid gap-1.5">
                                <Label
                                    htmlFor="title"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Judul Lengkap *
                                </Label>
                                <Input
                                    id="title"
                                    required
                                    value={form.data.title}
                                    onChange={(e) =>
                                        form.setData('title', e.target.value)
                                    }
                                    placeholder={`Masukkan judul lengkap ${catalog.short_label.toLowerCase()}...`}
                                    className="h-11 border-slate-300 bg-[#F3F5F8] text-base font-semibold text-[#0F2744] placeholder:font-normal placeholder:text-slate-400"
                                />
                                <InputError message={form.errors.title} />
                            </div>

                            <div className="grid items-start gap-4 sm:grid-cols-2">
                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="document_number"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        {catalog.number_label}
                                    </Label>
                                    <Input
                                        id="document_number"
                                        value={form.data.document_number}
                                        onChange={(e) =>
                                            form.setData(
                                                'document_number',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={catalog.number_placeholder}
                                        className="border-slate-300 bg-[#F3F5F8] text-[#0F172A] placeholder:text-slate-400"
                                    />
                                    <InputError
                                        message={form.errors.document_number}
                                    />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label
                                        htmlFor="year"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Tahun Terbit
                                    </Label>
                                    <Input
                                        id="year"
                                        type="number"
                                        min={1950}
                                        max={2100}
                                        value={form.data.year}
                                        onChange={(e) =>
                                            form.setData('year', e.target.value)
                                        }
                                        className="border-slate-300 bg-[#F3F5F8] text-[#0F172A]"
                                    />
                                    <InputError message={form.errors.year} />
                                </div>
                            </div>

                            <div className="grid gap-1.5">
                                <div className="flex items-center justify-between">
                                    <Label
                                        htmlFor="abstract"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Abstrak / Ringkasan Pokok Materi
                                    </Label>
                                    <span className="text-[11px] text-slate-500">
                                        {
                                            stripHtmlToPlainText(
                                                form.data.abstract,
                                            ).length
                                        }{' '}
                                        karakter
                                    </span>
                                </div>
                                <K3RichTextEditor
                                    id="abstract"
                                    value={form.data.abstract}
                                    onChange={(val) =>
                                        form.setData('abstract', val)
                                    }
                                    minHeightClass="min-h-[180px]"
                                    placeholder="Ringkasan pokok pengaturan, ruang lingkup, atau tujuan dokumen..."
                                />
                                <InputError message={form.errors.abstract} />
                            </div>
                        </div>

                        {/* Status Keberlakuan & Pengganti */}
                        <div className="space-y-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:p-6">
                            <div className="flex items-center gap-2 border-b border-slate-300/80 pb-3">
                                <Scale
                                    className="size-4 text-[#0F2744]"
                                    aria-hidden="true"
                                />
                                <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                    Status Keberlakuan &amp; Riwayat Penggantian
                                </h2>
                            </div>

                            <div className="grid items-start gap-4 sm:grid-cols-2">
                                <div className="grid min-w-0 gap-1.5">
                                    <Label
                                        htmlFor="legal_status"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Status Keberlakuan *
                                    </Label>
                                    <K3Select
                                        id="legal_status"
                                        value={form.data.legal_status}
                                        onValueChange={(val) =>
                                            form.setData('legal_status', val)
                                        }
                                        options={legalStatuses.map((ls) => ({
                                            value: ls.value,
                                            label: ls.label,
                                        }))}
                                    />
                                    <InputError
                                        message={form.errors.legal_status}
                                    />
                                </div>

                                <div className="grid min-w-0 gap-1.5">
                                    <Label
                                        htmlFor="replaced_by_id"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Digantikan Oleh (Opsional)
                                    </Label>
                                    <K3Select
                                        id="replaced_by_id"
                                        value={form.data.replaced_by_id}
                                        onValueChange={(val) =>
                                            form.setData('replaced_by_id', val)
                                        }
                                        emptyOptionLabel="-- Tidak ada pengganti --"
                                        options={replacementCandidates.map(
                                            (cand) => ({
                                                value: String(cand.id),
                                                label: cand.label,
                                            }),
                                        )}
                                    />
                                    <InputError
                                        message={form.errors.replaced_by_id}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-1.5">
                                <Label
                                    htmlFor="legal_note"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Catatan Keberlakuan (Opsional)
                                </Label>
                                <Input
                                    id="legal_note"
                                    value={form.data.legal_note}
                                    onChange={(e) =>
                                        form.setData(
                                            'legal_note',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Catatan pencabutan atau pembaruan..."
                                    className="border-slate-300 bg-[#F3F5F8] text-[#0F172A] placeholder:text-slate-400"
                                />
                                <InputError message={form.errors.legal_note} />
                            </div>
                        </div>

                        {/* SEO Card */}
                        <div className="space-y-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:p-6">
                            <div className="flex items-center gap-2 border-b border-slate-300/80 pb-3">
                                <Globe
                                    className="size-4 text-[#0F2744]"
                                    aria-hidden="true"
                                />
                                <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                    Optimasi Pencarian (SEO - Opsional)
                                </h2>
                            </div>

                            <div className="grid gap-4">
                                <div className="grid gap-1.5">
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
                                        placeholder="Kosongkan untuk otomatis mengikuti judul"
                                        className="border-slate-300 bg-[#F3F5F8] text-[#0F172A] placeholder:text-slate-400"
                                    />
                                    <InputError
                                        message={form.errors.meta_title}
                                    />
                                </div>

                                <div className="grid gap-1.5">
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

                    {/* Right 4 Columns */}
                    <div className="min-w-0 space-y-6 lg:col-span-4">
                        <div className="space-y-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                            <h2 className="border-b border-slate-300/80 pb-3 font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                Klasifikasi &amp; Publikasi
                            </h2>

                            <div className="grid min-w-0 gap-1.5">
                                <Label
                                    htmlFor="category_id"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Bidang / Kategori Teknis *
                                </Label>
                                <K3Select
                                    id="category_id"
                                    value={form.data.category_id}
                                    onValueChange={(val) =>
                                        form.setData('category_id', val)
                                    }
                                    options={categories.map((cat) => ({
                                        value: String(cat.id),
                                        label: cat.name,
                                    }))}
                                />
                                <InputError message={form.errors.category_id} />
                            </div>

                            <div className="grid min-w-0 gap-1.5">
                                <Label
                                    htmlFor="status"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Status Publikasi *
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

                            <label
                                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                                    form.data.is_internal_only
                                        ? 'border-amber-400 bg-amber-50'
                                        : 'border-slate-300 bg-[#F3F5F8]'
                                }`}
                            >
                                <Checkbox
                                    checked={form.data.is_internal_only}
                                    onCheckedChange={(checked) =>
                                        form.setData(
                                            'is_internal_only',
                                            checked === true,
                                        )
                                    }
                                    className="mt-0.5"
                                />
                                <span className="text-xs leading-relaxed text-slate-600">
                                    <span className="flex items-center gap-1.5 font-bold text-[#0F2744]">
                                        <Lock
                                            className="size-3.5 text-amber-700"
                                            aria-hidden="true"
                                        />
                                        Dokumen Internal Terbatas
                                    </span>
                                    <span className="mt-0.5 block text-[11px]">
                                        Wajib login pegawai/penguji K3 aktif
                                        untuk membuka berkas PDF.
                                    </span>
                                </span>
                            </label>
                        </div>

                        {/* Berkas PDF atau Tautan Eksternal */}
                        <div className="space-y-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                            <div className="flex items-center justify-between border-b border-slate-300/80 pb-2.5">
                                <div className="flex items-center gap-2">
                                    <FileUp
                                        className="size-4 text-[#0C6C41]"
                                        aria-hidden="true"
                                    />
                                    <h2 className="font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                                        {isSni
                                            ? 'Tautan BSN & Berkas'
                                            : 'Berkas PDF'}
                                    </h2>
                                </div>
                                <span className="rounded-full bg-[#DFE6EF] px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                                    Maks. {maxPdfMb} MB
                                </span>
                            </div>

                            <input
                                ref={fileInputRef}
                                id="file"
                                type="file"
                                accept="application/pdf"
                                onChange={handleFileInputChange}
                                className="sr-only"
                            />

                            {form.data.file ? (
                                <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs">
                                    <div className="flex items-start gap-3">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#0C6C41]">
                                            <FileCheck2
                                                className="size-5"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate font-bold text-[#0F2744]">
                                                {form.data.file.name}
                                            </p>
                                            <p className="mt-0.5 text-[11px] font-medium text-emerald-800">
                                                {formatFileSize(
                                                    form.data.file.size,
                                                )}{' '}
                                                &bull; Siap diunggah
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-3 flex items-center justify-end gap-2 border-t border-emerald-200 pt-2.5">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-[#FAFBFD] px-2.5 py-1 text-[11px] font-semibold text-[#0F2744] transition hover:bg-slate-200/70"
                                        >
                                            <RefreshCw
                                                className="size-3"
                                                aria-hidden="true"
                                            />
                                            Ganti
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleClearFile}
                                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-red-700"
                                        >
                                            <Trash2
                                                className="size-3"
                                                aria-hidden="true"
                                            />
                                            Batal
                                        </button>
                                    </div>
                                </div>
                            ) : isEdit &&
                              doc.has_file &&
                              !form.data.remove_file ? (
                                <div className="rounded-xl border border-slate-300 bg-[#F3F5F8] p-3.5 text-xs">
                                    <div className="flex items-start gap-3">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#0C6C41]">
                                            <FileCheck2
                                                className="size-5"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="font-bold text-[#0F2744]">
                                                Berkas PDF Tersimpan
                                            </p>
                                            <p className="mt-0.5 text-[11px] text-slate-600">
                                                Ukuran:{' '}
                                                {doc.file_size_label ?? '-'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-3 flex items-center justify-end gap-2 border-t border-slate-200 pt-2.5">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                fileInputRef.current?.click()
                                            }
                                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-[#FAFBFD] px-2.5 py-1 text-[11px] font-semibold text-[#0F2744] transition hover:bg-slate-200/70"
                                        >
                                            <RefreshCw
                                                className="size-3"
                                                aria-hidden="true"
                                            />
                                            Ganti
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleClearFile}
                                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-red-700"
                                        >
                                            <Trash2
                                                className="size-3"
                                                aria-hidden="true"
                                            />
                                            Hapus
                                        </button>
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
                                    className={`group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition focus:ring-2 focus:ring-[#0C6C41]/40 focus:outline-none ${
                                        isDragging
                                            ? 'border-[#0C6C41] bg-emerald-50'
                                            : 'border-slate-300 bg-[#F3F5F8] hover:border-[#0C6C41]/60 hover:bg-[#FAFBFD]'
                                    }`}
                                >
                                    <div
                                        className={`flex size-11 items-center justify-center rounded-xl transition ${
                                            isDragging
                                                ? 'bg-[#0C6C41] text-white'
                                                : 'bg-[#0F2744]/10 text-[#0F2744]'
                                        }`}
                                    >
                                        <UploadCloud
                                            className="size-5"
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <p className="mt-3 text-xs font-bold text-[#0F2744]">
                                        {isDragging
                                            ? 'Lepaskan berkas PDF di sini'
                                            : 'Klik untuk unggah atau seret berkas PDF'}
                                    </p>
                                    <p className="mt-1 text-[11px] text-slate-600">
                                        {isSni
                                            ? 'SNI umumnya memakai tautan portal BSN'
                                            : `Format PDF • Maks. ${maxPdfMb} MB`}
                                    </p>
                                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-[#FAFBFD] px-3 py-1 text-[11px] font-semibold text-[#0F2744] shadow-2xs">
                                        <FileUp
                                            className="size-3.5"
                                            aria-hidden="true"
                                        />
                                        Pilih Berkas PDF
                                    </span>
                                </div>
                            )}

                            {isEdit &&
                                doc?.has_file &&
                                form.data.remove_file &&
                                !form.data.file && (
                                    <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
                                        <span>
                                            Berkas PDF lama akan dihapus saat
                                            disimpan.
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                form.setData(
                                                    'remove_file',
                                                    false,
                                                )
                                            }
                                            className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-bold underline"
                                        >
                                            <Undo2
                                                className="size-3"
                                                aria-hidden="true"
                                            />
                                            Urungkan
                                        </button>
                                    </div>
                                )}

                            <InputError
                                message={localFileError ?? form.errors.file}
                            />

                            <div
                                className={`grid gap-1.5 rounded-xl border p-3 ${
                                    isSni
                                        ? 'border-sky-300 bg-sky-50'
                                        : 'border-slate-300 bg-[#F3F5F8]'
                                }`}
                            >
                                <Label
                                    htmlFor="external_url"
                                    className="flex items-center gap-1.5 text-xs font-semibold text-[#0F2744]"
                                >
                                    <ExternalLink
                                        className="size-3.5 text-sky-700"
                                        aria-hidden="true"
                                    />
                                    {isSni
                                        ? 'Tautan Eksternal Portal BSN'
                                        : 'Tautan Eksternal (Opsional)'}
                                </Label>
                                <Input
                                    id="external_url"
                                    type="url"
                                    value={form.data.external_url}
                                    onChange={(e) =>
                                        form.setData(
                                            'external_url',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="https://akses-sni.bsn.go.id/..."
                                    className="border-slate-300 bg-[#FAFBFD] text-xs text-[#0F172A] placeholder:text-slate-400"
                                />
                                <InputError
                                    message={form.errors.external_url}
                                />
                            </div>
                        </div>

                        {/* Topik / Tag Card */}
                        <div className="space-y-3 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                            <div className="flex items-center gap-2 border-b border-slate-300/80 pb-2.5">
                                <TagIcon
                                    className="size-4 text-[#0F2744]"
                                    aria-hidden="true"
                                />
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
                                            className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                                                active
                                                    ? 'bg-[#0F2744] text-slate-100 shadow-xs'
                                                    : 'border border-slate-300 bg-[#F3F5F8] text-slate-700 hover:bg-slate-200/70'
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
