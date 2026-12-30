import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowLeft,
    Bookmark,
    BookmarkCheck,
    ExternalLink,
    Eye,
    FileCheck2,
    FileText,
    Lock,
    LogIn,
} from 'lucide-react';
import { K3RichTextViewer } from '@/components/k3-rich-text-viewer';
import { Button } from '@/components/ui/button';
import { login, register } from '@/routes';
import { toggle as favoriteToggle } from '@/routes/member/favorites';
import type { Auth } from '@/types';

type CatalogMeta = {
    key: string;
    title: string;
    short_label: string;
    back_label: string;
    index_url: string;
};

type DocumentDetail = {
    id: number;
    catalog_key: string;
    title: string;
    slug: string;
    stream_url: string;
    document_number: string | null;
    type_label: string;
    short_label: string;
    year: number | null;
    legal_status: string;
    legal_status_label: string;
    legal_note: string | null;
    abstract: string | null;
    has_file: boolean;
    file_size_label: string | null;
    external_url: string | null;
    is_external: boolean;
    is_internal_only: boolean;
    can_access_file: boolean;
    view_count: number;
    download_count: number;
    published_at: string | null;
    meta_title: string;
    meta_description: string;
    category: {
        name: string;
        slug: string;
        parent: { name: string; slug: string } | null;
    };
    tags: { name: string; slug: string }[];
    replaced_by: {
        title: string;
        slug: string;
        detail_url: string;
        document_number: string | null;
    } | null;
    replacements: {
        title: string;
        slug: string;
        detail_url: string;
        document_number: string | null;
    }[];
};

type RelatedDoc = {
    id: number;
    title: string;
    slug: string;
    detail_url: string;
    document_number: string | null;
    type_label: string;
    year: number | null;
    legal_status: string;
    legal_status_label: string;
    is_internal_only: boolean;
};

type Props = {
    catalog: CatalogMeta;
    document: DocumentDetail;
    isFavorited: boolean;
    relatedDocuments: RelatedDoc[];
};

