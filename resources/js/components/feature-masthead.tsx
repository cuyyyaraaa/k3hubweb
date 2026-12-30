import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { FadeInSection } from '@/components/fade-in-section';
import { home } from '@/routes';

type Crumb = {
    label: string;
    href?: string;
};

export function FeatureMasthead({
    crumbs,
    title,
    description,
    badge,
}: {
    crumbs: Crumb[];
    title: string;
    description: string;
    badge?: ReactNode;
}) {
    return (
        <section className="portal-hero py-10 text-slate-100 sm:py-14">
            <FadeInSection
                as="div"
                immediate
                className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
            >
                <nav
                    aria-label="Breadcrumb"
                    className="mb-3 flex flex-wrap items-center gap-2 text-xs text-slate-300"
                >
                    <Link href={home()} className="hover:text-amber-300">
                        Beranda
                    </Link>
                    {crumbs.map((crumb, index) => (
                        <span
                            key={crumb.label}
                            className="flex items-center gap-2"
                        >
                            <span className="text-white/30">/</span>
                            {crumb.href ? (
                                <Link
                                    href={crumb.href}
                                    className="hover:text-amber-300"
                                >
                                    {crumb.label}
                                </Link>
                            ) : (
                                <span
                                    className={
                                        index === crumbs.length - 1
                                            ? 'font-semibold text-amber-300'
                                            : undefined
                                    }
                                >
                                    {crumb.label}
                                </span>
                            )}
                        </span>
                    ))}
                </nav>

                {badge}

                <h1 className="mt-3 font-heading text-2xl font-extrabold sm:text-4xl">
                    {title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                    {description}
                </p>
            </FadeInSection>
        </section>
    );
}
