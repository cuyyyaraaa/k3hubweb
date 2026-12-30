import { Head, router, useForm } from '@inertiajs/react';
import {
    ArrowDown,
    ArrowUp,
    LifeBuoy,
    Pencil,
    Plus,
    ThumbsDown,
    ThumbsUp,
    Trash2,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import InputError from '@/components/input-error';
import { K3RichTextEditor } from '@/components/k3-rich-text-editor';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    destroy,
    index as adminHelpGuidesIndex,
    store,
    update,
} from '@/routes/admin/help-guides';

type StepItem = {
    title: string;
    description: string;
};

type GuideRow = {
    id: number;
    category: string;
    title: string;
    slug: string;
    summary: string | null;
    content: string;
    steps: StepItem[];
    estimated_minutes: number;
    sort_order: number;
    is_published: boolean;
    helpful_yes: number;
    helpful_no: number;
    updated_at: string | null;
};

type Props = {
    guides: GuideRow[];
    categoryOptions: string[];
    filters: {
        q: string;
        category: string;
        status: string;
    };
};

export default function AdminHelpGuidesIndex({
    guides,
    categoryOptions,
    filters,
}: Props) {
    const [q, setQ] = useState(filters.q);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editing, setEditing] = useState<GuideRow | null>(null);

    const form = useForm({
        category: categoryOptions[0] ?? 'Memulai K3 Hub',
        title: '',
        summary: '',
        content: '',
        steps: [] as StepItem[],
        estimated_minutes: 3,
        sort_order: 0,
        is_published: true as boolean,
    });

    const applyFilter = (patch: Partial<Props['filters']>) => {
        const next = { ...filters, ...patch };
        const clean: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v) {
                clean[k] = v;
            }
        });
        router.get(adminHelpGuidesIndex().url, clean, { preserveState: true });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    const openCreate = () => {
        setEditing(null);
        form.setData({
            category: categoryOptions[0] ?? 'Memulai K3 Hub',
            title: '',
            summary: '',
            content: '',
            steps: [{ title: '', description: '' }],
            estimated_minutes: 3,
            sort_order: guides.length + 1,
            is_published: true,
        });
        form.clearErrors();
        setDialogOpen(true);
    };

    const openEdit = (item: GuideRow) => {
        setEditing(item);
        form.setData({
            category: item.category,
            title: item.title,
            summary: item.summary ?? '',
            content: item.content,
            steps: item.steps.length > 0 ? item.steps : [],
            estimated_minutes: item.estimated_minutes,
            sort_order: item.sort_order,
            is_published: item.is_published,
        });
        form.clearErrors();
        setDialogOpen(true);
    };

    const addStep = () => {
        form.setData('steps', [
            ...form.data.steps,
            { title: '', description: '' },
        ]);
    };

    const updateStep = (
        index: number,
        field: keyof StepItem,
        value: string,
    ) => {
        const next = form.data.steps.map((s, idx) =>
            idx === index ? { ...s, [field]: value } : s,
        );
        form.setData('steps', next);
    };

    const removeStep = (index: number) => {
        form.setData(
            'steps',
            form.data.steps.filter((_, idx) => idx !== index),
        );
    };

    const moveStep = (index: number, direction: -1 | 1) => {
        const target = index + direction;
        if (target < 0 || target >= form.data.steps.length) {
            return;
        }
        const next = [...form.data.steps];
        const [moved] = next.splice(index, 1);
        next.splice(target, 0, moved);
        form.setData('steps', next);
    };

    const submitForm = (e: FormEvent) => {
        e.preventDefault();
        if (editing) {
            form.put(update(editing.id).url, {
                preserveScroll: true,
                onSuccess: () => {
                    setDialogOpen(false);
                    setEditing(null);
                },
            });
            return;
        }

        form.post(store().url, {
            preserveScroll: true,
            onSuccess: () => {
                setDialogOpen(false);
                form.reset();
            },
        });
    };

    const handleDelete = (item: GuideRow) => {
        if (!window.confirm(`Hapus panduan "${item.title}"?`)) {
            return;
        }
        router.delete(destroy(item.id).url, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Kelola Bantuan Penggunaan Sistem" />

            <div className="space-y-6 p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="flex items-center gap-2 font-heading text-2xl font-bold text-[#0F2744]">
                            <LifeBuoy className="size-6 text-[#0C6C41]" />{' '}
                            Kelola Bantuan Penggunaan Sistem
                        </h1>
                        <p className="mt-1 text-sm text-slate-600">
                            Susun panduan langkah demi langkah dan dokumentasi
                            penggunaan portal K3 Hub Kemnaker.
                        </p>
                    </div>
                    <Button
                        type="button"
                        onClick={openCreate}
                        className="cursor-pointer bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                    >
                        <Plus className="mr-2 size-4" /> Tambah Panduan
                    </Button>
                </div>

                {/* Filters */}
                <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4 lg:flex-row lg:items-center">
                    <K3SearchBar
                        value={q}
                        onChange={setQ}
                        onSubmit={handleSearch}
                        onClear={() => {
                            setQ('');
                            applyFilter({ q: '' });
                        }}
                        placeholder="Cari judul atau ringkasan panduan..."
                        className="flex-1"
                    />

                    <div className="w-full lg:w-60">
                        <K3Select
                            value={filters.category}
                            onValueChange={(val) =>
                                applyFilter({ category: val })
                            }
                            emptyOptionLabel="Semua Kategori"
                            options={categoryOptions.map((c) => ({
                                value: c,
                                label: c,
                            }))}
                        />
                    </div>

                    <div className="w-full lg:w-44">
                        <K3Select
                            value={filters.status}
                            onValueChange={(val) =>
                                applyFilter({ status: val })
                            }
                            emptyOptionLabel="Semua Status"
                            options={[
                                { value: 'published', label: 'Tayang' },
                                { value: 'draft', label: 'Draf' },
                            ]}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-[#FAFBFD]">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-slate-200 bg-[#EDF1F7] text-xs font-bold text-slate-600 uppercase">
                            <tr>
                                <th className="px-4 py-3">Urutan</th>
                                <th className="px-4 py-3">Judul Panduan</th>
                                <th className="px-4 py-3">
                                    Langkah &amp; Durasi
                                </th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Umpan Balik</th>
                                <th className="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-xs">
                            {guides.map((item) => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-[#F3F5F8]/70"
                                >
                                    <td className="px-4 py-3 font-mono font-bold text-slate-600">
                                        #{item.sort_order}
                                    </td>
                                    <td className="max-w-md px-4 py-3">
                                        <span className="inline-block rounded-full bg-[#E9EEF5] px-2.5 py-0.5 text-[10px] font-bold text-[#0C6C41]">
                                            {item.category}
                                        </span>
                                        <div className="mt-1 font-heading text-sm font-bold text-[#0F2744]">
                                            {item.title}
                                        </div>
                                        {item.summary && (
                                            <p className="mt-0.5 line-clamp-2 text-slate-500">
                                                {item.summary}
                                            </p>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                                        <div>{item.steps.length} langkah</div>
                                        <div className="text-[11px] text-slate-400">
                                            ~{item.estimated_minutes} menit baca
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                                item.is_published
                                                    ? 'bg-emerald-100 text-[#0C6C41]'
                                                    : 'bg-slate-200 text-slate-700'
                                            }`}
                                        >
                                            {item.is_published
                                                ? 'Tayang'
                                                : 'Draf'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <div className="flex items-center gap-3 text-slate-600 tabular-nums">
                                            <span className="inline-flex items-center gap-1 text-[#0C6C41]">
                                                <ThumbsUp className="size-3.5" />
                                                {item.helpful_yes}
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-amber-700">
                                                <ThumbsDown className="size-3.5" />
                                                {item.helpful_no}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-right whitespace-nowrap">
                                        <div className="inline-flex items-center gap-1.5">
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() => openEdit(item)}
                                                className="cursor-pointer border-slate-300"
                                            >
                                                <Pencil className="mr-1 size-3.5" />{' '}
                                                Ubah
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() =>
                                                    handleDelete(item)
                                                }
                                                className="cursor-pointer border-red-200 text-red-700 hover:bg-red-50"
                                            >
                                                <Trash2 className="size-3.5" />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {guides.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-4 py-10 text-center text-sm text-slate-500"
                                    >
                                        Belum ada panduan bantuan yang sesuai
                                        filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
                    <DialogHeader>
                        <DialogTitle>
                            {editing
                                ? 'Ubah Panduan Bantuan'
                                : 'Tambah Panduan Bantuan Baru'}
                        </DialogTitle>
                    </DialogHeader>

                    <form onSubmit={submitForm} className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="grid gap-1.5 sm:col-span-1">
                                <Label htmlFor="guide-category">
                                    Kategori *
                                </Label>
                                <K3Select
                                    id="guide-category"
                                    value={form.data.category}
                                    onValueChange={(val) =>
                                        form.setData('category', val)
                                    }
                                    options={categoryOptions.map((c) => ({
                                        value: c,
                                        label: c,
                                    }))}
                                />
                                <InputError message={form.errors.category} />
                            </div>

                            <div className="grid gap-1.5">
                                <Label htmlFor="guide-minutes">
                                    Estimasi (Menit)
                                </Label>
                                <Input
                                    id="guide-minutes"
                                    type="number"
                                    min={1}
                                    max={120}
                                    value={form.data.estimated_minutes}
                                    onChange={(e) =>
                                        form.setData(
                                            'estimated_minutes',
                                            Number(e.target.value) || 3,
                                        )
                                    }
                                    className="bg-[#F3F5F8]"
                                />
                                <InputError
                                    message={form.errors.estimated_minutes}
                                />
                            </div>

                            <div className="grid gap-1.5">
                                <Label htmlFor="guide-order">
                                    Urutan Tampil
                                </Label>
                                <Input
                                    id="guide-order"
                                    type="number"
                                    min={0}
                                    value={form.data.sort_order}
                                    onChange={(e) =>
                                        form.setData(
                                            'sort_order',
                                            Number(e.target.value) || 0,
                                        )
                                    }
                                    className="bg-[#F3F5F8]"
                                />
                                <InputError message={form.errors.sort_order} />
                            </div>
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="guide-title">Judul Panduan *</Label>
                            <Input
                                id="guide-title"
                                required
                                value={form.data.title}
                                onChange={(e) =>
                                    form.setData('title', e.target.value)
                                }
                                placeholder="Contoh: Cara Menyaring Regulasi K3 Berlaku"
                                className="bg-[#F3F5F8]"
                            />
                            <InputError message={form.errors.title} />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="guide-summary">
                                Ringkasan Singkat
                            </Label>
                            <Input
                                id="guide-summary"
                                value={form.data.summary}
                                onChange={(e) =>
                                    form.setData('summary', e.target.value)
                                }
                                placeholder="Deskripsi singkat manfaat panduan ini..."
                                className="bg-[#F3F5F8]"
                            />
                            <InputError message={form.errors.summary} />
                        </div>

                        {/* Dynamic Step Builder */}
                        <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F3F5F8] p-4">
                            <div className="flex items-center justify-between gap-2">
                                <Label className="text-xs font-bold tracking-wider text-[#0F2744] uppercase">
                                    Langkah-Langkah Praktis (Checklist)
                                </Label>
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={addStep}
                                    className="cursor-pointer bg-white text-xs"
                                >
                                    <Plus className="mr-1 size-3.5" /> Tambah
                                    Langkah
                                </Button>
                            </div>

                            {form.data.steps.length === 0 && (
                                <p className="text-xs text-slate-500">
                                    Belum ada langkah checklist (opsional). Klik
                                    &ldquo;Tambah Langkah&rdquo; untuk
                                    menambahkan.
                                </p>
                            )}

                            <div className="space-y-2.5">
                                {form.data.steps.map((step, index) => (
                                    <div
                                        key={index}
                                        className="space-y-2 rounded-lg border border-slate-200 bg-white p-3"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-bold text-[#0C6C41]">
                                                Langkah {index + 1}
                                            </span>
                                            <div className="flex items-center gap-1">
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        moveStep(index, -1)
                                                    }
                                                    disabled={index === 0}
                                                    aria-label="Naikkan langkah"
                                                    className="size-7 p-0"
                                                >
                                                    <ArrowUp className="size-3.5" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        moveStep(index, 1)
                                                    }
                                                    disabled={
                                                        index ===
                                                        form.data.steps.length -
                                                            1
                                                    }
                                                    aria-label="Turunkan langkah"
                                                    className="size-7 p-0"
                                                >
                                                    <ArrowDown className="size-3.5" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        removeStep(index)
                                                    }
                                                    aria-label="Hapus langkah"
                                                    className="size-7 p-0 text-red-600 hover:bg-red-50"
                                                >
                                                    <Trash2 className="size-3.5" />
                                                </Button>
                                            </div>
                                        </div>

                                        <Input
                                            required
                                            value={step.title}
                                            onChange={(e) =>
                                                updateStep(
                                                    index,
                                                    'title',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Judul langkah..."
                                            className="bg-[#F3F5F8] text-xs"
                                        />
                                        <Input
                                            required
                                            value={step.description}
                                            onChange={(e) =>
                                                updateStep(
                                                    index,
                                                    'description',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Penjelasan singkat langkah ini..."
                                            className="bg-[#F3F5F8] text-xs"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="guide-content">
                                Penjelasan Lengkap *
                            </Label>
                            <K3RichTextEditor
                                id="guide-content"
                                value={form.data.content}
                                onChange={(html) =>
                                    form.setData('content', html)
                                }
                                minHeightClass="min-h-[160px]"
                                placeholder="Tuliskan penjelasan detail panduan..."
                            />
                            <InputError message={form.errors.content} />
                        </div>

                        <div className="flex items-center gap-2.5 pt-1">
                            <Checkbox
                                id="guide-published"
                                checked={form.data.is_published}
                                onCheckedChange={(checked) =>
                                    form.setData(
                                        'is_published',
                                        Boolean(checked),
                                    )
                                }
                            />
                            <Label
                                htmlFor="guide-published"
                                className="cursor-pointer text-sm font-medium"
                            >
                                Tayangkan pada halaman publik Bantuan Sistem
                            </Label>
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setDialogOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={form.processing}
                                className="cursor-pointer bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                            >
                                {editing
                                    ? 'Simpan Perubahan'
                                    : 'Simpan Panduan'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
