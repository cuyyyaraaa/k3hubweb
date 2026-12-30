import { useCallback, useEffect, useState } from 'react';

export type TextSize = 'normal' | 'besar' | 'sangat-besar';
export type Contrast = 'normal' | 'tinggi';

const TEXT_SIZES: TextSize[] = ['normal', 'besar', 'sangat-besar'];

function store(key: string, value: string): void {
    try {
        if (value === 'normal') {
            localStorage.removeItem(key);
        } else {
            localStorage.setItem(key, value);
        }
    } catch {
        // Penyimpanan browser diblokir: pilihan tetap berlaku di halaman ini.
    }
}

/**
 * Pilihan ukuran huruf dan kontras pengunjung. Nilai awal dipasang oleh skrip
 * di app.blade.php supaya halaman tidak berkedip saat dimuat.
 */
export function useReadingPreferences() {
    const [textSize, setTextSizeState] = useState<TextSize>('normal');
    const [contrast, setContrastState] = useState<Contrast>('normal');

    useEffect(() => {
        const { textSize: savedSize, contrast: savedContrast } =
            document.documentElement.dataset;

        if (TEXT_SIZES.includes(savedSize as TextSize)) {
            setTextSizeState(savedSize as TextSize);
        }

        if (savedContrast === 'tinggi') {
            setContrastState('tinggi');
        }
    }, []);

    const setTextSize = useCallback((value: TextSize) => {
        document.documentElement.dataset.textSize = value;
        store('k3hub.text-size', value);
        setTextSizeState(value);
    }, []);

    const toggleContrast = useCallback(() => {
        const next: Contrast =
            document.documentElement.dataset.contrast === 'tinggi'
                ? 'normal'
                : 'tinggi';
        document.documentElement.dataset.contrast = next;
        store('k3hub.contrast', next);
        setContrastState(next);
    }, []);

    return { textSize, setTextSize, contrast, toggleContrast };
}
