import { ChevronDown, Link2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { K3RichTextViewer } from '@/components/k3-rich-text-viewer';
import { cn } from '@/lib/utils';

export type FaqItemData = {
    id: number;
    category: string;
    question: string;
    answer: string;
    plain_text: string;
    helpful_yes: number;
    helpful_no: number;
};

type FaqAccordionItemProps = {
    item: FaqItemData;
    isOpen: boolean;
    vote: 'yes' | 'no' | undefined;
    onToggle: (id: number) => void;
    onFeedback: (item: FaqItemData, helpful: boolean) => void;
    onCopyLink: (id: number) => void;
};

export function FaqAccordionItem({
    item,
    isOpen,
    vote,
    onToggle,
    onFeedback,
    onCopyLink,
}: FaqAccordionItemProps) {
    const triggerId = `faq-trigger-${item.id}`;
    const panelId = `faq-panel-${item.id}`;

    return (
        <div
            id={`faq-item-${item.id}`}
            className={cn(
                'animate-in overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] fade-in-0 motion-reduce:animate-none motion-reduce:transition-none',
                isOpen
                    ? 'border-[#0C6C41]/55 shadow-sm'
                    : 'border-[#D6DFE9] hover:border-[#0F2744]/40',
            )}
        >
            <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => onToggle(item.id)}
                className="group flex min-h-[56px] w-full cursor-pointer items-start justify-between gap-4 p-5 text-left transition-colors duration-200 hover:bg-[#E9EEF5]/45 focus-visible:ring-2 focus-visible:ring-[#0C6C41] focus-visible:outline-none focus-visible:ring-inset motion-reduce:transition-none"
            >
                <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-[#E9EEF5] px-2.5 py-0.5 text-xs font-bold text-[#0C6C41]">
                        {item.category}
                    </span>
                    <h2 className="mt-1.5 font-heading text-base font-bold text-[#0B1F3A]">
                        {item.question}
                    </h2>
                </div>
                <span
                    aria-hidden="true"
                    className={cn(
                        'mt-1 flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ease-out motion-reduce:transition-none',
                        isOpen
                            ? 'bg-[#0C6C41]/12 text-[#0C6C41]'
                            : 'bg-[#E9EEF5] text-[#0F2744] group-hover:bg-[#D6DFE9]/80',
                    )}
                >
                    <ChevronDown
                        className={cn(
                            'size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                            isOpen && 'rotate-180',
                        )}
                    />
                </span>
            </button>

            <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!isOpen}
                className={cn(
                    'grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                    isOpen
                        ? 'visible grid-rows-[1fr] opacity-100'
                        : 'pointer-events-none invisible grid-rows-[0fr] opacity-0',
                )}
            >
                <div className="min-h-0 overflow-hidden">
                    <div
                        className={cn(
                            'border-t border-[#D6DFE9] bg-[#F3F5F8]/55 px-5 pt-4 pb-5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none',
                            isOpen
                                ? 'translate-y-0 opacity-100'
                                : '-translate-y-1.5 opacity-0',
                        )}
                    >
                        <K3RichTextViewer
                            content={item.answer}
                            className="text-sm leading-relaxed text-slate-700"
                        />

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6DFE9]/80 pt-3.5">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-medium text-slate-600">
                                    Membantu?
                                </span>
                                <button
                                    type="button"
                                    disabled={Boolean(vote)}
                                    onClick={() => onFeedback(item, true)}
                                    className={cn(
                                        'inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold transition-all duration-200 active:scale-[0.97] disabled:cursor-default disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100',
                                        vote === 'yes'
                                            ? 'border-[#0C6C41] bg-[#0C6C41] text-white'
                                            : 'border-[#D6DFE9] bg-white text-[#0F2744] hover:border-[#0C6C41] hover:text-[#0C6C41]',
                                    )}
                                >
                                    <ThumbsUp className="size-3" />
                                    Ya (
                                    {item.helpful_yes +
                                        (vote === 'yes' ? 1 : 0)}
                                    )
                                </button>
                                <button
                                    type="button"
                                    disabled={Boolean(vote)}
                                    onClick={() => onFeedback(item, false)}
                                    className={cn(
                                        'inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold transition-all duration-200 active:scale-[0.97] disabled:cursor-default disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100',
                                        vote === 'no'
                                            ? 'border-amber-600 bg-amber-600 text-white'
                                            : 'border-[#D6DFE9] bg-white text-slate-600 hover:border-amber-600 hover:text-amber-700',
                                    )}
                                >
                                    <ThumbsDown className="size-3" />
                                    Tidak (
                                    {item.helpful_no + (vote === 'no' ? 1 : 0)})
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => onCopyLink(item.id)}
                                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-slate-600 transition-colors duration-200 hover:bg-[#E9EEF5] hover:text-[#0F2744] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
                            >
                                <Link2 className="size-3.5" />
                                Salin Tautan
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
