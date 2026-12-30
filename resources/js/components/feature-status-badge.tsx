import type { FeatureStatus } from '@/types';

const statusStyles: Record<FeatureStatus, string> = {
    belum: 'border-slate-300 bg-white text-slate-600',
    progres: 'border-amber-300 bg-amber-50 text-amber-800',
    selesai: 'border-sky-300 bg-sky-50 text-sky-800',
};

export function FeatureStatusBadge({
    status,
    label,
}: {
    status: FeatureStatus;
    label: string;
}) {
    return (
        <span
            className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${statusStyles[status]}`}
        >
            {label}
        </span>
    );
}
