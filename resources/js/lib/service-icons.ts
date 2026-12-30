import {
    BarChart3,
    BookOpenCheck,
    Brain,
    Building2,
    ClipboardCheck,
    FileBarChart,
    FlaskConical,
    IdCard,
    Layers,
    MessagesSquare,
    Microscope,
    TriangleAlert,
    type LucideIcon,
} from 'lucide-react';

const serviceIcons: Record<string, LucideIcon> = {
    'pengujian-k3': FlaskConical,
    'lembaga-k3': Building2,
    'audit-smk3': BookOpenCheck,
    'personel-k3': IdCard,
    'pemeriksaan-k3': ClipboardCheck,
    'risiko-k3': TriangleAlert,
    'pelaporan-k3': FileBarChart,
    psikososial: Brain,
    'riset-k3': Microscope,
    'konsultasi-norma': MessagesSquare,
    'data-hasil-pengujian': BarChart3,
};

export function serviceIcon(slug: string): LucideIcon {
    return serviceIcons[slug] ?? Layers;
}
