import { usePage } from '@inertiajs/react';
import {
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    Instagram,
    X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { K3HubShared } from '@/types';

const SESSION_DISMISSED_KEY = 'k3hub_ig_popup_dismissed';

export function InstagramWelcomePopup() {
    const { k3hub } = usePage<{ k3hub: K3HubShared }>().props;
    const posts = k3hub.instagramPosts ?? [];

    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const trackRef = useRef<HTMLDivElement>(null);
    const dragStartXRef = useRef<number | null>(null);

    useEffect(() => {
        if (posts.length === 0) {
            return;
        }

        try {
            if (!window.sessionStorage.getItem(SESSION_DISMISSED_KEY)) {
                setOpen(true);
            }
        } catch {
            setOpen(true);
        }
    }, [posts.length]);

    const closePopup = useCallback(() => {
        setOpen(false);
        try {
            window.sessionStorage.setItem(SESSION_DISMISSED_KEY, '1');
        } catch {
            // Ignore storage errors in restricted contexts
        }
    }, []);

    const goToSlide = useCallback(
        (index: number) => {
            if (posts.length === 0) {
                return;
            }
            const clamped = Math.max(0, Math.min(index, posts.length - 1));
            setActiveIndex(clamped);

            const track = trackRef.current;
            if (track) {
                track.scrollTo({
                    left: clamped * track.clientWidth,
                    behavior: 'smooth',
                });
            }
        },
        [posts.length],
    );

    useEffect(() => {
        if (!open) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closePopup();
            } else if (event.key === 'ArrowRight') {
                goToSlide(activeIndex + 1);
            } else if (event.key === 'ArrowLeft') {
                goToSlide(activeIndex - 1);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, activeIndex, closePopup, goToSlide]);

    const handleScroll = () => {
        const track = trackRef.current;
        if (!track || track.clientWidth === 0) {
            return;
        }
        const index = Math.round(track.scrollLeft / track.clientWidth);
        if (index !== activeIndex && index >= 0 && index < posts.length) {
            setActiveIndex(index);
        }
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        dragStartXRef.current = e.clientX;
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        if (dragStartXRef.current === null) {
            return;
        }
        const deltaX = e.clientX - dragStartXRef.current;
        dragStartXRef.current = null;

        if (Math.abs(deltaX) > 48) {
            if (deltaX < 0 && activeIndex < posts.length - 1) {
                goToSlide(activeIndex + 1);
            } else if (deltaX > 0 && activeIndex > 0) {
                goToSlide(activeIndex - 1);
            }
        }
    };

    if (posts.length === 0) {
        return null;
    }

    const currentPost = posts[activeIndex] ?? posts[0];

    return (
        <>
            {/* Compact Reopen Pill when Popup is Closed */}
            {!open && (
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label="Lihat postingan terbaru Instagram @binapengujiank3"
                    className="liquid-glass-modal fixed right-4 bottom-4 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-[#0B1F3A] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:text-[#0C6C41] sm:right-6 sm:bottom-6"
                >
                    <span className="flex size-6 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white shadow-xs">
                        <Instagram className="size-3.5" />
                    </span>
                    <span className="hidden sm:inline">@binapengujiank3</span>
                    <span className="rounded-full border border-white/70 bg-white/60 px-2 py-0.5 text-[10px] font-extrabold text-[#0C6C41]">
                        {posts.length} Info
                    </span>
                </button>
            )}

            {/* Compact iOS Liquid Glass Swipeable Welcome Popup */}
            {open && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="ig-popup-title"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#07152B]/45 bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.22),transparent_45%),radial-gradient(circle_at_72%_75%,rgba(52,211,153,0.20),transparent_45%)] p-3 backdrop-blur-md sm:p-4"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) {
                            closePopup();
                        }
                    }}
                >
                    <div className="liquid-glass-modal relative w-full max-w-[420px] overflow-hidden rounded-[30px]">
                        {/* Specular Top & Corner Refractive Highlights */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.45),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(125,211,252,0.22),transparent_55%)]"
                        />

                        {/* Compact Modal Header */}
                        <div className="relative flex items-center justify-between gap-2 border-b border-white/45 px-4 py-3">
                            <div className="flex min-w-0 items-center gap-2.5">
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-white/50 bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white shadow-sm">
                                    <Instagram className="size-4" />
                                </span>
                                <div className="min-w-0">
                                    <h2
                                        id="ig-popup-title"
                                        className="truncate font-heading text-xs font-extrabold text-[#0B1F3A] sm:text-sm"
                                    >
                                        @binapengujiank3
                                    </h2>
                                    <p className="truncate text-[11px] font-medium text-slate-700">
                                        {currentPost.published_at}
                                    </p>
                                </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5">
                                <span className="rounded-full border border-white/70 bg-white/55 px-2.5 py-0.5 text-[11px] font-bold text-[#0B1F3A] tabular-nums shadow-xs">
                                    {activeIndex + 1}/{posts.length}
                                </span>
                                <button
                                    type="button"
                                    onClick={closePopup}
                                    aria-label="Tutup popup Instagram"
                                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/70 bg-white/55 text-[#0B1F3A] shadow-xs transition hover:bg-white/85"
                                >
                                    <X className="size-4" />
                                </button>
                            </div>
                        </div>

                        {/* Compact Swipeable Carousel (No Vertical Scroll) */}
                        <div className="relative px-3 pt-3 pb-2">
                            {activeIndex > 0 && (
                                <button
                                    type="button"
                                    onClick={() => goToSlide(activeIndex - 1)}
                                    aria-label="Postingan sebelumnya"
                                    className="liquid-glass-pill absolute top-1/2 left-1.5 z-20 inline-flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#0F2744] shadow-md transition hover:scale-105"
                                >
                                    <ChevronLeft className="size-4" />
                                </button>
                            )}
                            {activeIndex < posts.length - 1 && (
                                <button
                                    type="button"
                                    onClick={() => goToSlide(activeIndex + 1)}
                                    aria-label="Postingan berikutnya"
                                    className="liquid-glass-pill absolute top-1/2 right-1.5 z-20 inline-flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#0F2744] shadow-md transition hover:scale-105"
                                >
                                    <ChevronRight className="size-4" />
                                </button>
                            )}

                            <div
                                ref={trackRef}
                                onScroll={handleScroll}
                                onPointerDown={handlePointerDown}
                                onPointerUp={handlePointerUp}
                                className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overflow-y-hidden scroll-smooth [&::-webkit-scrollbar]:hidden"
                            >
                                {posts.map((post) => (
                                    <div
                                        key={post.code}
                                        className="w-full shrink-0 snap-center px-1 select-none"
                                    >
                                        <p className="mb-2 truncate rounded-full border border-white/65 bg-white/45 px-3 py-1 font-heading text-xs font-bold text-[#0B1F3A]">
                                            {post.title}
                                        </p>
                                        <div className="overflow-hidden rounded-[22px] border border-white/75 bg-white/90 p-1 shadow-[0_10px_24px_-12px_rgba(11,31,58,0.22)]">
                                            <iframe
                                                src={post.embed_url}
                                                title={post.title}
                                                loading="lazy"
                                                scrolling="no"
                                                className="h-[380px] w-full overflow-hidden rounded-[18px] border-0 sm:h-[410px]"
                                                allow="encrypted-media"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Compact Glass Footer */}
                        <div className="relative flex items-center justify-between gap-2 border-t border-white/45 px-4 py-2.5">
                            <div
                                className="flex items-center gap-1.5 rounded-full border border-white/65 bg-white/40 px-2.5 py-1.5"
                                role="tablist"
                                aria-label="Pilih postingan Instagram"
                            >
                                {posts.map((post, idx) => (
                                    <button
                                        key={post.code}
                                        type="button"
                                        role="tab"
                                        aria-selected={idx === activeIndex}
                                        aria-label={`Postingan ${idx + 1}: ${post.title}`}
                                        onClick={() => goToSlide(idx)}
                                        className={`h-2 cursor-pointer rounded-full transition-all ${
                                            idx === activeIndex
                                                ? 'w-5 bg-[#0B1F3A]'
                                                : 'w-2 bg-[#0B1F3A]/30 hover:bg-[#0B1F3A]/55'
                                        }`}
                                    />
                                ))}
                            </div>

                            <div className="flex items-center gap-1.5">
                                <a
                                    href={currentPost.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 rounded-full border border-white/75 bg-white/60 px-3 py-1.5 text-[11px] font-bold text-[#0B1F3A] shadow-xs transition hover:bg-white/85 hover:text-[#0C6C41]"
                                >
                                    Buka IG
                                    <ExternalLink className="size-3" />
                                </a>
                                <button
                                    type="button"
                                    onClick={closePopup}
                                    className="cursor-pointer rounded-full border border-white/25 bg-gradient-to-r from-[#0B1F3A] to-[#173A63] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-[0_6px_16px_-6px_rgba(11,31,58,0.45),inset_0_1px_0.5px_rgba(255,255,255,0.3)] transition hover:brightness-110"
                                >
                                    Tutup
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
