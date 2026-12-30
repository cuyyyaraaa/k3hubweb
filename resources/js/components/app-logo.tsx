import { cn } from '@/lib/utils';

type AppLogoProps = {
    tone?: 'sidebar' | 'default';
};

export default function AppLogo({ tone = 'default' }: AppLogoProps) {
    const isSidebar = tone === 'sidebar';

    return (
        <div
            className={cn(
                'flex min-w-0 items-center gap-2.5',
                isSidebar && 'group-data-[collapsible=icon]:gap-0',
            )}
        >
            <div
                className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-lg',
                    isSidebar
                        ? 'bg-white/10 ring-1 ring-white/15'
                        : 'bg-primary/5 ring-1 ring-border',
                )}
            >
                <img
                    src="/images/logo-k3.png"
                    alt="Logo K3 Hub"
                    width={32}
                    height={32}
                    className="size-7 shrink-0 object-contain"
                />
            </div>
            <div
                className={cn(
                    'grid min-w-0 flex-1 text-left leading-tight',
                    isSidebar && 'group-data-[collapsible=icon]:hidden',
                )}
            >
                <span
                    className={cn(
                        'truncate font-heading text-sm font-bold tracking-tight',
                        isSidebar
                            ? 'text-sidebar-foreground'
                            : 'text-foreground',
                    )}
                >
                    K3 Hub
                </span>
                <span
                    className={cn(
                        'truncate text-[11px] font-medium',
                        isSidebar
                            ? 'text-sidebar-muted-foreground'
                            : 'text-muted-foreground',
                    )}
                >
                    Kemnaker RI
                </span>
            </div>
        </div>
    );
}
