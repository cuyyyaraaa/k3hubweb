import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpenCheck,
    CheckCircle2,
    Circle,
    Clock,
    HelpCircle,
    LifeBuoy,
    Mail,
    Search,
    ThumbsDown,
    ThumbsUp,
    X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { FadeInSection } from '@/components/fade-in-section';
import { K3RichTextViewer } from '@/components/k3-rich-text-viewer';
import { faq, hubungiKami } from '@/routes';
import { feedback as bantuanFeedback } from '@/routes/bantuan';

type StepItem = {
    title: string;
    description: string;
};

type GuideItem = {
    id: number;
    category: string;
    title: string;
    slug: string;
    summary: string | null;
    content: string;
    plain_text: string;
    steps: StepItem[];
    estimated_minutes: number;
    helpful_yes: number;
    helpful_no: number;
};

type CategoryStat = {
    name: string;
    count: number;
};

type Props = {
    guides: GuideItem[];
    categories: CategoryStat[];
    initialFilters: {
        q: string;
        category: string;
        guide: string;
    };
};

export default function Bantuan({ guides, categories, initialFilters }: Props) {
    const [searchQuery, setSearchQuery] = useState(initialFilters.q);
    const [selectedCategory, setSelectedCategory] = useState(
        initialFilters.category,
    );
    const [selectedSlug, setSelectedSlug] = useState(initialFilters.guide);
    const [completedSteps, setCompletedSteps] = useState<
        Record<string, number[]>
    >({});
    const [votedGuides, setVotedGuides] = useState<
        Record<number, 'yes' | 'no'>
    >({});

    const filteredGuides = useMemo(() => {
        const needle = searchQuery.trim().toLowerCase();

        return guides.filter((guide) => {
            if (selectedCategory && guide.category !== selectedCategory) {
                return false;
            }
            if (!needle) {
                return true;
            }

            const stepsText = guide.steps
                .map((s) => `${s.title} ${s.description}`)
                .join(' ');
            const haystack =
                `${guide.title} ${guide.summary ?? ''} ${guide.plain_text} ${stepsText}`.toLowerCase();
            return haystack.includes(needle);
        });
    }, [guides, searchQuery, selectedCategory]);

    const activeGuide = useMemo(() => {
        if (filteredGuides.length === 0) {
            return null;
        }
        return (
            filteredGuides.find((g) => g.slug === selectedSlug) ??
            filteredGuides[0]
        );
    }, [filteredGuides, selectedSlug]);

    const selectGuide = (slug: string) => {
        setSelectedSlug(slug);
        if (typeof window !== 'undefined') {
            const url = new URL(window.location.href);
            url.searchParams.set('guide', slug);
            window.history.replaceState({}, '', url.toString());
        }
    };

    const toggleStep = (guideSlug: string, index: number) => {
        setCompletedSteps((prev) => {
            const current = prev[guideSlug] ?? [];
            const next = current.includes(index)
                ? current.filter((i) => i !== index)
                : [...current, index];
            return { ...prev, [guideSlug]: next };
        });
    };

    const handleFeedback = (guide: GuideItem, helpful: boolean) => {
        if (votedGuides[guide.id]) {
            return;
        }
        setVotedGuides((prev) => ({
            ...prev,
            [guide.id]: helpful ? 'yes' : 'no',
        }));
        router.post(
            bantuanFeedback(guide.slug).url,
            { helpful },
            { preserveScroll: true, preserveState: true },
        );
    };

    const activeCompletedList = activeGuide
        ? (completedSteps[activeGuide.slug] ?? [])
        : [];
    const totalSteps = activeGuide?.steps.length ?? 0;
    const progressPercent =
        totalSteps > 0
            ? Math.round((activeCompletedList.length / totalSteps) * 100)
            : 0;

    return (
        <>
            <Head title="Bantuan Penggunaan Sistem — K3 Hub Kemnaker" />

            {/* HERO */}
            <section className="portal-hero relative overflow-hidden py-10 text-slate-100 sm:py-14">
                <FadeInSection
                    as="div"
                    immediate
                    className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
                >
                    <div>
                        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                            <div className="max-w-2xl">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#0C6C41]/25 px-3.5 py-1 text-xs font-bold text-emerald-200">
                                    <LifeBuoy className="size-3.5" /> Pusat
                                    Panduan Interaktif
                                </span>
                                <h1 className="mt-4 font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-slate-100 sm:text-4xl">
                                    Bantuan Penggunaan Sistem K3 Hub
                                </h1>
                                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                                    Ikuti panduan langkah demi langkah untuk
                                    mencari regulasi K3, mengakses rujukan SNI
                                    BSN, beralih ke TemanK3, hingga penggunaan
                                    akun internal.
                                </p>
                            </div>

                            {/* Live Search Input */}
                            <div className="relative w-full lg:w-96">
                                <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-300" />
                                <input
                                    type="search"
                                    aria-label="Cari panduan penggunaan sistem"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Cari panduan atau topik..."
                                    className="h-12 w-full rounded-full border border-white/25 bg-white/95 pr-10 pl-11 text-sm text-[#0F172A] placeholder:text-slate-600 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/40 focus:outline-none"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        aria-label="Bersihkan kata kunci"
                                        onClick={() => setSearchQuery('')}
                                        className="absolute top-1/2 right-3 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-600 hover:bg-slate-200"
                                    >
                                        <X className="size-4" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Category Filter Pills */}
                        <div className="mt-6 flex flex-wrap gap-2">
                            <button
                                type="button"
                                aria-pressed={selectedCategory === ''}
                                onClick={() => setSelectedCategory('')}
                                className={`min-h-[48px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none ${
                                    selectedCategory === ''
                                        ? 'bg-amber-400 text-[#0B1F3A]'
                                        : 'border border-white/20 bg-white/10 text-slate-100 hover:bg-white/20'
                                }`}
                            >
                                Semua Topik ({guides.length})
                            </button>
                            {categories.map((cat) => {
                                const isSelected =
                                    selectedCategory === cat.name;
                                return (
                                    <button
                                        key={cat.name}
                                        type="button"
                                        aria-pressed={isSelected}
                                        onClick={() =>
                                            setSelectedCategory(
                                                isSelected ? '' : cat.name,
                                            )
                                        }
                                        className={`min-h-[48px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none ${
                                            isSelected
                                                ? 'bg-amber-400 text-[#0B1F3A]'
                                                : 'border border-white/20 bg-white/10 text-slate-100 hover:bg-white/20'
                                        }`}
                                    >
                                        {cat.name} ({cat.count})
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </FadeInSection>
            </section>

            {/* MAIN MASTER-DETAIL WORKSPACE */}
            <div className="pb-8">
                <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
                    {filteredGuides.length === 0 ? (
                        <div
                            role="status"
                            className="rounded-3xl border border-[#D6DFE9] bg-white p-12 text-center"
                        >
                            <BookOpenCheck className="mx-auto size-10 text-slate-300" />
                            <h2 className="mt-3 font-heading text-lg font-bold text-[#0F2744]">
                                Panduan tidak ditemukan
                            </h2>
                            <p className="mt-1 text-sm text-slate-600">
                                Belum ada panduan yang cocok dengan pencarian
                                atau kategori yang dipilih.
                            </p>
                            <div className="mt-5 flex flex-wrap justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery('');
                                        setSelectedCategory('');
                                    }}
                                    className="inline-flex min-h-[48px] cursor-pointer items-center rounded-full bg-[#0F2744] px-5 py-2 text-xs font-bold text-slate-100 hover:bg-[#0C6C41]"
                                >
                                    Reset Filter
                                </button>
                                <Link
                                    href={hubungiKami()}
                                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-[#D6DFE9] bg-[#E9EEF5] px-5 py-2 text-xs font-bold text-[#0F2744] hover:border-[#0C6C41]"
                                >
                                    <Mail className="size-3.5" />
                                    Tanyakan Langsung
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="grid gap-6 lg:grid-cols-12">
                            {/* Left 4 Cols: Guide List */}
                            <aside
                                aria-label="Daftar panduan penggunaan sistem"
                                className="space-y-3 lg:col-span-4"
                            >
                                <div className="flex items-center justify-between px-1">
                                    <h2 className="text-xs font-bold text-slate-600">
                                        Daftar Panduan ({filteredGuides.length})
                                    </h2>
                                </div>

                                <div className="space-y-2.5">
                                    {filteredGuides.map((guide) => {
                                        const isActive =
                                            activeGuide?.id === guide.id;
                                        return (
                                            <button
                                                key={guide.id}
                                                type="button"
                                                aria-pressed={isActive}
                                                onClick={() =>
                                                    selectGuide(guide.slug)
                                                }
                                                className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition focus-visible:ring-2 focus-visible:ring-[#0C6C41] focus-visible:outline-none ${
                                                    isActive
                                                        ? 'border-[#0C6C41] bg-white shadow-sm ring-1 ring-[#0C6C41]/25'
                                                        : 'border-[#D6DFE9] bg-white/80 hover:border-[#0F2744]/40 hover:bg-white'
                                                }`}
                                            >
                                                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                                                    <span className="text-[#0C6C41]">
                                                        {guide.category}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 text-slate-600">
                                                        <Clock className="size-3" />
                                                        {
                                                            guide.estimated_minutes
                                                        }{' '}
                                                        mnt
                                                    </span>
                                                </div>
                                                <p className="mt-1.5 font-heading text-sm font-bold text-[#0B1F3A]">
                                                    {guide.title}
                                                </p>
                                                {guide.steps.length > 0 && (
                                                    <p className="mt-1 text-xs text-slate-600">
                                                        {guide.steps.length}{' '}
                                                        langkah praktis
                                                    </p>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </aside>

                            {/* Right 8 Cols: Active Guide Reader */}
                            {activeGuide && (
                                <article className="rounded-3xl border border-[#D6DFE9] bg-white p-6 shadow-2xs sm:p-8 lg:col-span-8">
                                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6DFE9] pb-5">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="rounded-full bg-[#0C6C41]/12 px-3 py-1 text-xs font-bold text-[#0C6C41]">
                                                    {activeGuide.category}
                                                </span>
                                                <span className="inline-flex items-center gap-1 rounded-full bg-[#E9EEF5] px-3 py-1 text-xs font-semibold text-[#0F2744]">
                                                    <Clock className="size-3" />
                                                    Estimasi{' '}
                                                    {
                                                        activeGuide.estimated_minutes
                                                    }{' '}
                                                    menit
                                                </span>
                                            </div>
                                            <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0B1F3A]">
                                                {activeGuide.title}
                                            </h2>
                                            {activeGuide.summary && (
                                                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                                    {activeGuide.summary}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Interactive Step-by-Step Checklist */}
                                    {activeGuide.steps.length > 0 && (
                                        <div className="mt-6 rounded-2xl border border-[#D6DFE9] bg-[#F3F5F8] p-5">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <h3 className="font-heading text-sm font-extrabold text-[#0B1F3A]">
                                                    Langkah-Langkah Praktis
                                                    (Klik untuk menandai
                                                    selesai)
                                                </h3>
                                                <span className="text-xs font-bold text-[#0C6C41] tabular-nums">
                                                    {activeCompletedList.length}{' '}
                                                    dari {totalSteps} langkah
                                                    selesai
                                                </span>
                                            </div>

                                            {/* Progress bar */}
                                            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#D6DFE9]">
                                                <div
                                                    className="h-full rounded-full bg-[#0C6C41] transition-all duration-300"
                                                    style={{
                                                        width: `${progressPercent}%`,
                                                    }}
                                                />
                                            </div>

                                            <ol className="mt-4 space-y-2.5">
                                                {activeGuide.steps.map(
                                                    (step, index) => {
                                                        const isDone =
                                                            activeCompletedList.includes(
                                                                index,
                                                            );
                                                        return (
                                                            <li key={index}>
                                                                <button
                                                                    type="button"
                                                                    aria-pressed={
                                                                        isDone
                                                                    }
                                                                    onClick={() =>
                                                                        toggleStep(
                                                                            activeGuide.slug,
                                                                            index,
                                                                        )
                                                                    }
                                                                    className={`flex min-h-[48px] w-full cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition focus-visible:ring-2 focus-visible:ring-[#0C6C41] focus-visible:outline-none ${
                                                                        isDone
                                                                            ? 'border-[#0C6C41]/40 bg-emerald-50/70'
                                                                            : 'border-[#D6DFE9] bg-white hover:border-[#0F2744]/40'
                                                                    }`}
                                                                >
                                                                    <span className="mt-0.5 shrink-0">
                                                                        {isDone ? (
                                                                            <CheckCircle2 className="size-5 text-[#0C6C41]" />
                                                                        ) : (
                                                                            <Circle className="size-5 text-slate-300" />
                                                                        )}
                                                                    </span>
                                                                    <div className="min-w-0 flex-1">
                                                                        <p
                                                                            className={`text-sm font-bold ${
                                                                                isDone
                                                                                    ? 'text-[#0C6C41] line-through'
                                                                                    : 'text-[#0B1F3A]'
                                                                            }`}
                                                                        >
                                                                            {index +
                                                                                1}
                                                                            .{' '}
                                                                            {
                                                                                step.title
                                                                            }
                                                                        </p>
                                                                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                                                                            {
                                                                                step.description
                                                                            }
                                                                        </p>
                                                                    </div>
                                                                </button>
                                                            </li>
                                                        );
                                                    },
                                                )}
                                            </ol>
                                        </div>
                                    )}

                                    {/* Rich Detail Explanation */}
                                    <div className="mt-6">
                                        <h3 className="mb-3 font-heading text-sm font-extrabold text-slate-600">
                                            Penjelasan Lengkap
                                        </h3>
                                        <K3RichTextViewer
                                            content={activeGuide.content}
                                            className="text-sm leading-relaxed text-slate-700"
                                        />
                                    </div>

                                    {/* Interactive Feedback Footer */}
                                    <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#D6DFE9] pt-5 sm:flex-row sm:items-center">
                                        <div>
                                            <p className="text-sm font-bold text-[#0B1F3A]">
                                                Apakah panduan ini membantu?
                                            </p>
                                            <p className="text-xs text-slate-600">
                                                Masukan Anda membantu kami
                                                menyempurnakan dokumentasi K3
                                                Hub.
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2.5">
                                            <button
                                                type="button"
                                                disabled={Boolean(
                                                    votedGuides[activeGuide.id],
                                                )}
                                                onClick={() =>
                                                    handleFeedback(
                                                        activeGuide,
                                                        true,
                                                    )
                                                }
                                                className={`inline-flex min-h-[48px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition focus-visible:ring-2 focus-visible:ring-[#0C6C41] focus-visible:outline-none disabled:cursor-default ${
                                                    votedGuides[
                                                        activeGuide.id
                                                    ] === 'yes'
                                                        ? 'border-[#0C6C41] bg-[#0C6C41] text-white'
                                                        : 'border-[#D6DFE9] bg-[#F3F5F8] text-[#0F2744] hover:border-[#0C6C41] hover:text-[#0C6C41]'
                                                }`}
                                            >
                                                <ThumbsUp className="size-3.5" />
                                                Ya (
                                                {activeGuide.helpful_yes +
                                                    (votedGuides[
                                                        activeGuide.id
                                                    ] === 'yes'
                                                        ? 1
                                                        : 0)}
                                                )
                                            </button>

                                            <button
                                                type="button"
                                                disabled={Boolean(
                                                    votedGuides[activeGuide.id],
                                                )}
                                                onClick={() =>
                                                    handleFeedback(
                                                        activeGuide,
                                                        false,
                                                    )
                                                }
                                                className={`inline-flex min-h-[48px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition focus-visible:ring-2 focus-visible:ring-[#0C6C41] focus-visible:outline-none disabled:cursor-default ${
                                                    votedGuides[
                                                        activeGuide.id
                                                    ] === 'no'
                                                        ? 'border-amber-600 bg-amber-600 text-white'
                                                        : 'border-[#D6DFE9] bg-[#F3F5F8] text-slate-700 hover:border-amber-600 hover:text-amber-700'
                                                }`}
                                            >
                                                <ThumbsDown className="size-3.5" />
                                                Belum (
                                                {activeGuide.helpful_no +
                                                    (votedGuides[
                                                        activeGuide.id
                                                    ] === 'no'
                                                        ? 1
                                                        : 0)}
                                                )
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            )}
                        </div>
                    )}

                    {/* Bottom CTA Strip */}
                    <div className="portal-hero mt-10 flex flex-col justify-between gap-4 rounded-3xl border border-[#D6DFE9] p-6 text-slate-100 sm:flex-row sm:items-center sm:p-8">
                        <div>
                            <h2 className="font-heading text-lg font-extrabold">
                                Masih memerlukan bantuan lebih lanjut?
                            </h2>
                            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                                Lihat daftar pertanyaan umum (FAQ) atau kirim
                                pesan langsung ke tim pengelola Kemnaker.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href={faq()}
                                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-slate-100 transition hover:bg-white/20"
                            >
                                <HelpCircle className="size-4" /> Buka FAQ
                            </Link>
                            <Link
                                href={hubungiKami()}
                                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0B2A52] transition hover:bg-[#EAF3FB]"
                            >
                                Hubungi Kami <ArrowRight className="size-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