export default function K3DocumentCatalogShow({
    catalog,
    document: doc,
    isFavorited,
    relatedDocuments,
}: Props) {
    const { auth } = usePage<{ auth: Auth }>().props;
    const user = auth.user;

    const handleToggleFavorite = () => {
        router.post(
            favoriteToggle({ type: doc.catalog_key, slug: doc.slug }).url,
            {},
            { preserveScroll: true },
        );
    };

    return (
        <>
            <Head title={doc.meta_title} />

            {/* Deep Navy Breadcrumb Masthead */}
            <section className="portal-hero text-slate-200">
                <div className="border-t border-white/10">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs sm:px-6 lg:px-8">
                        <Link
                            href={catalog.index_url}
                            className="inline-flex items-center gap-1.5 font-semibold text-amber-300 transition hover:text-amber-200"
                        >
                            <ArrowLeft className="size-3.5" />{' '}
                            {catalog.back_label}
                        </Link>
                        <span className="text-white/30">/</span>
                        {doc.category.parent && (
                            <>
                                <span className="text-slate-300">
                                    {doc.category.parent.name}
                                </span>
                                <span className="text-white/30">/</span>
                            </>
                        )}
                        <span className="truncate font-semibold text-slate-100">
                            {doc.category.name}
                        </span>
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Left 8 Columns: Main Detail */}
                    <div className="space-y-6 lg:col-span-8">
                        {(doc.legal_status !== 'berlaku' ||
                            doc.replaced_by) && (
                            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
                                <div className="flex items-start gap-3">
                                    <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-700" />
                                    <div className="space-y-1.5">
                                        <h2 className="font-heading text-sm font-bold">
                                            Status Dokumen:{' '}
                                            {doc.legal_status_label}
                                        </h2>
                                        {doc.legal_note && (
                                            <p className="text-sm">
                                                {doc.legal_note}
                                            </p>
                                        )}
                                        {doc.replaced_by && (
                                            <div className="pt-1">
                                                <span className="text-xs font-medium text-amber-800">
                                                    Dokumen pengganti
                                                    terbaru:{' '}
                                                </span>
                                                <Link
                                                    href={
                                                        doc.replaced_by
                                                            .detail_url
                                                    }
                                                    className="inline-flex items-center gap-1 text-sm font-bold text-[#0F2744] underline hover:text-[#0C6C41]"
                                                >
                                                    {doc.replaced_by
                                                        .document_number
                                                        ? `${doc.replaced_by.document_number} — `
                                                        : ''}
                                                    {doc.replaced_by.title}
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        <article className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-md bg-[#0F2744] px-2.5 py-1 text-xs font-bold text-slate-100">
                                    {doc.short_label}
                                </span>
                                <span
                                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                                        doc.legal_status === 'berlaku'
                                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                            : doc.legal_status === 'dicabut'
                                              ? 'border-red-200 bg-red-50 text-red-800'
                                              : 'border-amber-200 bg-amber-50 text-amber-800'
                                    }`}
                                >
                                    {doc.legal_status_label}
                                </span>
                                {doc.is_internal_only && (
                                    <span className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">
                                        <Lock className="size-3.5" /> Dokumen
                                        Internal Terbatas
                                    </span>
                                )}
                            </div>

                            {doc.document_number && (
                                <p className="mt-4 text-sm font-bold text-[#0C6C41]">
                                    {doc.document_number}
                                </p>
                            )}
                            <h1 className="mt-1.5 font-heading text-2xl leading-snug font-extrabold text-[#0F2744] sm:text-3xl">
                                {doc.title}
                            </h1>

                            <dl className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-[#F3F5F8] p-4 text-sm sm:grid-cols-2">
                                <div>
                                    <dt className="text-xs text-slate-600">
                                        Bidang / Kategori
                                    </dt>
                                    <dd className="font-semibold text-[#0F2744]">
                                        {doc.category.name}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-xs text-slate-600">
                                        Tahun Terbit
                                    </dt>
                                    <dd className="font-semibold text-[#0F2744]">
                                        {doc.year ?? '-'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-xs text-slate-600">
                                        Dipublikasikan di K3 Hub
                                    </dt>
                                    <dd className="font-medium text-slate-700">
                                        {doc.published_at ?? '-'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-xs text-slate-600">
                                        Statistik Akses
                                    </dt>
                                    <dd className="font-medium text-slate-700">
                                        {doc.view_count} dilihat &bull;{' '}
                                        {doc.download_count} dibuka
                                    </dd>
                                </div>
                            </dl>

                            {doc.abstract && (
                                <div className="mt-6">
                                    <h2 className="font-heading text-sm font-bold text-slate-600">
                                        Abstrak / Ringkasan Pokok Materi
                                    </h2>
                                    <K3RichTextViewer
                                        content={doc.abstract}
                                        className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base"
                                    />
                                </div>
                            )}

                            {doc.tags.length > 0 && (
                                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-5">
                                    {doc.tags.map((tag) => (
                                        <Link
                                            key={tag.slug}
                                            href={`${catalog.index_url}?tag=${tag.slug}`}
                                            className="rounded-lg bg-[#E9EEF5] px-2.5 py-1 text-xs font-medium text-[#0F2744] hover:bg-slate-300/70"
                                        >
                                            #{tag.name}
                                        </Link>
                                    ))}
                                </div>
                            )}

                            {doc.replacements.length > 0 && (
                                <div className="mt-6 rounded-xl border border-slate-200 bg-[#F3F5F8] p-4">
                                    <h3 className="text-xs font-bold text-slate-600">
                                        Menggantikan / Mencabut Dokumen
                                        Sebelumnya
                                    </h3>
                                    <ul className="mt-2 space-y-1.5 text-sm">
                                        {doc.replacements.map((prev) => (
                                            <li key={prev.slug}>
                                                <Link
                                                    href={prev.detail_url}
                                                    className="font-medium text-[#0F2744] hover:text-[#0C6C41] hover:underline"
                                                >
                                                    &bull;{' '}
                                                    {prev.document_number
                                                        ? `${prev.document_number} — `
                                                        : ''}
                                                    {prev.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </article>
                    </div>

                    {/* Right 4 Columns: Document Actions & Gatekeeper */}
                    <aside className="space-y-5 lg:col-span-4">
                        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                            <h2 className="flex items-center gap-2 font-heading text-base font-bold text-[#0F2744]">
                                <FileText className="size-5 text-[#0C6C41]" />{' '}
                                Akses Berkas {doc.short_label}
                            </h2>

                            {doc.is_external && doc.external_url ? (
                                <div className="mt-4 space-y-4">
                                    <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-4 text-xs leading-relaxed text-sky-900">
                                        Dokumen SNI resmi berhak cipta Badan
                                        Standardisasi Nasional (BSN). K3 Hub
                                        menyediakan metadata dan tautan langsung
                                        menuju portal resmi BSN tanpa
                                        mendistribusikan ulang salinan PDF.
                                    </div>
                                    <Button
                                        asChild
                                        className="min-h-[48px] w-full bg-[#0F2744] text-slate-100 hover:bg-[#1A365D]"
                                    >
                                        <a
                                            href={doc.external_url}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            Buka di Portal Resmi BSN{' '}
                                            <ExternalLink className="ml-2 size-4" />
                                        </a>
                                    </Button>
                                </div>
                            ) : doc.has_file ? (
                                doc.can_access_file ? (
                                    <div className="mt-4 space-y-4">
                                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-900">
                                            Berkas PDF siap dibuka secara
                                            langsung di tab baru (pratinjau
                                            inline dengan opsi unduh browser).
                                            {doc.file_size_label && (
                                                <span className="mt-1 block font-semibold">
                                                    Ukuran berkas:{' '}
                                                    {doc.file_size_label}
                                                </span>
                                            )}
                                        </div>
                                        <Button
                                            asChild
                                            className="min-h-[48px] w-full bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                                        >
                                            <a
                                                href={doc.stream_url}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                <Eye className="mr-2 size-4" />{' '}
                                                Buka / Pratinjau PDF
                                            </a>
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="mt-4 space-y-4">
                                        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                                            <div className="flex items-center gap-1.5 font-bold">
                                                <Lock className="size-4 text-amber-700" />{' '}
                                                Akses Terbatas Pegawai
                                                Terverifikasi
                                            </div>
                                            <p className="mt-1.5">
                                                {user
                                                    ? 'Akun Anda belum berstatus Aktif sehingga berkas internal ini belum dapat dibuka.'
                                                    : 'Berkas internal ini hanya dapat dibuka oleh Pegawai Direktorat atau Penguji K3 yang telah disetujui Admin.'}
                                            </p>
                                        </div>
                                        {user ? (
                                            <Button
                                                asChild
                                                className="min-h-[48px] w-full bg-[#0F2744] text-slate-100"
                                            >
                                                <Link href="/status-akun">
                                                    Lihat Status Akun Anda
                                                </Link>
                                            </Button>
                                        ) : (
                                            <div className="grid gap-2">
                                                <Button
                                                    asChild
                                                    className="min-h-[48px] w-full bg-[#0F2744] text-slate-100 hover:bg-[#1A365D]"
                                                >
                                                    <Link href={login()}>
                                                        <LogIn className="mr-2 size-4" />{' '}
                                                        Masuk Akun Pegawai
                                                    </Link>
                                                </Button>
                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    className="min-h-[48px] w-full border-slate-300 bg-[#F3F5F8]"
                                                >
                                                    <Link href={register()}>
                                                        Daftar Pegawai
                                                    </Link>
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                )
                            ) : (
                                <p className="mt-3 text-xs text-slate-600">
                                    Berkas lampiran PDF belum diunggah untuk
                                    dokumen ini.
                                </p>
                            )}

                            {user?.is_approved && (
                                <div className="mt-4 border-t border-slate-200 pt-4">
                                    <Button
                                        type="button"
                                        onClick={handleToggleFavorite}
                                        variant={
                                            isFavorited
                                                ? 'secondary'
                                                : 'outline'
                                        }
                                        className="min-h-[48px] w-full cursor-pointer border-slate-300 bg-[#F3F5F8] text-[#0F2744]"
                                    >
                                        {isFavorited ? (
                                            <>
                                                <BookmarkCheck className="mr-2 size-4 text-[#0C6C41]" />{' '}
                                                Tersimpan di Favorit
                                            </>
                                        ) : (
                                            <>
                                                <Bookmark className="mr-2 size-4" />{' '}
                                                Simpan ke Favorit
                                            </>
                                        )}
                                    </Button>
                                </div>
                            )}
                        </div>

                        {relatedDocuments.length > 0 && (
                            <div className="rounded-2xl border border-slate-200/90 bg-white p-5">
                                <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-[#0F2744]">
                                    <FileCheck2 className="size-4 text-[#0C6C41]" />{' '}
                                    {catalog.short_label} Bidang Terkait
                                </h3>
                                <div className="mt-3 space-y-2.5">
                                    {relatedDocuments.map((rel) => (
                                        <Link
                                            key={rel.id}
                                            href={rel.detail_url}
                                            className="block rounded-xl border border-slate-200/80 bg-[#F3F5F8] p-3 transition hover:border-[#0C6C41]/50"
                                        >
                                            <div className="flex items-center justify-between text-xs font-semibold text-[#0C6C41]">
                                                <span>{rel.type_label}</span>
                                                <span>{rel.year}</span>
                                            </div>
                                            <p className="mt-1 line-clamp-2 text-xs font-bold text-[#0F2744]">
                                                {rel.title}
                                            </p>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </>
    );
}
