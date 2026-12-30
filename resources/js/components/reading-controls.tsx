import { Contrast as ContrastIcon } from 'lucide-react';
import type { Contrast, TextSize } from '@/hooks/use-reading-preferences';

const sizes: { value: TextSize; label: string; className: string }[] = [
    { value: 'normal', label: 'Huruf normal', className: 'text-[14px]' },
    { value: 'besar', label: 'Huruf besar', className: 'text-[17px]' },
    {
        value: 'sangat-besar',
        label: 'Huruf sangat besar',
        className: 'text-[20px]',
    },
];

type ReadingControlsProps = {
    textSize: TextSize;
    contrast: Contrast;
    onTextSizeChange: (value: TextSize) => void;
    onContrastToggle: () => void;
};

export function ReadingControls({
    textSize,
    contrast,
    onTextSizeChange,
    onContrastToggle,
}: ReadingControlsProps) {
    return (
        <div className="flex items-center gap-2">
            <div
                role="group"
                aria-label="Ukuran huruf"
                className="flex items-center gap-1"
            >
                {sizes.map((size) => (
                    <button
                        key={size.value}
                        type="button"
                        aria-label={size.label}
                        title={size.label}
                        aria-pressed={textSize === size.value}
                        onClick={() => onTextSizeChange(size.value)}
                        className={`flex h-[36px] w-[36px] items-center justify-center rounded-md leading-none font-bold transition ${size.className} ${
                            textSize === size.value
                                ? 'bg-white text-[#0B2A52]'
                                : 'text-white hover:bg-white/15'
                        }`}
                    >
                        A
                    </button>
                ))}
            </div>
            <button
                type="button"
                aria-pressed={contrast === 'tinggi'}
                onClick={onContrastToggle}
                className={`flex h-[36px] items-center gap-1.5 rounded-md px-2.5 text-[14px] font-semibold transition ${
                    contrast === 'tinggi'
                        ? 'bg-white text-[#0B2A52]'
                        : 'text-white hover:bg-white/15'
                }`}
            >
                <ContrastIcon className="size-4" aria-hidden="true" />
                Kontras
            </button>
        </div>
    );
}
