import { Head, Link, router } from '@inertiajs/react';
import {
    AlertCircle,
    ClipboardCheck,
    ExternalLink,
    Newspaper,
    Pencil,
    Plus,
    Send,
    Trash2,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { ContentStatusBadge } from '@/components/k3-badges';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import {
    create as createArticle,
    destroy as destroyArticle,
    edit as editArticle,
    index as adminArticlesIndex,
    review as reviewArticle,
    submitReview as submitArticleReview,
} from '@/routes/admin/articles';
import { edit as editRoutineSession } from '@/routes/admin/routine-events';
import { show as publicArticleShow } from '@/routes/artikel';
import type { OptionItem, Paginated } from '@/types';

type AdminArticleRow = {
    id: number;
    title: string;
    slug: string;
    type: string;
    type_label: string;
    status: string;
    status_label: string;
    category_name: string;
    author_name: string;
    reviewer_name: string | null;
    submitted_at: string | null;
    reviewed_at: string | null;
    review_notes: string | null;
    event_date: string | null;
    view_count: number;
    routine_session_id: number | null;
    routine_session_label: string | null;
    updated_at: string | null;
    can_edit: boolean;
    can_delete: boolean;
    can_submit: boolean;
    can_review: boolean;
    can_decide: boolean;
};

type Props = {
    articles: Paginated<AdminArticleRow>;
    statusCounts: {
        all: number;
        draft: number;
        pending_review: number;
        needs_revision: number;
        published: number;
    };
    articleTypes: OptionItem[];
    contentStatuses: OptionItem[];
    permissions: {
        canCreate: boolean;
        canReview: boolean;
        isAdmin: boolean;
        isWriter: boolean;
        isReviewer: boolean;
    };
    filters: {
        q: string;
        type: string;
        status: string;
    };
};

export default function AdminArticlesIndex({
    articles,
    statusCounts,
    articleTypes,
    contentStatuses,
    permissions,
    filters,
}: Props) {
    const [q, setQ] = useState(filters.q);

    const applyFilter = (patch: Partial<Props['filters']>) => {
        const next = { ...filters, ...patch };
        const clean: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v) {
                clean[k] = v;
            }
        });
        router.get(adminArticlesIndex().url, clean, { preserveState: true });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    const handleSubmitReview = (article: AdminArticleRow) => {
        router.post(
            submitArticleReview(article.id).url,
            {},
            { preserveScroll: true },
        );
    };

    const handleDelete = (article: AdminArticleRow) => {
        const message = article.routine_session_label
            ? `Hapus artikel "${article.title}"? Sesi Acara Rutin terkait (${article.routine_session_label}) beserta rekaman video lokalnya juga akan ikut terhapus.`
            : `Hapus artikel "${article.title}"?`;

        if (window.confirm(message)) {
            router.delete(destroyArticle(article.id).url, {
                preserveScroll: true,
            });
        }
    };

    const statusTabs = [
        { key: '', label: 'Semua', count: statusCounts.all },
        {
            key: 'pending_review',
            label: 'Menunggu Review',
            count: statusCounts.pending_review,
        },
        {
            key: 'needs_revision',
            label: 'Perlu Revisi',
            count: statusCounts.needs_revision,
        },
        { key: 'draft', label: 'Draf', count: statusCounts.draft },
        {
            key: 'published',
            label: 'Dipublikasikan',
            count: statusCounts.published,
        },
    ];

    const headingText =
        permissions.isWriter && permissions.isReviewer && !permissions.isAdmin
            ? 'Redaksi & Peninjauan Artikel & Agenda'
            : permissions.isReviewer && !permissions.isAdmin
              ? 'Peninjauan & Penerbitan Artikel & Agenda'
              : permissions.isWriter && !permissions.isAdmin
                ? 'Artikel & Agenda Saya (Writer)'
                : 'Kelola Berita, Lesson Learned & Agenda';

    const subtitleText =
        permissions.isWriter && permissions.isReviewer && !permissions.isAdmin
            ? 'Tulis naskah baru serta tinjau dan terbitkan naskah penulis lain. Naskah tulisan Anda sendiri tetap harus ditinjau Reviewer lain.'
            : permissions.isReviewer && !permissions.isAdmin
              ? 'Tinjau naskah dari Writer, berikan catatan revisi bila perlu, atau setujui untuk langsung diterbitkan ke publik.'
              : permissions.isWriter && !permissions.isAdmin
                ? 'Susun draf naskah berita atau agenda, ajukan ke Reviewer untuk diperiksa, dan perbaiki naskah yang dikembalikan.'
                : 'Kelola redaksi berita, lesson learned, dan jadwal kegiatan (sampul maksimal 5 MB) beserta alur tinjauan Reviewer.';

    return (
        <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
            <Head title="Kelola Artikel & Agenda" />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-heading text-2xl font-extrabold text-[#0F2744]">
                        {headingText}
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        {subtitleText}
                    </p>
                </div>
                {permissions.canCreate && (
                    <Button
                        asChild
                        className="bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                    >
                        <Link href={createArticle()}>
                            <Plus className="mr-1.5 size-4" /> Tambah Artikel /
                            Agenda
                        </Link>
                    </Button>
                )}
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4">
                {/* Status Tabs */}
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
                                <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[10px]">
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
                        placeholder="Cari judul atau nama penulis..."
                        size="sm"
                        className="w-full sm:max-w-sm"
                    />

                    <div className="flex flex-wrap gap-2">
                        <div className="w-44">
                            <K3Select
                                value={filters.type}
                                onValueChange={(val) =>
                                    applyFilter({ type: val })
                                }
                                emptyOptionLabel="Semua Tipe"
                                options={articleTypes.map((at) => ({
                                    value: at.value,
                                    label: at.label,
                                }))}
                            />
                        </div>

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
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-[#FAFBFD]">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-[#EDF1F7] text-xs font-bold text-[#0F2744] uppercase">
                        <tr>
                            <th className="px-4 py-3">
                                Judul, Bidang &amp; Penulis
                            </th>
                            <th className="px-4 py-3">
                                Tipe &amp; Tanggal Kegiatan
                            </th>
                            <th className="px-4 py-3">Status Redaksi</th>
                            <th className="px-4 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/80">
                        {articles.data.map((item) => (
                            <tr key={item.id} className="hover:bg-[#F3F5F8]/80">
                                <td className="max-w-md px-4 py-3.5 align-top">
                                    <div className="font-bold text-[#0F2744]">
                                        {item.title}
                                    </div>
                                    <div className="mt-0.5 text-xs text-slate-600">
                                        {item.category_name} &bull; Penulis:{' '}
                                        <span className="font-semibold text-slate-700">
                                            {item.author_name}
                                        </span>
                                        {item.status === 'published' && (
                                            <>
                                                {' '}
                                                &bull; {item.view_count} dibaca
                                            </>
                                        )}
                                    </div>
                                    {item.status === 'needs_revision' &&
                                        item.review_notes && (
                                            <div className="mt-2 flex items-start gap-1.5 rounded-lg border border-amber-300 bg-amber-50/90 px-2.5 py-2 text-xs text-amber-950">
                                                <AlertCircle className="mt-0.5 size-3.5 shrink-0 text-amber-700" />
                                                <div className="min-w-0">
                                                    <span className="font-bold">
                                                        Catatan Revisi:
                                                    </span>{' '}
                                                    <span className="line-clamp-2">
                                                        {item.review_notes}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                </td>
                                <td className="px-4 py-3.5 align-top text-xs">
                                    <span className="rounded-md bg-[#0F2744]/10 px-2 py-0.5 font-semibold text-[#0F2744]">
                                        {item.type_label}
                                    </span>
                                    {item.event_date && (
                                        <div className="mt-1 text-slate-600">
                                            Agenda: {item.event_date}
                                        </div>
                                    )}
                                    {item.routine_session_label &&
                                        item.routine_session_id && (
                                            <Link
                                                href={editRoutineSession(
                                                    item.routine_session_id,
                                                )}
                                                className="mt-1 inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 transition hover:border-emerald-400 hover:bg-emerald-100"
                                            >
                                                Acara Rutin:{' '}
                                                {item.routine_session_label}
                                                <ExternalLink className="size-3" />
                                            </Link>
                                        )}
                                </td>
                                <td className="px-4 py-3.5 align-top">
                                    <ContentStatusBadge
                                        status={item.status}
                                        label={item.status_label}
                                    />
                                    {item.reviewer_name && (
                                        <div className="mt-1 text-[11px] text-slate-500">
                                            Reviewer: {item.reviewer_name}
                                        </div>
                                    )}
                                    {item.status === 'pending_review' &&
                                        item.submitted_at && (
                                            <div className="mt-1 text-[11px] text-slate-500">
                                                Diajukan: {item.submitted_at}
                                            </div>
                                        )}
                                </td>
                                <td className="px-4 py-3.5 align-top">
                                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                                        {item.can_review && (
                                            <Button
                                                asChild
                                                size="sm"
                                                className={
                                                    item.can_decide
                                                        ? 'bg-[#0C6C41] text-xs text-slate-100 hover:bg-[#095633]'
                                                        : 'border border-slate-300 bg-[#F3F5F8] text-xs text-[#0F2744] hover:bg-slate-200'
                                                }
                                            >
                                                <Link
                                                    href={reviewArticle(
                                                        item.id,
                                                    )}
                                                >
                                                    <ClipboardCheck className="mr-1 size-3.5" />
                                                    {item.can_decide
                                                        ? 'Tinjau'
                                                        : 'Pratinjau'}
                                                </Link>
                                            </Button>
                                        )}

                                        {item.can_submit && (
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() =>
                                                    handleSubmitReview(item)
                                                }
                                                className="cursor-pointer border-sky-300 bg-sky-50 text-xs text-sky-900 hover:bg-sky-100"
                                            >
                                                <Send className="mr-1 size-3.5" />
                                                Ajukan Review
                                            </Button>
                                        )}

                                        {item.status === 'published' && (
                                            <Button
                                                asChild
                                                size="icon"
                                                variant="ghost"
                                                title="Lihat publik"
                                            >
                                                <Link
                                                    href={publicArticleShow(
                                                        item.slug,
                                                    )}
                                                >
                                                    <ExternalLink className="size-4 text-slate-600" />
                                                </Link>
                                            </Button>
                                        )}

                                        {item.can_edit && (
                                            <Button
                                                asChild
                                                size="icon"
                                                variant="ghost"
                                                title="Ubah artikel"
                                            >
                                                <Link
                                                    href={editArticle(item.id)}
                                                >
                                                    <Pencil className="size-4 text-[#0F2744]" />
                                                </Link>
                                            </Button>
                                        )}

                                        {item.can_delete && (
                                            <Button
                                                type="button"
                                                size="icon"
                                                variant="ghost"
                                                title="Hapus artikel"
                                                onClick={() =>
                                                    handleDelete(item)
                                                }
                                            >
                                                <Trash2 className="size-4 text-red-600" />
                                            </Button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {articles.data.length === 0 && (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="px-4 py-12 text-center text-sm text-slate-500"
                                >
                                    <Newspaper className="mx-auto mb-2 size-8 text-slate-400" />
                                    Belum ada artikel atau agenda yang sesuai
                                    filter.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

AdminArticlesIndex.layout = {
    breadcrumbs: [
        { title: 'Redaksi', href: adminArticlesIndex() },
        { title: 'Kelola Artikel & Agenda', href: adminArticlesIndex() },
    ],
};
