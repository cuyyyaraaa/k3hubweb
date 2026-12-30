import { Network } from 'lucide-react';
import { UnderDevelopmentNotice } from '@/components/under-development-notice';
import { tentang } from '@/routes';
import { index as regulasiIndex } from '@/routes/regulasi';

export default function JejaringK3() {
    return (
        <UnderDevelopmentNotice
            headTitle="Jejaring Organisasi K3"
            breadcrumbGroup="Informasi & Dokumen K3"
            breadcrumbCurrent="Jejaring Organisasi K3"
            eyebrow="Jejaring Kelembagaan K3"
            title="Jejaring Organisasi K3"
            description="Direktori jejaring kelembagaan dan pemangku kepentingan Keselamatan dan Kesehatan Kerja nasional."
            icon={Network}
            plannedItems={[
                'Daftar K/L/D/I',
                'Daftar Mitra Pembangunan (NGO)',
                'Daftar Asosiasi Profesi K3',
                'Daftar LSP Bidang K3',
                'Daftar PJK3 per Bidang',
                'Daftar Prodi K3',
            ]}
            primaryAction={{
                label: 'Tentang Kemnaker',
                href: tentang().url,
            }}
            secondaryAction={{
                label: 'Jelajahi Regulasi K3',
                href: regulasiIndex().url,
            }}
        />
    );
}
