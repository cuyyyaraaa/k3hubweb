import { Head, Link, router } from '@inertiajs/react';
import { History } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { index as adminAuditLogsIndex } from '@/routes/admin/audit-logs';
import type { Paginated } from '@/types';

type AuditLogRow = {
    id: number;
    action: string;
    actor_name: string;
    actor_email: string | null;
    auditable_type: string | null;
    auditable_id: number | null;
    details: Record<string, unknown> | null;
    ip_address: string | null;
    created_at: string | null;
};

type Props = {
    logs: Paginated<AuditLogRow>;
    actions: string[];
    filters: {
        q: string;
        action: string;
    };
};

export default function AdminAuditLogsIndex({ logs, actions, filters }: Props) {
    const [q, setQ] = useState(filters.q);

    const applyFilter = (patch: Partial<Props['filters']>) => {
        const next = { ...filters, ...patch };
        const clean: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v) {
                clean[k] = v;
            }
        });
        router.get(adminAuditLogsIndex().url, clean, { preserveState: true });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    return (
        <>
            <Head title="Log Aktivitas & Audit Trail" />

            <div className="space-y-6 p-4 sm:p-6">
                <div>
                    <h1 className="flex items-center gap-2 font-heading text-2xl font-bold text-[#0F2744]">
                        <History className="size-6 text-[#0C6C41]" /> Log
                        Aktivitas (Audit Trail)
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Catatan kronologis persetujuan akun, perubahan status,
                        reset kata sandi, akses dokumen internal, serta
                        pengelolaan konten.
                    </p>
                </div>

                <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4 sm:flex-row sm:items-center">
                    <K3SearchBar
                        value={q}
                        onChange={setQ}
                        onSubmit={handleSearch}
                        onClear={() => {
                            setQ('');
                            applyFilter({ q: '' });
                        }}
                        placeholder="Cari nama pelaku atau jenis aksi..."
                        className="flex-1"
                    />

                    <div className="w-full sm:w-56">
                        <K3Select
                            value={filters.action}
                            onValueChange={(val) =>
                                applyFilter({ action: val })
                            }
                            emptyOptionLabel="Semua Aksi"
                            options={actions.map((act) => ({
                                value: act,
                                label: act,
                            }))}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-[#FAFBFD]">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-slate-200 bg-[#EDF1F7] text-xs font-bold text-slate-600 uppercase">
                            <tr>
                                <th className="px-4 py-3">Waktu</th>
                                <th className="px-4 py-3">Pelaku</th>
                                <th className="px-4 py-3">Aksi &amp; Objek</th>
                                <th className="px-4 py-3">Rincian</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-xs">
                            {logs.data.map((log) => (
                                <tr
                                    key={log.id}
                                    className="hover:bg-[#F3F5F8]/70"
                                >
                                    <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                                        {log.created_at ?? '-'}
                                        {log.ip_address && (
                                            <div className="font-mono text-[10px] text-slate-400">
                                                IP: {log.ip_address}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="font-semibold text-[#0F2744]">
                                            {log.actor_name}
                                        </div>
                                        {log.actor_email && (
                                            <div className="text-slate-500">
                                                {log.actor_email}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-4 py-3">
                                        <code className="rounded bg-[#0F2744]/10 px-2 py-0.5 font-semibold text-[#0F2744]">
                                            {log.action}
                                        </code>
                                        {log.auditable_type && (
                                            <div className="mt-1 text-slate-500">
                                                {log.auditable_type} #
                                                {log.auditable_id}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-[11px] text-slate-600">
                                        {log.details
                                            ? JSON.stringify(log.details)
                                            : '-'}
                                    </td>
                                </tr>
                            ))}

                            {logs.data.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="px-4 py-10 text-center text-sm text-slate-500"
                                    >
                                        Belum ada catatan log aktivitas.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {logs.last_page > 1 && (
                    <div className="flex flex-wrap justify-center gap-1.5">
                        {logs.links.map((link, idx) =>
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
        </>
    );
}

AdminAuditLogsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Log Aktivitas (Audit)',
            href: adminAuditLogsIndex(),
        },
    ],
};
