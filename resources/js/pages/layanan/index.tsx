import { Head, Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { FadeInSection } from '@/components/fade-in-section';
import { FeatureMasthead } from '@/components/feature-masthead';
import { FeatureStatusBadge } from '@/components/feature-status-badge';
import { serviceIcon } from '@/lib/service-icons';
import { show as layananShow } from '@/routes/layanan';
import type { FeatureGroup } from '@/types';

export default function LayananIndex({
    services,
}: {
    services: FeatureGroup[];
}) {
    return (
        <>
            <Head title="Layanan K3" />

            <FeatureMasthead
                crumbs={[{ label: 'Layanan K3' }]}
                title="Layanan K3"
                description="Daftar layanan K3 yang direncanakan tersedia di K3 Hub beserta status pengembangannya."
            />

            <FadeInSection
                immediate
                className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
            >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => {
                        const Icon = serviceIcon(service.slug);

                        return (
                            <Link
                                key={service.slug}
                                href={layananShow(service.slug)}
                                className="group flex flex-col justify-between rounded-2xl border border-[#D6DFE9] bg-white p-5 shadow-xs transition hover:border-[#0C6C41]/50 hover:shadow-md"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex size-11 items-center justify-center rounded-xl bg-[#0F2744]/10 text-[#0F2744]">
                                            <Icon className="size-5" />
                                        </div>
                                        <FeatureStatusBadge
                                            status={service.status}
                                            label={service.status_label}
                                        />
                                    </div>
                                    <h2 className="mt-4 font-heading text-base font-bold text-[#0F2744] group-hover:text-[#0C6C41]">
                                        {service.label}
                                    </h2>
                                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                        {service.description}
                                    </p>
                                </div>
                                <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#0C6C41]">
                                    <span>
                                        {service.children.length > 0
                                            ? `Lihat ${service.children.length} submenu`
                                            : 'Lihat status'}
                                    </span>
                                    <ArrowRight className="size-3.5" />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </FadeInSection>
        </>
    );
}
