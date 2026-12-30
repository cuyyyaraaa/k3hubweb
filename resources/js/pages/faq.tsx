import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowRight,
    HelpCircle,
    LifeBuoy,
    Mail,
    Search,
    X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { FadeInSection } from '@/components/fade-in-section';
import {
    FaqAccordionItem,
    type FaqItemData,
} from '@/components/faq-accordion-item';
import { bantuan, hubungiKami } from '@/routes';
import { feedback as faqFeedback } from '@/routes/faq';

type FaqItem = FaqItemData;

type CategoryStat = {
    name: string;
    count: number;
};

type Props = {
    faqs: FaqItem[];
    categories: CategoryStat[];
    initialFilters: {
        q: string;
        category: string;
    };
};

export default function Faq({ faqs, categories, initialFilters }: Props) {
    const [searchQuery, setSearchQuery] = useState(initialFilters.q);
    const [selectedCategory, setSelectedCategory] = useState(
        initialFilters.category,
    );
    const [openIds, setOpenIds] = useState<number[]>(() =>
        faqs.length > 0 ? [faqs[0].id] : [],
    );
    const [votedFaqs, setVotedFaqs] = useState<Record<number, 'yes' | 'no'>>(
        {},
    );

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }
        const match = /^#faq-(\d+)$/.exec(window.location.hash);
        if (!match) {
            return;
        }
        const targetId = Number(match[1]);
        if (faqs.some((f) => f.id === targetId)) {
            setOpenIds((prev) =>
                prev.includes(targetId) ? prev : [...prev, targetId],
            );
            window.setTimeout(() => {
                document
                    .getElementById(`faq-item-${targetId}`)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 120);
        }
    }, [faqs]);

    const filteredFaqs = useMemo(() => {
        const needle = searchQuery.trim().toLowerCase();

        return faqs.filter((item) => {
            if (selectedCategory && item.category !== selectedCategory) {
                return false;
            }
            if (!needle) {
                return true;
            }
            return `${item.question} ${item.plain_text}`
                .toLowerCase()
                .includes(needle);
        });
    }, [faqs, searchQuery, selectedCategory]);

    const allFilteredOpen =
        filteredFaqs.length > 0 &&
        filteredFaqs.every((f) => openIds.includes(f.id));

    const toggleItem = (id: number) => {
        setOpenIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        );
    };

    const toggleAll = () => {
        if (allFilteredOpen) {
            const filteredSet = new Set(filteredFaqs.map((f) => f.id));
            setOpenIds((prev) => prev.filter((id) => !filteredSet.has(id)));
        } else {
            const next = new Set(openIds);
            filteredFaqs.forEach((f) => next.add(f.id));
            setOpenIds(Array.from(next));
        }
    };

    const handleCopyLink = (id: number) => {
        if (typeof window === 'undefined') {
            return;
        }
        const shareUrl = `${window.location.origin}${window.location.pathname}#faq-${id}`;
        void navigator.clipboard?.writeText(shareUrl);
        toast.success('Tautan pertanyaan disalin ke papan klip.');
    };

    const handleFeedback = (item: FaqItem, helpful: boolean) => {
        if (votedFaqs[item.id]) {
            return;
        }
        setVotedFaqs((prev) => ({
            ...prev,
            [item.id]: helpful ? 'yes' : 'no',
        }));
        router.post(
            faqFeedback(item.id).url,
            { helpful },
            { preserveScroll: true, preserveState: true },
        );
    };

    return (
        <>
            <Head title="FAQ — Pertanyaan yang Sering Diajukan" />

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
                                    <HelpCircle className="size-3.5" /> Tanya
                                    Jawab Resmi
                                </span>
                                <h1 className="mt-4 font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-slate-100 sm:text-4xl">
                                    Pertanyaan yang Sering Diajukan (FAQ)
                                </h1>
                                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                                    Temukan jawaban cepat mengenai portal K3 Hub
                                    Kementerian Ketenagakerjaan, regulasi K3,
                                    rujukan SNI BSN, dan integrasi TemanK3.
                                </p>
                            </div>

                            <div className="relative w-full lg:w-96">
                                <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-300" />
                                <input
                                    type="search"
                                    aria-label="Cari pertanyaan atau jawaban FAQ"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Ketik kata kunci pertanyaan..."
                                    className="h-12 w-full rounded-full border border-white/25 bg-white/95 pr-10 pl-11 text-sm text-[#0F172A] placeholder:text-slate-600 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/40 focus:outline-none"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        aria-label="Hapus pencarian FAQ"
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
                                Semua Kategori ({faqs.length})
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

            {/* MAIN CONTENT */}
            <div className="pb-8">
                <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:px-8">
                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                        <p className="text-xs font-semibold text-slate-600">
                            Menampilkan{' '}
                            <strong className="text-[#0F2744]">
                                {filteredFaqs.length}
                            </strong>{' '}
                            pertanyaan
                            {selectedCategory
                                ? ` pada ${selectedCategory}`
                                : ''}
                        </p>

                        {filteredFaqs.length > 0 && (
                            <button
                                type="button"
                                onClick={toggleAll}
                                className="min-h-[48px] cursor-pointer rounded-full border border-[#D6DFE9] bg-white px-4 py-1.5 text-xs font-bold text-[#0F2744] transition hover:border-[#0C6C41] hover:text-[#0C6C41] focus-visible:ring-2 focus-visible:ring-[#0C6C41] focus-visible:outline-none"
                            >
                                {allFilteredOpen ? 'Tutup Semua' : 'Buka Semua'}
                            </button>
                        )}
                    </div>

                    {filteredFaqs.length === 0 ? (
                        <div
                            role="status"
                            className="animate-in rounded-3xl border border-[#D6DFE9] bg-white p-12 text-center duration-200 fade-in-0 zoom-in-95 motion-reduce:animate-none"
                        >
                            <HelpCircle className="mx-auto size-10 text-slate-300" />
                            <h2 className="mt-3 font-heading text-lg font-bold text-[#0F2744]">
                                Pertanyaan tidak ditemukan
                            </h2>
                            <p className="mt-1 text-sm text-slate-600">
                                Tidak ada FAQ yang cocok dengan kata kunci atau
                                kategori yang dipilih.
                            </p>
                            <div className="mt-5 flex flex-wrap justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery('');
                                        setSelectedCategory('');
                                    }}
                                    className="inline-flex min-h-[48px] cursor-pointer items-center rounded-full bg-[#0F2744] px-5 py-2 text-xs font-bold text-slate-100 transition-colors hover:bg-[#0C6C41]"
                                >
                                    Tampilkan Semua FAQ
                                </button>
                                <Link
                                    href={hubungiKami()}
                                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-[#D6DFE9] bg-[#E9EEF5] px-5 py-2 text-xs font-bold text-[#0F2744] transition-colors hover:border-[#0C6C41]"
                                >
                                    <Mail className="size-3.5" />
                                    Ajukan Pertanyaan
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredFaqs.map((item) => (
                                <FaqAccordionItem
                                    key={item.id}
                                    item={item}
                                    isOpen={openIds.includes(item.id)}
                                    vote={votedFaqs[item.id]}
                                    onToggle={toggleItem}
                                    onFeedback={handleFeedback}
                                    onCopyLink={handleCopyLink}
                                />
                            ))}
                        </div>
                    )}

                    {/* Bottom Help Strip */}
                    <div className="portal-hero mt-10 flex flex-col justify-between gap-4 rounded-3xl border border-[#D6DFE9] p-6 text-slate-100 sm:flex-row sm:items-center sm:p-8">
                        <div>
                            <h2 className="font-heading text-lg font-extrabold">
                                Jawaban yang Anda cari belum tersedia?
                            </h2>
                            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                                Baca panduan langkah penggunaan sistem atau
                                kirim pertanyaan langsung ke tim Kemnaker.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href={bantuan()}
                                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-slate-100 transition hover:bg-white/20"
                            >
                                <LifeBuoy className="size-4" /> Panduan Sistem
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
