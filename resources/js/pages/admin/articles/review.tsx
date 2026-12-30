import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowLeft,
    Calendar,
    CheckCircle2,
    Clock,
    ExternalLink,
    MapPin,
    Pencil,
    RotateCcw,
    Send,
    ShieldCheck,
    UserCheck,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import InputError from '@/components/input-error';
import { ContentStatusBadge } from '@/components/k3-badges';
import { K3RichTextViewer } from '@/components/k3-rich-text-viewer';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import {
    approve as approveArticle,
    edit as editArticle,
    index as adminArticlesIndex,
    requestRevision as requestArticleRevision,
} from '@/routes/admin/articles';
import { show as publicArticleShow } from '@/routes/artikel';

type ReviewArticle = {
    id: number;
    title: string;
    slug: string;
    type: string;
    type_label: string;
    status: string;
    status_label: string;
    category_name: string;
    author_name: string;
    author_unit: string | null;
    reviewer_name: string | null;
    submitted_at: string | null;
    reviewed_at: string | null;
    published_at: string | null;
    review_notes: string | null;
    excerpt: string | null;
    content: string;
    cover_image_url: string | null;
    event_date: string | null;
    location: string | null;
    meta_title: string | null;
    meta_description: string | null;
    tags: string[];
    routine_session_label: string | null;
};

type Props = {
    article: ReviewArticle;
    isOwnArticle: boolean;
    canDecide: boolean;
    canEdit: boolean;
};

