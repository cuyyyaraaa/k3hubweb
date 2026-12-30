import { Head, Link, router } from '@inertiajs/react';
import { ExternalLink, FileText, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
    AccessBadge,
    ContentStatusBadge,
    LegalStatusBadge,
} from '@/components/k3-badges';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import type { OptionItem, Paginated } from '@/types';

export type AdminDocRow = {
    id: number;
    title: string;
    slug: string;
    document_number: string | null;
    year: number | null;
    legal_status: string;
    legal_status_label: string;
    is_internal_only: boolean;
    has_file: boolean;
    external_url: string | null;
    status: string;
    status_label: string;
    category_name: string;
    view_count: number;
    download_count: number;
    public_url: string;
    updated_at: string | null;
};

export type AdminCatalogIndexProps = {
    catalog: {
        key: string;
        title: string;
        subtitle: string;
        add_label: string;
    };
    documents: Paginated<AdminDocRow>;
    statusCounts: {
        all: number;
        published: number;
        draft: number;
    };
    contentStatuses: OptionItem[];
    filters: {
        q: string;
        status: string;
        access: string;
    };
};

type ViewProps = AdminCatalogIndexProps & {
    indexUrl: string;
    createUrl: string;
    editUrl: (id: number) => string;
    destroyUrl: (id: number) => string;
};

