import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, ExternalLink, Mail } from 'lucide-react';
import { FadeInSection } from '@/components/fade-in-section';
import { FeatureMasthead } from '@/components/feature-masthead';
import { FeatureStatusBadge } from '@/components/feature-status-badge';
import { home, hubungiKami } from '@/routes';
import { index as edukasiIndex } from '@/routes/edukasi';
import { index as layananIndex } from '@/routes/layanan';
import type {
    FeatureGroup,
    FeatureNode,
    FeatureStatus,
    K3HubShared,
} from '@/types';

type Section = 'layanan' | 'pembinaan' | 'data-hasil';

const statusMessages: Record<FeatureStatus, string> = {
    belum: 'Fitur ini sudah masuk rencana K3 Hub, tetapi belum mulai dikembangkan.',
    progres: 'Fitur ini sedang dikembangkan oleh pengelola portal.',
    selesai: 'Fitur ini sudah tersedia di K3 Hub.',
};

function FeatureRow({ node }: { node: FeatureNode }) {
    return (
        <li className="py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#0F2744]">
                    {node.label}
                </span>
                <FeatureStatusBadge
                    status={node.status}
                    label={node.status_label}
                />
            </div>
            {node.children.length > 0 && (
                <ul className="mt-1 ml-1 divide-y divide-[#D6DFE9] border-l-2 border-[#D6DFE9] pl-4">
                    {node.children.map((child) => (
                        <FeatureRow key={child.no} node={child} />
                    ))}
                </ul>
            )}
        </li>
    );
}

export default function LayananShow({
    section,
    feature,
}: {
    section: Section;
    feature: FeatureGroup;
}) {
    const { k3hub } = usePage<{ k3hub: K3HubShared }>().props;

    const parentCrumb = {
        layanan: { label: 'Layanan K3', href: layananIndex().url },
        pembinaan: { label: 'Pembinaan & E-Learning' },
        'data-hasil': null,
    }[section];

    const backLink = {
        layanan: { label: 'Semua Layanan K3', href: layananIndex() },
        pembinaan: { label: 'Buka Edukasi K3', href: edukasiIndex() },
        'data-hasil': { label: 'Kembali ke Beranda', href: home() },
    }[section];

    return (
        <>
            <Head title={feature.label} />

            <FeatureMasthead
                crumbs={[
                    ...(parentCrumb ? [parentCrumb] : []),
                    { label: feature.label },
                ]}
                title={feature.label}
                description={feature.description}
                badge={
                    <FeatureStatusBadge
                        status={feature.status}
                        label={feature.status_label}
                    />
                }
            />

            <FadeInSection
                immediate
                className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8"
            >
                <div className="rounded-3xl border border-[#D6DFE9] bg-white p-6 shadow-xs sm:p-8">
                    <p className="text-sm leading-relaxed text-slate-600">
                        {statusMessages[feature.status]}
                    </p>

                    {feature.children.length > 0 && (
                        <>
                            <h2 className="mt-6 font-heading text-lg font-bold text-[#0F2744]">
                                Submenu
                            </h2>
                            <ul className="mt-2 divide-y divide-[#D6DFE9] border-y border-[#D6DFE9]">
                                {feature.children.map((child) => (
                                    <FeatureRow key={child.no} node={child} />
                                ))}
                            </ul>
                        </>
                    )}

                    {feature.has_temank3 && feature.status !== 'selesai' && (
                        <div className="mt-6 rounded-2xl border border-[#D6DFE9] bg-[#F3F5F8] p-5">
                            <p className="text-sm leading-relaxed text-slate-700">
                                Untuk saat ini, layanan perizinan PJK3, riksa
                                uji, dan lisensi personel K3 diakses melalui
                                TemanK3.
                            </p>
                            <a
                                href={k3hub.externalLinks.temank3.url}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-3 inline-flex min-h-[48px] items-center gap-1.5 rounded-full bg-[#0C6C41] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#095633]"
                            >
                                Buka TemanK3
                                <ExternalLink className="size-3.5" />
                            </a>
                        </div>
                    )}

                    <div className="mt-7 flex flex-wrap gap-3">
                        <Link
                            href={backLink.href}
                            className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-[#D6DFE9] bg-[#E9EEF5] px-5 py-2.5 text-xs font-bold text-[#0F2744] transition hover:border-[#0C6C41]"
                        >
                            <ArrowLeft className="size-3.5" />
                            {backLink.label}
                        </Link>
                        <Link
                            href={hubungiKami()}
                            className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-[#D6DFE9] bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition hover:border-[#0F2744] hover:text-[#0F2744]"
                        >
                            <Mail className="size-3.5" />
                            Hubungi Kami
                        </Link>
                    </div>
                </div>
            </FadeInSection>
        </>
    );
}