export default function AdminArticleReview({
    article,
    isOwnArticle,
    canDecide,
    canEdit,
}: Props) {
    const [approvalNote, setApprovalNote] = useState('');
    const [approving, setApproving] = useState(false);

    const revisionForm = useForm({
        review_notes: '',
    });

    const handleApprove = () => {
        setApproving(true);
        router.post(
            approveArticle(article.id).url,
            { review_notes: approvalNote },
            {
                preserveScroll: true,
                onFinish: () => setApproving(false),
            },
        );
    };

    const handleRequestRevision = (e: FormEvent) => {
        e.preventDefault();
        revisionForm.post(requestArticleRevision(article.id).url, {
            preserveScroll: true,
        });
    };

    const step1Done = true;
    const step2Done =
        article.status === 'pending_review' ||
        article.status === 'published' ||
        article.status === 'needs_revision';
    const step3Done = article.status === 'published';

    return (
        <>
            <Head title={`Tinjau Artikel: ${article.title}`} />

            <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
                {/* Top Header & 3-Step Workflow Progress */}
                <div className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <Link
                                href={adminArticlesIndex()}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2744] hover:text-[#0C6C41]"
                            >
                                <ArrowLeft className="size-3.5" /> Kembali ke
                                Daftar Artikel &amp; Agenda
                            </Link>
                            <div className="mt-2 flex flex-wrap items-center gap-2.5">
                                <h1 className="font-heading text-xl font-extrabold text-[#0F2744] sm:text-2xl">
                                    Peninjauan Naskah Redaksi
                                </h1>
                                <ContentStatusBadge
                                    status={article.status}
                                    label={article.status_label}
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            {canEdit && (
                                <Button
                                    asChild
                                    variant="outline"
                                    className="border-slate-300 bg-white text-xs text-[#0F2744]"
                                >
                                    <Link href={editArticle(article.id)}>
                                        <Pencil className="mr-1.5 size-3.5" />
                                        Sunting Naskah
                                    </Link>
                                </Button>
                            )}
                            {article.status === 'published' && (
                                <Button
                                    asChild
                                    variant="outline"
                                    className="border-emerald-300 bg-emerald-50 text-xs text-[#0C6C41]"
                                >
                                    <Link
                                        href={publicArticleShow(article.slug)}
                                    >
                                        <ExternalLink className="mr-1.5 size-3.5" />
                                        Lihat di Portal Publik
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* 3-Step Visual Stepper */}
                    <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                        <div
                            className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs ${
                                step1Done
                                    ? 'border-[#0C6C41]/30 bg-white text-[#0F2744]'
                                    : 'border-slate-300 bg-slate-100 text-slate-500'
                            }`}
                        >
                            <CheckCircle2 className="size-4 shrink-0 text-[#0C6C41]" />
                            <div>
                                <div className="font-bold">
                                    1. Ditulis Writer
                                </div>
                                <div className="text-[11px] text-slate-500">
                                    {article.author_name}
                                </div>
                            </div>
                        </div>

                        <div
                            className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs ${
                                article.status === 'needs_revision'
                                    ? 'border-amber-300 bg-amber-50 text-amber-950'
                                    : step2Done
                                      ? 'border-sky-300 bg-white text-[#0F2744]'
                                      : 'border-slate-300 bg-slate-100 text-slate-500'
                            }`}
                        >
                            {article.status === 'needs_revision' ? (
                                <AlertCircle className="size-4 shrink-0 text-amber-700" />
                            ) : (
                                <Clock className="size-4 shrink-0 text-sky-700" />
                            )}
                            <div>
                                <div className="font-bold">
                                    2. Review oleh Reviewer
                                </div>
                                <div className="text-[11px] text-slate-500">
                                    {article.status === 'pending_review'
                                        ? `Diajukan ${article.submitted_at ?? ''}`
                                        : article.reviewer_name
                                          ? `Reviewer: ${article.reviewer_name}`
                                          : 'Menunggu pengajuan'}
                                </div>
                            </div>
                        </div>

                        <div
                            className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs ${
                                step3Done
                                    ? 'border-[#0C6C41]/40 bg-emerald-50 text-[#0C6C41]'
                                    : 'border-slate-300 bg-slate-100 text-slate-500'
                            }`}
                        >
                            <ShieldCheck
                                className={`size-4 shrink-0 ${
                                    step3Done
                                        ? 'text-[#0C6C41]'
                                        : 'text-slate-400'
                                }`}
                            />
                            <div>
                                <div className="font-bold">
                                    3. Terbit ke Publik
                                </div>
                                <div className="text-[11px]">
                                    {article.published_at ?? 'Belum terbit'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 12-Col Review Workspace */}
                <div className="grid gap-6 lg:grid-cols-12">
                    {/* Left 8 Cols: Read-Only Article Preview */}
                    <article className="space-y-6 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 shadow-2xs sm:p-8 lg:col-span-8">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="rounded-md bg-[#0F2744]/10 px-2.5 py-1 font-bold text-[#0F2744]">
                                {article.type_label}
                            </span>
                            <span className="rounded-md bg-[#E9EEF5] px-2.5 py-1 font-semibold text-slate-700">
                                {article.category_name}
                            </span>
                            {article.routine_session_label && (
                                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-[#0C6C41]">
                                    Terhubung: {article.routine_session_label}
                                </span>
                            )}
                        </div>

                        <h2 className="font-heading text-2xl leading-tight font-extrabold text-[#0B1F3A] sm:text-3xl">
                            {article.title}
                        </h2>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-slate-200 pb-4 text-xs text-slate-600">
                            <span>
                                Penulis:{' '}
                                <strong className="text-[#0F2744]">
                                    {article.author_name}
                                </strong>
                                {article.author_unit
                                    ? ` (${article.author_unit})`
                                    : ''}
                            </span>
                            {article.submitted_at && (
                                <span>
                                    Diajukan Review:{' '}
                                    <strong>{article.submitted_at}</strong>
                                </span>
                            )}
                        </div>

                        {article.type === 'agenda' &&
                            (article.event_date || article.location) && (
                                <div className="flex flex-wrap gap-4 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-950">
                                    {article.event_date && (
                                        <span className="inline-flex items-center gap-1.5 font-semibold">
                                            <Calendar className="size-4 text-amber-700" />
                                            {article.event_date}
                                        </span>
                                    )}
                                    {article.location && (
                                        <span className="inline-flex items-center gap-1.5 font-semibold">
                                            <MapPin className="size-4 text-amber-700" />
                                            {article.location}
                                        </span>
                                    )}
                                </div>
                            )}

                        {article.cover_image_url && (
                            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                                <img
                                    src={article.cover_image_url}
                                    alt={article.title}
                                    className="max-h-96 w-full object-cover"
                                />
                            </div>
                        )}

                        {article.excerpt && (
                            <div className="rounded-xl border-l-4 border-[#0C6C41] bg-[#F3F5F8] p-4 text-sm text-slate-700 italic">
                                {article.excerpt}
                            </div>
                        )}

                        <K3RichTextViewer
                            content={article.content}
                            className="text-sm leading-relaxed text-slate-800 sm:text-base"
                        />

                        {article.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 border-t border-slate-200 pt-4">
                                {article.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-md bg-[#E9EEF5] px-2.5 py-1 text-xs font-medium text-[#0F2744]"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        {(article.meta_title || article.meta_description) && (
                            <div className="rounded-xl border border-slate-200 bg-[#F3F5F8] p-4 text-xs">
                                <p className="font-bold tracking-wider text-slate-500 uppercase">
                                    Pratinjau Metadata SEO
                                </p>
                                {article.meta_title && (
                                    <p className="mt-1 font-semibold text-[#0F2744]">
                                        {article.meta_title}
                                    </p>
                                )}
                                {article.meta_description && (
                                    <p className="mt-0.5 text-slate-600">
                                        {article.meta_description}
                                    </p>
                                )}
                            </div>
                        )}
                    </article>

                    {/* Right 4 Cols: Sticky Decision & History */}
                    <aside className="space-y-5 lg:col-span-4">
                        {canDecide ? (
                            <div className="sticky top-6 space-y-5 rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                                <div className="border-b border-slate-300/80 pb-3">
                                    <h2 className="font-heading text-base font-extrabold text-[#0F2744]">
                                        Keputusan Reviewer
                                    </h2>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                        Dengan menyetujui naskah ini, artikel
                                        akan{' '}
                                        <strong>
                                            langsung diterbitkan ke publik
                                        </strong>{' '}
                                        dan nama Anda tercatat sebagai
                                        penanggung jawab peninjauan.
                                    </p>
                                </div>

                                {/* Approve & Publish */}
                                <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4">
                                    <div className="grid gap-1.5">
                                        <Label
                                            htmlFor="approve-note"
                                            className="text-xs font-semibold text-[#0F2744]"
                                        >
                                            Catatan Persetujuan (Opsional)
                                        </Label>
                                        <input
                                            id="approve-note"
                                            type="text"
                                            value={approvalNote}
                                            onChange={(e) =>
                                                setApprovalNote(e.target.value)
                                            }
                                            placeholder="Contoh: Layak terbit, informasi akurat."
                                            className="h-10 rounded-lg border border-emerald-200 bg-white px-3 text-xs text-[#0F172A] focus:border-[#0C6C41] focus:ring-2 focus:ring-[#0C6C41]/25 focus:outline-none"
                                        />
                                    </div>
                                    <Button
                                        type="button"
                                        disabled={
                                            approving || revisionForm.processing
                                        }
                                        onClick={handleApprove}
                                        className="min-h-[44px] w-full cursor-pointer bg-[#0C6C41] text-sm font-bold text-slate-100 hover:bg-[#095633]"
                                    >
                                        {approving ? (
                                            <Spinner />
                                        ) : (
                                            <CheckCircle2 className="mr-1.5 size-4" />
                                        )}
                                        Setujui &amp; Terbitkan
                                    </Button>
                                </div>

                                {/* Request Revision */}
                                <form
                                    onSubmit={handleRequestRevision}
                                    className="space-y-3 rounded-xl border border-amber-300 bg-amber-50/80 p-4"
                                >
                                    <div className="flex items-center justify-between">
                                        <Label
                                            htmlFor="revision-notes"
                                            className="text-xs font-bold text-amber-950"
                                        >
                                            Minta Revisi ke Writer *
                                        </Label>
                                        <span className="text-[11px] text-amber-800 tabular-nums">
                                            {
                                                revisionForm.data.review_notes
                                                    .length
                                            }{' '}
                                            / 2000
                                        </span>
                                    </div>

                                    <textarea
                                        id="revision-notes"
                                        required
                                        rows={4}
                                        maxLength={2000}
                                        value={revisionForm.data.review_notes}
                                        onChange={(e) =>
                                            revisionForm.setData(
                                                'review_notes',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Jelaskan bagian yang perlu diperbaiki Writer (minimal 10 karakter)..."
                                        className="w-full rounded-lg border border-amber-300 bg-white p-2.5 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-500/25 focus:outline-none"
                                    />
                                    <InputError
                                        message={
                                            revisionForm.errors.review_notes
                                        }
                                    />

                                    <Button
                                        type="submit"
                                        disabled={
                                            approving || revisionForm.processing
                                        }
                                        variant="outline"
                                        className="min-h-[44px] w-full cursor-pointer border-amber-500 bg-white text-xs font-bold text-amber-900 hover:bg-amber-100"
                                    >
                                        {revisionForm.processing ? (
                                            <Spinner />
                                        ) : (
                                            <RotateCcw className="mr-1.5 size-4" />
                                        )}
                                        Kembalikan untuk Revisi
                                    </Button>
                                </form>
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-slate-300/80 bg-[#E9EEF5] p-5">
                                <h2 className="flex items-center gap-2 font-heading text-base font-extrabold text-[#0F2744]">
                                    <UserCheck className="size-4 text-[#0C6C41]" />
                                    Status &amp; Riwayat Review
                                </h2>
                                <div className="mt-3 space-y-2.5 text-xs text-slate-700">
                                    <div>
                                        <span className="text-slate-500">
                                            Status Saat Ini:
                                        </span>
                                        <div className="mt-1">
                                            <ContentStatusBadge
                                                status={article.status}
                                                label={article.status_label}
                                            />
                                        </div>
                                    </div>

                                    {article.reviewer_name && (
                                        <div>
                                            <span className="text-slate-500">
                                                Peninjau (Reviewer):
                                            </span>
                                            <p className="font-bold text-[#0F2744]">
                                                {article.reviewer_name}
                                            </p>
                                            {article.reviewed_at && (
                                                <p className="text-[11px] text-slate-500">
                                                    {article.reviewed_at}
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {article.review_notes && (
                                        <div>
                                            <span className="text-slate-500">
                                                Catatan Reviewer:
                                            </span>
                                            <p className="mt-1 rounded-xl border border-slate-300 bg-white p-3 whitespace-pre-wrap text-slate-800">
                                                {article.review_notes}
                                            </p>
                                        </div>
                                    )}

                                    {!canDecide &&
                                        isOwnArticle &&
                                        article.status === 'pending_review' && (
                                            <div className="rounded-xl border border-sky-300 bg-sky-50 p-3 text-xs text-sky-900">
                                                <strong>
                                                    Pemeriksaan Silang Aktif:
                                                </strong>{' '}
                                                Anda adalah penulis naskah ini,
                                                sehingga persetujuan terbit
                                                dilakukan oleh Reviewer lain
                                                atau Administrator.
                                            </div>
                                        )}

                                    {canEdit && (
                                        <Button
                                            asChild
                                            className="mt-2 w-full bg-[#0C6C41] text-xs text-slate-100 hover:bg-[#095633]"
                                        >
                                            <Link
                                                href={editArticle(article.id)}
                                            >
                                                <Send className="mr-1.5 size-3.5" />
                                                Perbaiki &amp; Ajukan Ulang
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </>
    );
}

AdminArticleReview.layout = {
    breadcrumbs: [
        { title: 'Redaksi', href: adminArticlesIndex() },
        { title: 'Kelola Artikel & Agenda', href: adminArticlesIndex() },
        { title: 'Tinjau Naskah', href: adminArticlesIndex() },
    ],
};
