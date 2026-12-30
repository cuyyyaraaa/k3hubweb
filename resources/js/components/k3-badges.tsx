import {
    AlertCircle,
    CheckCircle2,
    Clock,
    ExternalLink,
    FileEdit,
    Globe,
    Lock,
} from 'lucide-react';

export function DocumentTypeBadge({ label }: { label: string }) {
    return (
        <span className="inline-flex items-center rounded-md bg-[#0F2744]/10 px-2 py-0.5 text-xs font-bold text-[#0F2744]">
            {label}
        </span>
    );
}

export function LegalStatusBadge({
    status,
    label,
}: {
    status: string;
    label: string;
}) {
    const styles =
        status === 'berlaku'
            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
            : status === 'dicabut'
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-amber-200 bg-amber-50 text-amber-800';

    return (
        <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${styles}`}
        >
            {label}
        </span>
    );
}

export function AccessBadge({
    isInternalOnly,
    isExternal,
}: {
    isInternalOnly: boolean;
    isExternal: boolean;
}) {
    if (isInternalOnly) {
        return (
            <span className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">
                <Lock className="size-3" /> Internal
            </span>
        );
    }

    if (isExternal) {
        return (
            <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-xs font-semibold text-sky-800">
                <ExternalLink className="size-3" /> Portal BSN
            </span>
        );
    }

    return (
        <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#F3F5F8] px-2 py-0.5 text-xs font-medium text-slate-600">
            <Globe className="size-3" /> Publik
        </span>
    );
}

export function ContentStatusBadge({
    status,
    label,
}: {
    status: string;
    label: string;
}) {
    const config =
        status === 'published'
            ? {
                  style: 'border-emerald-200 bg-emerald-50 text-emerald-800',
                  Icon: CheckCircle2,
              }
            : status === 'pending_review'
              ? {
                    style: 'border-sky-200 bg-sky-50 text-sky-800',
                    Icon: Clock,
                }
              : status === 'needs_revision'
                ? {
                      style: 'border-amber-300 bg-amber-50 text-amber-900',
                      Icon: AlertCircle,
                  }
                : {
                      style: 'border-slate-300 bg-slate-200/70 text-slate-700',
                      Icon: FileEdit,
                  };

    const { style, Icon } = config;

    return (
        <span
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${style}`}
        >
            <Icon className="size-3 shrink-0" />
            {label}
        </span>
    );
}
