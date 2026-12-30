import { Head, Link, router, useForm } from '@inertiajs/react';
import { Building2, Eye, Mail, Phone, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import InputError from '@/components/input-error';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
    destroy,
    index as adminContactMessagesIndex,
    update,
} from '@/routes/admin/contact-messages';
import type { Paginated } from '@/types';

type ContactMessageRow = {
    id: number;
    reference: string;
    name: string;
    email: string;
    phone: string | null;
    organization: string | null;
    topic: string;
    subject: string;
    message: string;
    status: 'new' | 'in_progress' | 'resolved';
    status_label: string;
    admin_notes: string | null;
    handler_name: string | null;
    handled_at: string | null;
    ip_address: string | null;
    created_at: string | null;
};

type Props = {
    messages: Paginated<ContactMessageRow>;
    counts: {
        all: number;
        new: number;
        in_progress: number;
        resolved: number;
    };
    statusOptions: { value: string; label: string }[];
    topicOptions: string[];
    filters: {
        q: string;
        status: string;
        topic: string;
    };
};

const statusBadgeMap: Record<ContactMessageRow['status'], string> = {
    new: 'bg-amber-100 text-amber-800 border-amber-200',
    in_progress: 'bg-sky-100 text-sky-800 border-sky-200',
    resolved: 'bg-emerald-100 text-[#0C6C41] border-emerald-200',
};

