import { Head, router, useForm } from '@inertiajs/react';
import {
    CornerDownRight,
    FileText,
    FolderTree,
    Newspaper,
    Pencil,
    Plus,
    Trash2,
} from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import InputError from '@/components/input-error';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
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
    index as adminCategoriesIndex,
    store,
    update,
} from '@/routes/admin/categories';

type CategoryNode = {
    id: number;
    parent_id: number | null;
    name: string;
    slug: string;
    description: string | null;
    sort_order: number;
    documents_count: number;
    articles_count: number;
    children_count: number;
};

type CategoryParentNode = CategoryNode & {
    children: CategoryNode[];
};

type Props = {
    categoryTree: CategoryParentNode[];
    parentCategories: { id: number; name: string }[];
};

export default function AdminCategoriesIndex({
    categoryTree,
    parentCategories,
}: Props) {
    const [editing, setEditing] = useState<CategoryNode | null>(null);
    const nameInputRef = useRef<HTMLInputElement>(null);

    const createForm = useForm({
        parent_id: '',
        name: '',
        description: '',
        sort_order: '1',
    });

    const editForm = useForm({
        parent_id: '',
        name: '',
        description: '',
        sort_order: '0',
    });

    const submitCreate = (e: FormEvent) => {
        e.preventDefault();
        createForm.post(store().url, {
            preserveScroll: true,
            onSuccess: () => createForm.reset('name', 'description'),
        });
    };

    const prefillSubCategory = (parent: CategoryParentNode) => {
        createForm.setData({
            parent_id: String(parent.id),
            name: '',
            description: '',
            sort_order: String(parent.children.length + 1),
        });
        nameInputRef.current?.focus();
    };

    const openEdit = (cat: CategoryNode) => {
        setEditing(cat);
        editForm.setData({
            parent_id: cat.parent_id ? String(cat.parent_id) : '',
            name: cat.name,
            description: cat.description ?? '',
            sort_order: String(cat.sort_order),
        });
    };

    const submitEdit = (e: FormEvent) => {
        e.preventDefault();
        if (!editing) {
            return;
        }
        editForm.put(update(editing.id).url, {
            preserveScroll: true,
            onSuccess: () => setEditing(null),
        });
    };

    const handleDelete = (cat: CategoryNode) => {
        if (!window.confirm(`Hapus kategori "${cat.name}"?`)) {
            return;
        }
        router.delete(destroy(cat.id).url, { preserveScroll: true });
    };

    const totalSubCategories = categoryTree.reduce(
        (sum, p) => sum + p.children.length,
        0,
    );

    return (
        <>
            <Head title="Kelola Kategori & Bidang" />

            <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="font-heading text-2xl font-bold text-[#0F2744]">
                            Kategori &amp; Sub-Bidang Pengujian K3
                        </h1>
                        <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                            Empat Bidang Teknis utama berfungsi sebagai kategori
                            induk repositori beserta sub-kategori turunannya
                            yang tersusun berurutan.
                        </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 text-xs font-semibold">
                        <span className="rounded-lg border border-slate-300 bg-[#DFE6EF] px-3 py-1.5 text-[#0F2744]">
                            {categoryTree.length} Bidang Induk
                        </span>
                        <span className="rounded-lg border border-slate-300 bg-[#DFE6EF] px-3 py-1.5 text-[#0C6C41]">
                            {totalSubCategories} Sub-Bidang
                        </span>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-12">
                    {/* Left 4 cols: Add Category Form */}
                    <form
                        onSubmit={submitCreate}
                        className="h-fit space-y-4 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5 lg:sticky lg:top-6 lg:col-span-4"
                    >
                        <h2 className="flex items-center gap-2 border-b border-slate-300/80 pb-3 font-heading text-sm font-bold tracking-wider text-[#0F2744] uppercase">
                            <Plus className="size-4 text-[#0C6C41]" /> Tambah
                            Kategori / Sub-Bidang
                        </h2>

                        <div className="grid min-w-0 gap-1.5">
                            <Label
                                htmlFor="parent_id"
                                className="text-xs font-semibold text-[#0F2744]"
                            >
                                Kategori Induk (Bidang)
                            </Label>
                            <K3Select
                                id="parent_id"
                                value={createForm.data.parent_id}
                                onValueChange={(val) =>
                                    createForm.setData('parent_id', val)
                                }
                                emptyOptionLabel="-- Jadikan Kategori Induk --"
                                options={parentCategories.map((p) => ({
                                    value: String(p.id),
                                    label: p.name,
                                }))}
                            />
                            <InputError message={createForm.errors.parent_id} />
                        </div>

                        <div className="grid gap-1.5">
                            <Label
                                htmlFor="name"
                                className="text-xs font-semibold text-[#0F2744]"
                            >
                                Nama Kategori *
                            </Label>
                            <Input
                                id="name"
                                ref={nameInputRef}
                                required
                                value={createForm.data.name}
                                onChange={(e) =>
                                    createForm.setData('name', e.target.value)
                                }
                                placeholder="Contoh: Pengujian Radiasi & Pencahayaan"
                                className="border-slate-300 bg-[#F3F5F8]"
                            />
                            <InputError message={createForm.errors.name} />
                        </div>

                        <div className="grid gap-1.5">
                            <Label
                                htmlFor="description"
                                className="text-xs font-semibold text-[#0F2744]"
                            >
                                Deskripsi Singkat
                            </Label>
                            <textarea
                                id="description"
                                rows={3}
                                value={createForm.data.description}
                                onChange={(e) =>
                                    createForm.setData(
                                        'description',
                                        e.target.value,
                                    )
                                }
                                placeholder="Keterangan ruang lingkup bidang atau sub-bidang..."
                                className="w-full rounded-xl border border-slate-300 bg-[#F3F5F8] p-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F2744] focus:outline-none"
                            />
                        </div>

                        <div className="grid gap-1.5">
                            <Label
                                htmlFor="sort_order"
                                className="text-xs font-semibold text-[#0F2744]"
                            >
                                Urutan Tampil
                            </Label>
                            <Input
                                id="sort_order"
                                type="number"
                                min={0}
                                value={createForm.data.sort_order}
                                onChange={(e) =>
                                    createForm.setData(
                                        'sort_order',
                                        e.target.value,
                                    )
                                }
                                className="border-slate-300 bg-[#F3F5F8]"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={createForm.processing}
                            className="w-full bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                        >
                            Simpan Kategori
                        </Button>
                    </form>

                    {/* Right 8 cols: Hierarchical Cards per Bidang Induk */}
                    <div className="space-y-4 lg:col-span-8">
                        {categoryTree.map((parent) => (
                            <div
                                key={parent.id}
                                className="overflow-hidden rounded-2xl border border-slate-300/80 bg-[#E9EEF5]"
                            >
                                {/* Parent Bidang Header */}
                                <div className="flex flex-col justify-between gap-3 border-b border-slate-300/80 p-5 sm:flex-row sm:items-start">
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2744] px-2 py-0.5 text-[11px] font-bold text-slate-100">
                                                <FolderTree className="size-3" />{' '}
                                                Urutan #{parent.sort_order}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-md bg-[#DFE6EF] px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                                                <FileText className="size-3 text-[#0C6C41]" />{' '}
                                                {parent.documents_count} dokumen
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-md bg-[#DFE6EF] px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                                                <Newspaper className="size-3 text-[#0F2744]" />{' '}
                                                {parent.articles_count} artikel
                                            </span>
                                        </div>

                                        <h3 className="mt-2 font-heading text-lg font-bold text-[#0F2744]">
                                            {parent.name}
                                        </h3>
                                        {parent.description && (
                                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                                {parent.description}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex shrink-0 items-center gap-1.5">
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                prefillSubCategory(parent)
                                            }
                                            className="border-slate-300 bg-[#DFE6EF] text-xs font-semibold text-[#0C6C41] hover:bg-slate-300/70"
                                        >
                                            <Plus className="mr-1 size-3.5" />{' '}
                                            Sub-Bidang
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() => openEdit(parent)}
                                            className="border-slate-300 bg-[#DFE6EF] text-[#0F2744] hover:bg-slate-300/70"
                                        >
                                            <Pencil className="size-3.5" />
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleDelete(parent)}
                                            className="border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                                        >
                                            <Trash2 className="size-3.5" />
                                        </Button>
                                    </div>
                                </div>

                                {/* Children Sub-Bidang List */}
                                <div className="space-y-2 p-4">
                                    {parent.children.length > 0 ? (
                                        parent.children.map((child) => (
                                            <div
                                                key={child.id}
                                                className="flex flex-col justify-between gap-2 rounded-xl border border-slate-300 bg-[#DFE6EF] px-4 py-3 sm:flex-row sm:items-center"
                                            >
                                                <div className="flex min-w-0 items-start gap-2.5">
                                                    <CornerDownRight className="mt-0.5 size-4 shrink-0 text-[#0C6C41]" />
                                                    <div className="min-w-0">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span className="text-sm font-semibold text-[#0F2744]">
                                                                {child.name}
                                                            </span>
                                                            <span className="rounded bg-[#E9EEF5] px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                                                                #
                                                                {
                                                                    child.sort_order
                                                                }
                                                            </span>
                                                        </div>
                                                        <p className="mt-0.5 text-xs text-slate-600">
                                                            {
                                                                child.documents_count
                                                            }{' '}
                                                            dokumen &bull;{' '}
                                                            {
                                                                child.articles_count
                                                            }{' '}
                                                            artikel
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex shrink-0 items-center justify-end gap-1.5">
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            openEdit(child)
                                                        }
                                                        className="border-slate-300 bg-[#E9EEF5] text-[#0F2744] hover:bg-slate-300/70"
                                                    >
                                                        <Pencil className="size-3.5" />
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            handleDelete(child)
                                                        }
                                                        className="border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                                                    >
                                                        <Trash2 className="size-3.5" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="py-2 text-center text-xs text-slate-500">
                                            Belum ada sub-bidang di bawah
                                            kategori ini.
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            <Dialog
                open={editing !== null}
                onOpenChange={(open) => !open && setEditing(null)}
            >
                <DialogContent className="border-slate-300 bg-[#E9EEF5] text-[#0F172A]">
                    <DialogHeader>
                        <DialogTitle className="text-[#0F2744]">
                            Ubah Kategori: {editing?.name}
                        </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={submitEdit} className="space-y-4">
                        <div className="grid min-w-0 gap-1.5">
                            <Label className="text-xs font-semibold text-[#0F2744]">
                                Kategori Induk (Bidang)
                            </Label>
                            <K3Select
                                value={editForm.data.parent_id}
                                onValueChange={(val) =>
                                    editForm.setData('parent_id', val)
                                }
                                emptyOptionLabel="-- Jadikan Kategori Induk --"
                                options={parentCategories
                                    .filter((p) => p.id !== editing?.id)
                                    .map((p) => ({
                                        value: String(p.id),
                                        label: p.name,
                                    }))}
                            />
                        </div>

                        <div className="grid gap-1.5">
                            <Label className="text-xs font-semibold text-[#0F2744]">
                                Nama Kategori *
                            </Label>
                            <Input
                                required
                                value={editForm.data.name}
                                onChange={(e) =>
                                    editForm.setData('name', e.target.value)
                                }
                                className="border-slate-300 bg-[#F3F5F8]"
                            />
                        </div>

                        <div className="grid gap-1.5">
                            <Label className="text-xs font-semibold text-[#0F2744]">
                                Deskripsi
                            </Label>
                            <textarea
                                rows={3}
                                value={editForm.data.description}
                                onChange={(e) =>
                                    editForm.setData(
                                        'description',
                                        e.target.value,
                                    )
                                }
                                className="w-full rounded-xl border border-slate-300 bg-[#F3F5F8] p-2.5 text-sm"
                            />
                        </div>

                        <div className="grid gap-1.5">
                            <Label className="text-xs font-semibold text-[#0F2744]">
                                Urutan Tampil
                            </Label>
                            <Input
                                type="number"
                                min={0}
                                value={editForm.data.sort_order}
                                onChange={(e) =>
                                    editForm.setData(
                                        'sort_order',
                                        e.target.value,
                                    )
                                }
                                className="border-slate-300 bg-[#F3F5F8]"
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setEditing(null)}
                                className="border-slate-300 bg-[#DFE6EF]"
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={editForm.processing}
                                className="bg-[#0F2744] text-slate-100"
                            >
                                Simpan Perubahan
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminCategoriesIndex.layout = {
    breadcrumbs: [
        {
            title: 'Kategori / Bidang',
            href: adminCategoriesIndex(),
        },
    ],
};