export function K3DocumentIndexView({
    catalog,
    documents,
    statusCounts,
    contentStatuses,
    filters,
    indexUrl,
    createUrl,
    editUrl,
    destroyUrl,
}: ViewProps) {
    const [q, setQ] = useState(filters.q);

    const applyFilter = (patch: Partial<AdminCatalogIndexProps['filters']>) => {
        const next = { ...filters, ...patch };
        const clean: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v) {
                clean[k] = v;
            }
        });
        router.get(indexUrl, clean, { preserveState: true });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    const handleDelete = (doc: AdminDocRow) => {
        if (!window.confirm(`Hapus permanen "${doc.title}"?`)) {
            return;
        }
        router.delete(destroyUrl(doc.id), { preserveScroll: true });
    };

    const statusTabs = [
        { key: '', label: 'Semua', count: statusCounts.all },
        {
            key: 'published',
            label: 'Dipublikasikan',
            count: statusCounts.published,
        },
        { key: 'draft', label: 'Draf', count: statusCounts.draft },
    ];

    return (
        <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
            <Head title={catalog.title} />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-heading text-2xl font-extrabold text-[#0F2744]">
                        {catalog.title}
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        {catalog.subtitle}
                    </p>
                </div>
                <Button
                    asChild
                    className="bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                >
                    <Link href={createUrl}>
                        <Plus className="mr-1.5 size-4" aria-hidden="true" />{' '}
                        {catalog.add_label}
                    </Link>
                </Button>
            </div>

            {/* Filter Bar */}
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4">
                <div className="flex flex-wrap gap-1.5">
                    {statusTabs.map((tab) => {
                        const active = filters.status === tab.key;

                        return (
                            <button
                                key={tab.key || 'all'}
                                type="button"
                                aria-pressed={active}
                                onClick={() => applyFilter({ status: tab.key })}
                                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:ring-2 focus-visible:ring-[#0C6C41] focus-visible:outline-none ${
                                    active
                                        ? 'bg-[#0F2744] text-slate-100'
                                        : 'bg-[#E9EEF5] text-slate-700 hover:bg-slate-300/70'
                                }`}
                            >
                                <span>{tab.label}</span>
                                <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[10px] tabular-nums">
                                    {tab.count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <K3SearchBar
                        value={q}
                        onChange={setQ}
                        onSubmit={handleSearch}
                        onClear={() => {
                            setQ('');
                            applyFilter({ q: '' });
                        }}
                        placeholder="Cari judul atau nomor dokumen..."
                        size="sm"
                        className="w-full sm:max-w-sm"
                    />

                    <div className="flex flex-wrap gap-2">
                        <div className="w-44">
                            <K3Select
                                value={filters.status}
                                onValueChange={(val) =>
                                    applyFilter({ status: val })
                                }
                                emptyOptionLabel="Semua Status"
                                options={contentStatuses.map((cs) => ({
                                    value: cs.value,
                                    label: cs.label,
                                }))}
                            />
                        </div>

                        <div className="w-44">
                            <K3Select
                                value={filters.access}
                                onValueChange={(val) =>
                                    applyFilter({ access: val })
                                }
                                emptyOptionLabel="Semua Akses"
                                options={[
                                    { value: 'public', label: 'Publik' },
                                    { value: 'internal', label: 'Internal' },
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-[#FAFBFD]">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-[#EDF1F7] text-xs font-bold text-[#0F2744] uppercase">
                        <tr>
                            <th className="px-4 py-3">
                                Judul, Nomor &amp; Bidang
                            </th>
                            <th className="px-4 py-3">
                                Keberlakuan &amp; Akses
                            </th>
                            <th className="px-4 py-3">Status Publikasi</th>
                            <th className="px-4 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/80">
                        {documents.data.map((doc) => (
                            <tr key={doc.id} className="hover:bg-[#F3F5F8]/80">
                                <td className="max-w-md px-4 py-3.5 align-top">
                                    <div className="font-bold text-[#0F2744]">
                                        {doc.title}
                                    </div>
                                    <div className="mt-0.5 text-xs text-slate-600">
                                        {doc.document_number ?? 'Tanpa nomor'}
                                        {doc.year ? ` • ${doc.year}` : ''}{' '}
                                        &bull;{' '}
                                        <span className="font-semibold text-slate-700">
                                            {doc.category_name}
                                        </span>
                                        {doc.status === 'published' && (
                                            <>
                                                {' '}
                                                &bull; {doc.view_count} dilihat
                                            </>
                                        )}
                                    </div>
                                </td>
                                <td className="px-4 py-3.5 align-top text-xs">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <LegalStatusBadge
                                            status={doc.legal_status}
                                            label={doc.legal_status_label}
                                        />
                                        <AccessBadge
                                            isInternalOnly={
                                                doc.is_internal_only
                                            }
                                            isExternal={Boolean(
                                                doc.external_url &&
                                                !doc.has_file,
                                            )}
                                        />
                                    </div>
                                    <div className="mt-1 text-[11px] text-slate-500">
                                        {doc.has_file
                                            ? 'PDF tersedia'
                                            : doc.external_url
                                              ? 'Tautan eksternal'
                                              : 'Metadata saja'}
                                    </div>
                                </td>
                                <td className="px-4 py-3.5 align-top">
                                    <ContentStatusBadge
                                        status={doc.status}
                                        label={doc.status_label}
                                    />
                                    {doc.updated_at && (
                                        <div className="mt-1 text-[11px] text-slate-500">
                                            Diperbarui: {doc.updated_at}
                                        </div>
                                    )}
                                </td>
                                <td className="px-4 py-3.5 align-top">
                                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                                        <Button
                                            asChild
                                            size="icon"
                                            variant="ghost"
                                            title="Lihat publik"
                                        >
                                            <a
                                                href={doc.public_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                aria-label="Lihat halaman publik"
                                            >
                                                <ExternalLink
                                                    className="size-4 text-slate-600"
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        </Button>
                                        <Button
                                            asChild
                                            size="icon"
                                            variant="ghost"
                                            title="Ubah dokumen"
                                        >
                                            <Link
                                                href={editUrl(doc.id)}
                                                aria-label="Ubah dokumen"
                                            >
                                                <Pencil
                                                    className="size-4 text-[#0F2744]"
                                                    aria-hidden="true"
                                                />
                                            </Link>
                                        </Button>
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="ghost"
                                            title="Hapus dokumen"
                                            aria-label="Hapus dokumen"
                                            onClick={() => handleDelete(doc)}
                                        >
                                            <Trash2
                                                className="size-4 text-red-600"
                                                aria-hidden="true"
                                            />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {documents.data.length === 0 && (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="px-4 py-12 text-center text-sm text-slate-500"
                                >
                                    <FileText
                                        className="mx-auto mb-2 size-8 text-slate-400"
                                        aria-hidden="true"
                                    />
                                    Belum ada dokumen yang sesuai filter.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {documents.last_page > 1 && (
                <div className="flex flex-wrap justify-center gap-1.5">
                    {documents.links.map((link, idx) =>
                        link.url ? (
                            <Link
                                key={idx}
                                href={link.url}
                                className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                                    link.active
                                        ? 'bg-[#0F2744] text-slate-100'
                                        : 'border border-slate-200 bg-[#FAFBFD] text-[#0F2744] hover:bg-[#E9EEF5]'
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
    );
}
