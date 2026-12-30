import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Construction,
    Mail,
    type LucideIcon,
} from 'lucide-react';
import { FadeInSection } from '@/components/fade-in-section';
import { home, hubungiKami } from '@/routes';

type ActionLink = {
    label: string;
    href: string;
};

type UnderDevelopmentNoticeProps = {
    headTitle: string;
    breadcrumbGroup: string;
    breadcrumbCurrent: string;
    eyebrow: string;
    title: string;
    description: string;
    plannedItems: string[];
    primaryAction: ActionLink;
    secondaryAction?: ActionLink;
    icon: LucideIcon;
};

export function UnderDevelopmentNotice({
    headTitle,
    breadcrumbGroup,
    breadcrumbCurrent,
    eyebrow,
    title,
    description,
    plannedItems,
    primaryAction,
    secondaryAction,
    icon: Icon,
}: UnderDevelopmentNoticeProps) {
    return (
        <>
            <Head title={headTitle} />

            {/* Compact Institutional Navy Masthead */}
            <section className="portal-hero py-10 text-slate-100 sm:py-14">
                <FadeInSection
                    as="div"
                    immediate
                    className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
                >
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-3 flex flex-wrap items-center gap-2 text-xs text-slate-300"
                    >
                        <Link href={home()} className="hover:text-amber-300">
                            Beranda
                        </Link>
                        <span className="text-white/30">/</span>
                        <span>{breadcrumbGroup}</span>
                        <span className="text-white/30">/</span>
                        <span className="font-semibold text-amber-300">
                            {breadcrumbCurrent}
                        </span>
                    </nav>

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#0C6C41]/25 px-3 py-1 text-xs font-bold text-emerald-200">
                            <Icon className="size-3.5" />
                            {eyebrow}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-200">
                            <Construction className="size-3.5" />
                            Dalam Pengembangan
                        </span>
                    </div>

                    <h1 className="mt-3 font-heading text-2xl font-extrabold sm:text-4xl">
                        {title}
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                        {description}
                    </p>
                </FadeInSection>
            </section>

            {/* Honest Under-Development Card */}
            <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
                <FadeInSection
                    as="section"
                    immediate
                    className="rounded-3xl border border-[#D6DFE9] bg-white p-6 shadow-xs sm:p-10"
                >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-amber-300/70 bg-amber-50 text-amber-700">
                            <Construction className="size-7" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <span className="inline-block rounded-md bg-amber-500/15 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                                Pemberitahuan Status Fitur
                            </span>
                            <h2 className="mt-2 font-heading text-xl font-extrabold text-[#0B1F3A] sm:text-2xl">
                                Halaman Ini Masih dalam Tahap Pengembangan
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                Modul dan basis data untuk{' '}
                                <strong className="text-[#0F2744]">
                                    {title}
                                </strong>{' '}
                                sedang dalam proses penyusunan dan integrasi
                                oleh pengelola portal. Silakan akses menu
                                lainnya yang sudah tersedia atau hubungi kami
                                jika memerlukan informasi lebih lanjut.
                            </p>

                            {plannedItems.length > 0 && (
                                <div className="mt-6 rounded-2xl border border-[#D6DFE9] bg-[#F3F5F8] p-5">
                                    <h3 className="text-xs font-bold text-[#0F2744]">
                                        Cakupan yang Sedang Disiapkan
                                    </h3>
                                    <ul className="mt-3 grid gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
                                        {plannedItems.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2"
                                            >
                                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0C6C41]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="mt-7 flex flex-wrap gap-3">
                                <Link
                                    href={primaryAction.href}
                                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full bg-[#0C6C41] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#095633]"
                                >
                                    {primaryAction.label}
                                    <ArrowRight className="size-3.5" />
                                </Link>

                                {secondaryAction && (
                                    <Link
                                        href={secondaryAction.href}
                                        className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-[#D6DFE9] bg-[#E9EEF5] px-5 py-2.5 text-xs font-bold text-[#0F2744] transition hover:border-[#0C6C41]"
                                    >
                                        {secondaryAction.label}
                                    </Link>
                                )}

                                <Link
                                    href={hubungiKami()}
                                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-[#D6DFE9] bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition hover:border-[#0F2744] hover:text-[#0F2744]"
                                >
                                    <Mail className="size-3.5" />
                                    Hubungi Kami
                                </Link>
                            </div>
                        </div>
                    </div>
                </FadeInSection>
            </div>
        </>
    );
}
