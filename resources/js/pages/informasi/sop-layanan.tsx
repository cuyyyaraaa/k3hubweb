import { GitBranch } from 'lucide-react';
import { UnderDevelopmentNotice } from '@/components/under-development-notice';
import { bantuan } from '@/routes';
import { index as regulasiIndex } from '@/routes/regulasi';

export default function SopLayanan() {
    return (
        <UnderDevelopmentNotice
            headTitle="SOP & Flowchart Layanan K3"
            breadcrumbGroup="Informasi & Dokumen K3"
            breadcrumbCurrent="SOP & Flowchart Layanan"
            eyebrow="Standar Operasional Prosedur"
            title="SOP & Flowchart Layanan K3"
            description="Dokumentasi prosedur operasional standar dan diagram alur layanan K3 Kementerian Ketenagakerjaan RI."
            icon={GitBranch}
            plannedItems={[
                'SOP & Alur Pengajuan Pengujian K3',
                'SOP Pendaftaran & Penunjukan PJK3 / Lembaga K3',
                'SOP Layanan Audit & Sertifikasi SMK3',
                'Flowchart Penerbitan & Perpanjangan SKP Personel K3',
            ]}
            primaryAction={{
                label: 'Buka Regulasi K3',
                href: regulasiIndex().url,
            }}
            secondaryAction={{
                label: 'Panduan Penggunaan Sistem',
                href: bantuan().url,
            }}
        />
    );
}
