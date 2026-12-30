import { GraduationCap } from 'lucide-react';
import { UnderDevelopmentNotice } from '@/components/under-development-notice';
import { index as edukasiIndex } from '@/routes/edukasi';
import { index as regulasiIndex } from '@/routes/regulasi';

export default function ElearningP2hivaids() {
    return (
        <UnderDevelopmentNotice
            headTitle="E-Learning P2HIV/AIDS"
            breadcrumbGroup="Pembinaan & E-Learning"
            breadcrumbCurrent="E-Learning P2HIV/AIDS"
            eyebrow="Pembinaan P2HIV/AIDS"
            title="E-Learning P2HIV/AIDS di Tempat Kerja"
            description="Modul pembelajaran dan informasi program penghargaan Pencegahan dan Penanggulangan HIV/AIDS di tempat kerja."
            icon={GraduationCap}
            plannedItems={[
                'Materi Pembelajaran P2HIV/AIDS',
                'Program Penghargaan AIDS Award',
            ]}
            primaryAction={{
                label: 'Buka Edukasi K3',
                href: edukasiIndex().url,
            }}
            secondaryAction={{
                label: 'Lihat Regulasi K3',
                href: regulasiIndex().url,
            }}
        />
    );
}
