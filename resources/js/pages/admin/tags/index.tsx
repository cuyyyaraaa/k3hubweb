import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Tags, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import InputError from '@/components/input-error';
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
    index as adminTagsIndex,
    store,
    update,
} from '@/routes/admin/tags';

type TagRow = {
    id: number;
    name: string;
    slug: string;
    documents_count: number;
    articles_count: number;
};

export default function AdminTagsIndex({ tags }: { tags: TagRow[] }) {
    const [editing, setEditing] = useState<TagRow | null>(null);

    const createForm = useForm({ name: '' });
    const editForm = useForm({ name: '' });

    const submitCreate = (e: FormEvent) => {
        e.preventDefault();
        createForm.post(store().url, {
            preserveScroll: true,
            onSuccess: () => createForm.reset(),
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

    const handleDelete = (tag: TagRow) => {
        if (!window.confirm(`Hapus topik/tag "#${tag.name}"?`)) {
            return;
        }
        router.delete(destroy(tag.id).url, { preserveScroll: true });
    };

    return (
        <>
            <Head title="Kelola Topik & Tag" />

            <div className="space-y-6 p-4 sm:p-6">
                <div>
                    <h1 className="font-heading text-2xl font-bold text-[#0F2744]">
                        Kelola Topik / Tag Konten
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Tag memudahkan pengelompokan dokumen dan artikel lintas
                        bidang pengujian K3.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-12">
                    <form
                        onSubmit={submitCreate}
                        className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-5 lg:col-span-4"
                    >
                        <h2 className="flex items-center gap-2 font-heading text-base font-bold text-[#0F2744]">
                            <Plus className="size-4 text-[#0C6C41]" /> Tambah
                            Topik Baru
                        </h2>
                        <div className="grid gap-1.5">
                            <Label htmlFor="name">Nama Topik / Tag *</Label>
                            <Input
                                id="name"
                                required
                                value={createForm.data.name}
                                onChange={(e) =>
                                    createForm.setData('name', e.target.value)
                                }
                                placeholder="Contoh: Ruang Terbatas"
                                className="bg-[#F3F5F8]"
                            />
                            <InputError message={createForm.errors.name} />
                        </div>
                        <Button
                            type="submit"
                            disabled={createForm.processing}
                            className="w-full bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                        >
                            Simpan Tag
                        </Button>
                    </form>

                    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-[#FAFBFD] lg:col-span-8">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-slate-200 bg-[#EDF1F7] text-xs font-bold text-slate-600 uppercase">
                                <tr>
                                    <th className="px-4 py-3">Topik / Tag</th>
                                    <th className="px-4 py-3">Jumlah Konten</th>
                                    <th className="px-4 py-3 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {tags.map((tag) => (
                                    <tr
                                        key={tag.id}
                                        className="hover:bg-[#F3F5F8]/70"
                                    >
                                        <td className="px-4 py-3 font-semibold text-[#0F2744]">
                                            <span className="inline-flex items-center gap-1.5">
                                                <Tags className="size-3.5 text-[#0C6C41]" />{' '}
                                                #{tag.name}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-xs text-slate-600">
                                            {tag.documents_count} dokumen &bull;{' '}
                                            {tag.articles_count} artikel
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="flex justify-end gap-1.5">
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => {
                                                        setEditing(tag);
                                                        editForm.setData(
                                                            'name',
                                                            tag.name,
                                                        );
                                                    }}
                                                    className="border-slate-300 bg-[#F3F5F8]"
                                                >
                                                    <Pencil className="size-3.5" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() =>
                                                        handleDelete(tag)
                                                    }
                                                    className="border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                                                >
                                                    <Trash2 className="size-3.5" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <Dialog
                open={editing !== null}
                onOpenChange={(open) => !open && setEditing(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Ubah Topik: #{editing?.name}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={submitEdit} className="space-y-4">
                        <div className="grid gap-1.5">
                            <Label>Nama Topik</Label>
                            <Input
                                required
                                value={editForm.data.name}
                                onChange={(e) =>
                                    editForm.setData('name', e.target.value)
                                }
                            />
                            <InputError message={editForm.errors.name} />
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setEditing(null)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                className="bg-[#0F2744] text-slate-100"
                            >
                                Simpan
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminTagsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Topik / Tag',
            href: adminTagsIndex(),
        },
    ],
};
