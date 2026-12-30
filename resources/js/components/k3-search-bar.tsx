import { Search, X } from 'lucide-react';
import type { FormEvent } from 'react';
import { cn } from '@/lib/utils';

interface K3SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
    onClear?: () => void;
    placeholder?: string;
    ariaLabel?: string;
    submitLabel?: string;
    size?: 'sm' | 'md';
    live?: boolean;
    className?: string;
}

export function K3SearchBar({
    value,
    onChange,
    onSubmit,
    onClear,
    placeholder = 'Cari...',
    ariaLabel,
    submitLabel = 'Cari',
    size = 'md',
    live = false,
    className,
}: K3SearchBarProps) {
    const isSmall = size === 'sm';
    const hasValue = value.trim().length > 0;

    const handleClear = () => {
        if (onClear) {
            onClear();
            return;
        }
        onChange('');
    };

    const content = (
        <>
            <span
                className={cn(
                    'flex shrink-0 items-center justify-center rounded-lg bg-[#E9EEF5] text-[#1A365D] transition-colors group-focus-within:bg-[#0F2744] group-focus-within:text-slate-100',
                    isSmall ? 'ml-1.5 size-6' : 'ml-2 size-7',
                )}
            >
                <Search className={isSmall ? 'size-3.5' : 'size-4'} />
            </span>

            <input
                type="search"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                aria-label={ariaLabel ?? placeholder}
                className={cn(
                    'min-w-0 flex-1 bg-transparent text-[#0F172A] placeholder:text-slate-600 focus:outline-none [&::-webkit-search-cancel-button]:hidden',
                    isSmall ? 'px-2 py-1 text-xs' : 'px-2.5 py-1.5 text-sm',
                )}
            />

            {hasValue && (
                <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Hapus kata kunci pencarian"
                    className={cn(
                        'mr-1 flex shrink-0 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-[#DFE6EF] hover:text-[#0F2744]',
                        isSmall ? 'size-6' : 'size-7',
                    )}
                >
                    <X className={isSmall ? 'size-3' : 'size-3.5'} />
                </button>
            )}

            {!live && (
                <button
                    type="submit"
                    className={cn(
                        'mr-1 shrink-0 rounded-lg bg-[#0F2744] font-medium text-slate-100 transition-colors hover:bg-[#1A365D] focus-visible:ring-2 focus-visible:ring-[#0C6C41] focus-visible:outline-none',
                        isSmall
                            ? 'h-7 px-3 text-xs'
                            : 'h-8 px-4 text-xs sm:text-sm',
                    )}
                >
                    {submitLabel}
                </button>
            )}
        </>
    );

    const containerClass = cn(
        'group flex items-center rounded-xl border border-[#D6DFE9] bg-[#F3F5F8] shadow-2xs transition-all focus-within:border-[#0F2744] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0F2744]/15',
        isSmall ? 'h-9' : 'h-10',
        className,
    );

    if (live) {
        return <div className={containerClass}>{content}</div>;
    }

    return (
        <form onSubmit={onSubmit} className={containerClass}>
            {content}
        </form>
    );
}
