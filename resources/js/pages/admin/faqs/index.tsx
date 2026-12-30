import { Head, router, useForm } from '@inertiajs/react';
import {
    HelpCircle,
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
    index as adminFaqsIndex,
    store,
    update,
} from '@/routes/admin/faqs';

type FaqRow = {
    id: number;
    category: string;
    question: string;
    answer: string;
    answer_preview: string;
    sort_order: number;
    is_published: boolean;
    helpful_yes: number;
    helpful_no: number;
    updated_at: string | null;
};

type Props = {
    faqs: FaqRow[];
    categoryOptions: string[];
    filters: {
        q: string;
        category: string;
        status: string;
    };
};

export default function AdminFaqsIndex({
    faqs,
    categoryOptions,
    filters,
}: Props) {
    const [q, setQ] = useState(filters.q);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editing, setEditing] = useState<FaqRow | null>(null);

    const form = useForm({
        category: categoryOptions[0] ?? 'Umum & K3 Hub',
        question: '',
        answer: '',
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
        router.get(adminFaqsIndex().url, clean, { preserveState: true });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    const openCreate = () => {
        setEditing(null);
        form.setData({
            category: categoryOptions[0] ?? 'Umum & K3 Hub',
            question: '',
            answer: '',
            sort_order: faqs.length + 1,
            is_published: true,
        });
        form.clearErrors();
        setDialogOpen(true);
    };

    const openEdit = (item: FaqRow) => {
        setEditing(item);
        form.setData({
            category: item.category,
            question: item.question,
            answer: item.answer,
            sort_order: item.sort_order,
            is_published: item.is_published,
        });
        form.clearErrors();
        setDialogOpen(true);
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

    const handleDelete = (item: FaqRow) => {
        if (!window.confirm(`Hapus FAQ "${item.question}"?`)) {
            return;
        }
        router.delete(destroy(item.id).url, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Kelola FAQ" />

            <div className="space-y-6 p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="flex items-center gap-2 font-heading text-2xl font-bold text-[#0F2744]">
                            <HelpCircle className="size-6 text-[#0C6C41]" />{' '}
                            Kelola Pertanyaan Umum (FAQ)
                        </h1>
                        <p className="mt-1 text-sm text-slate-600">
                            Kelola daftar pertanyaan dan jawaban yang tampil
                            pada halaman publik FAQ Kemnaker K3 Hub.
                        </p>
                    </div>
                    <Button
                        type="button"
                        onClick={openCreate}
                        className="cursor-pointer bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                    >
                        <Plus className="mr-2 size-4" /> Tambah FAQ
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
                        placeholder="Cari pertanyaan atau jawaban..."
                        className="flex-1"
                    />

                    <div className="w-full lg:w-56">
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
                                <th className="px-4 py-3">
                                    Pertanyaan &amp; Kategori
                                </th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Umpan Balik</th>
                                <th className="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-xs">
                            {faqs.map((item) => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-[#F3F5F8]/70"
                                >
                                    <td className="px-4 py-3 font-mono font-bold text-slate-600">
                                        #{item.sort_order}
                                    </td>
                                    <td className="max-w-lg px-4 py-3">
                                        <span className="inline-block rounded-full bg-[#E9EEF5] px-2.5 py-0.5 text-[10px] font-bold text-[#0C6C41]">
                                            {item.category}
                                        </span>
                                        <div className="mt-1 font-heading text-sm font-bold text-[#0F2744]">
                                            {item.question}
                                        </div>
                                        <p className="mt-0.5 line-clamp-2 text-slate-500">
                                            {item.answer_preview}
                                        </p>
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

                            {faqs.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-4 py-10 text-center text-sm text-slate-500"
                                    >
                                        Belum ada data FAQ yang sesuai filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>
                            {editing ? 'Ubah FAQ' : 'Tambah FAQ Baru'}
                        </DialogTitle>
                    </DialogHeader>

                    <form onSubmit={submitForm} className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-1.5">
                                <Label htmlFor="faq-category">Kategori *</Label>
                                <K3Select
                                    id="faq-category"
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
                                <Label htmlFor="faq-order">Urutan Tampil</Label>
                                <Input
                                    id="faq-order"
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
                            <Label htmlFor="faq-question">Pertanyaan *</Label>
                            <Input
                                id="faq-question"
                                required
                                value={form.data.question}
                                onChange={(e) =>
                                    form.setData('question', e.target.value)
                                }
                                placeholder="Contoh: Bagaimana cara mencari regulasi K3?"
                                className="bg-[#F3F5F8]"
                            />
                            <InputError message={form.errors.question} />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="faq-answer">Jawaban *</Label>
                            <K3RichTextEditor
                                id="faq-answer"
                                value={form.data.answer}
                                onChange={(html) =>
                                    form.setData('answer', html)
                                }
                                minHeightClass="min-h-[160px]"
                                placeholder="Tuliskan jawaban lengkap di sini..."
                            />
                            <InputError message={form.errors.answer} />
                        </div>

                        <div className="flex items-center gap-2.5 pt-1">
                            <Checkbox
                                id="faq-published"
                                checked={form.data.is_published}
                                onCheckedChange={(checked) =>
                                    form.setData(
                                        'is_published',
                                        Boolean(checked),
                                    )
                                }
                            />
                            <Label
                                htmlFor="faq-published"
                                className="cursor-pointer text-sm font-medium"
                            >
                                Tayangkan pada halaman publik FAQ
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
                                {editing ? 'Simpan Perubahan' : 'Simpan FAQ'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