export default function AdminContactMessagesIndex({
    messages,
    counts,
    statusOptions,
    topicOptions,
    filters,
}: Props) {
    const [q, setQ] = useState(filters.q);
    const [selectedMessage, setSelectedMessage] =
        useState<ContactMessageRow | null>(null);

    const form = useForm({
        status: 'new',
        admin_notes: '',
    });

    const applyFilter = (patch: Partial<Props['filters']>) => {
        const next = { ...filters, ...patch };
        const clean: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v) {
                clean[k] = v;
            }
        });
        router.get(adminContactMessagesIndex().url, clean, {
            preserveState: true,
        });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    const openDetail = (item: ContactMessageRow) => {
        setSelectedMessage(item);
        form.setData({
            status: item.status,
            admin_notes: item.admin_notes ?? '',
        });
        form.clearErrors();
    };

    const submitUpdate = (e: FormEvent) => {
        e.preventDefault();
        if (!selectedMessage) {
            return;
        }
        form.put(update(selectedMessage.id).url, {
            preserveScroll: true,
            onSuccess: () => setSelectedMessage(null),
        });
    };

    const handleDelete = (item: ContactMessageRow) => {
        if (
            !window.confirm(`Hapus pesan "${item.subject}" dari ${item.name}?`)
        ) {
            return;
        }
        router.delete(destroy(item.id).url, { preserveScroll: true });
    };

    const statusTabs = [
        { key: '', label: 'Semua', count: counts.all },
        { key: 'new', label: 'Baru', count: counts.new },
        {
            key: 'in_progress',
            label: 'Sedang Diproses',
            count: counts.in_progress,
        },
        { key: 'resolved', label: 'Selesai', count: counts.resolved },
    ];

    return (
        <>
            <Head title="Kotak Masuk Pesan Kontak" />

            <div className="space-y-6 p-4 sm:p-6">
                <div>
                    <h1 className="flex items-center gap-2 font-heading text-2xl font-bold text-[#0F2744]">
                        <Mail className="size-6 text-[#0C6C41]" /> Pesan Masuk
                        (Hubungi Kami)
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Tinjau dan tindak lanjuti pertanyaan atau masukan publik
                        yang dikirim melalui halaman Hubungi Kami.
                    </p>
                </div>

                {/* Status Tabs */}
                <div className="flex flex-wrap gap-2">
                    {statusTabs.map((tab) => {
                        const isActive = filters.status === tab.key;
                        return (
                            <button
                                key={tab.key || 'all'}
                                type="button"
                                onClick={() => applyFilter({ status: tab.key })}
                                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                                    isActive
                                        ? 'border-[#0F2744] bg-[#0F2744] text-slate-100'
                                        : 'border-slate-200 bg-[#FAFBFD] text-slate-700 hover:border-[#0C6C41]'
                                }`}
                            >
                                {tab.label} ({tab.count})
                            </button>
                        );
                    })}
                </div>

                {/* Search & Topic */}
                <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4 sm:flex-row sm:items-center">
                    <K3SearchBar
                        value={q}
                        onChange={setQ}
                        onSubmit={handleSearch}
                        onClear={() => {
                            setQ('');
                            applyFilter({ q: '' });
                        }}
                        placeholder="Cari nama pengirim, email, instansi, atau subjek..."
                        className="flex-1"
                    />

                    <div className="w-full sm:w-64">
                        <K3Select
                            value={filters.topic}
                            onValueChange={(val) => applyFilter({ topic: val })}
                            emptyOptionLabel="Semua Topik"
                            options={topicOptions.map((t) => ({
                                value: t,
                                label: t,
                            }))}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-[#FAFBFD]">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-slate-200 bg-[#EDF1F7] text-xs font-bold text-slate-600 uppercase">
                            <tr>
                                <th className="px-4 py-3">Ref &amp; Tanggal</th>
                                <th className="px-4 py-3">Pengirim</th>
                                <th className="px-4 py-3">
                                    Topik &amp; Subjek
                                </th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-xs">
                            {messages.data.map((item) => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-[#F3F5F8]/70"
                                >
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <span className="font-mono font-bold text-[#0F2744]">
                                            {item.reference}
                                        </span>
                                        <div className="mt-0.5 text-[11px] text-slate-500">
                                            {item.created_at ?? '-'}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="font-semibold text-[#0F2744]">
                                            {item.name}
                                        </div>
                                        <div className="text-slate-500">
                                            {item.email}
                                        </div>
                                        {item.organization && (
                                            <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-slate-500">
                                                <Building2 className="size-3" />
                                                {item.organization}
                                            </div>
                                        )}
                                    </td>
                                    <td className="max-w-md px-4 py-3">
                                        <span className="inline-block rounded-full bg-[#E9EEF5] px-2.5 py-0.5 text-[10px] font-bold text-[#0F2744]">
                                            {item.topic}
                                        </span>
                                        <div className="mt-1 font-heading text-sm font-bold text-[#0F2744]">
                                            {item.subject}
                                        </div>
                                        <p className="mt-0.5 line-clamp-2 text-slate-500">
                                            {item.message}
                                        </p>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <span
                                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                                                statusBadgeMap[item.status]
                                            }`}
                                        >
                                            {item.status_label}
                                        </span>
                                        {item.handler_name && (
                                            <div className="mt-1 text-[10px] text-slate-500">
                                                Oleh: {item.handler_name}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 text-right whitespace-nowrap">
                                        <div className="inline-flex items-center gap-1.5">
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() => openDetail(item)}
                                                className="cursor-pointer border-slate-300"
                                            >
                                                <Eye className="mr-1 size-3.5" />{' '}
                                                Tindak Lanjuti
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

                            {messages.data.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-4 py-10 text-center text-sm text-slate-500"
                                    >
                                        Belum ada pesan kontak yang sesuai
                                        filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {messages.last_page > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-slate-600">
                            Menampilkan {messages.from ?? 0}&ndash;
                            {messages.to ?? 0} dari {messages.total} pesan
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {messages.links.map((link, idx) =>
                                link.url ? (
                                    <Link
                                        key={idx}
                                        href={link.url}
                                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                                            link.active
                                                ? 'border-[#0F2744] bg-[#0F2744] text-white'
                                                : 'border-slate-200 bg-[#FAFBFD] text-slate-700 hover:border-[#0C6C41]'
                                        }`}
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                ) : (
                                    <span
                                        key={idx}
                                        className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs text-slate-400"
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                ),
                            )}
                        </div>
                    </div>
                )}
            </div>

            <Dialog
                open={selectedMessage !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelectedMessage(null);
                    }
                }}
            >
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>
                            Detail Pesan Kontak{' '}
                            {selectedMessage
                                ? `(${selectedMessage.reference})`
                                : ''}
                        </DialogTitle>
                    </DialogHeader>

                    {selectedMessage && (
                        <div className="space-y-5">
                            <div className="rounded-xl border border-slate-200 bg-[#F3F5F8] p-4 text-xs">
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div>
                                        <span className="text-slate-500">
                                            Pengirim
                                        </span>
                                        <p className="font-bold text-[#0F2744]">
                                            {selectedMessage.name}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-slate-500">
                                            Email
                                        </span>
                                        <p>
                                            <a
                                                href={`mailto:${selectedMessage.email}`}
                                                className="font-semibold text-[#0C6C41] hover:underline"
                                            >
                                                {selectedMessage.email}
                                            </a>
                                        </p>
                                    </div>
                                    {selectedMessage.phone && (
                                        <div>
                                            <span className="text-slate-500">
                                                Telepon / WA
                                            </span>
                                            <p className="inline-flex items-center gap-1 font-medium text-slate-700">
                                                <Phone className="size-3" />
                                                {selectedMessage.phone}
                                            </p>
                                        </div>
                                    )}
                                    {selectedMessage.organization && (
                                        <div>
                                            <span className="text-slate-500">
                                                Instansi / Perusahaan
                                            </span>
                                            <p className="font-medium text-slate-700">
                                                {selectedMessage.organization}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-3 border-t border-slate-200 pt-3">
                                    <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#0F2744]">
                                        {selectedMessage.topic}
                                    </span>
                                    <p className="mt-1.5 font-heading text-sm font-bold text-[#0F2744]">
                                        {selectedMessage.subject}
                                    </p>
                                    <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-slate-700">
                                        {selectedMessage.message}
                                    </p>
                                </div>
                            </div>

                            <form onSubmit={submitUpdate} className="space-y-4">
                                <div className="grid gap-1.5">
                                    <Label htmlFor="msg-status">
                                        Status Penanganan *
                                    </Label>
                                    <K3Select
                                        id="msg-status"
                                        value={form.data.status}
                                        onValueChange={(val) =>
                                            form.setData('status', val)
                                        }
                                        options={statusOptions}
                                    />
                                    <InputError message={form.errors.status} />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label htmlFor="msg-notes">
                                        Catatan Tindak Lanjut Admin
                                    </Label>
                                    <textarea
                                        id="msg-notes"
                                        rows={3}
                                        value={form.data.admin_notes}
                                        onChange={(e) =>
                                            form.setData(
                                                'admin_notes',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Catat ringkasan balasan email atau tindak lanjut internal..."
                                        className="w-full rounded-xl border border-input bg-[#F3F5F8] px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-500 focus:border-[#0C6C41] focus:ring-2 focus:ring-[#0C6C41]/25 focus:outline-none"
                                    />
                                    <InputError
                                        message={form.errors.admin_notes}
                                    />
                                </div>

                                {selectedMessage.handler_name && (
                                    <p className="text-[11px] text-slate-500">
                                        Terakhir ditangani oleh{' '}
                                        <strong>
                                            {selectedMessage.handler_name}
                                        </strong>{' '}
                                        pada {selectedMessage.handled_at ?? '-'}
                                    </p>
                                )}

                                <DialogFooter>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setSelectedMessage(null)}
                                    >
                                        Tutup
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={form.processing}
                                        className="cursor-pointer bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                                    >
                                        Simpan Status
                                    </Button>
                                </DialogFooter>
                            </form>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
