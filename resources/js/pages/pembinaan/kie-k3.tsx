import { Megaphone } from 'lucide-react';
import { UnderDevelopmentNotice } from '@/components/under-development-notice';
import { index as artikelIndex } from '@/routes/artikel';
import { index as edukasiIndex } from '@/routes/edukasi';

export default function MateriKieK3() {
    return (
        <UnderDevelopmentNotice
            headTitle="Materi KIE K3"
            breadcrumbGroup="Pembinaan & E-Learning"
            breadcrumbCurrent="Materi KIE K3"
            eyebrow="Komunikasi, Informasi & Edukasi"
            title="Materi KIE K3"
            description="Kumpulan bahan Komunikasi, Informasi, dan Edukasi (KIE) pembudayaan Keselamatan dan Kesehatan Kerja nasional."
            icon={Megaphone}
            plannedItems={[
                'Media Publikasi & Kampanye Budaya K3',
                'Materi Sosialisasi Bulan K3 Nasional',
                'Bahan Edukasi Keselamatan & Kesehatan Kerja',
            ]}
            primaryAction={{
                label: 'Buka Edukasi K3',
                href: edukasiIndex().url,
            }}
            secondaryAction={{
                label: 'Artikel & Agenda K3',
                href: artikelIndex().url,
            }}
        />
    );
}
