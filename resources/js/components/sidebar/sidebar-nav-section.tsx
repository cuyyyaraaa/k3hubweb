import { Link } from '@inertiajs/react';
import {
    isSidebarItemActive,
    type SidebarNavItem,
} from '@/components/sidebar/nav-config';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

type SidebarNavSectionProps = {
    label: string;
    items: SidebarNavItem[];
    currentUrl: string;
    className?: string;
};

export function SidebarNavSection({
    label,
    items,
    currentUrl,
    className,
}: SidebarNavSectionProps) {
    const { isMobile, state, setOpenMobile } = useSidebar();
    const isCollapsedDesktop = state === 'collapsed' && !isMobile;

    if (items.length === 0) {
        return null;
    }

    return (
        <SidebarGroup className={cn('px-2 py-0.5', className)}>
            <SidebarGroupLabel>{label}</SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => {
                    const active = isSidebarItemActive(item, currentUrl);
                    const hasBadge = item.badge !== undefined && item.badge > 0;
                    const tooltipText = hasBadge
                        ? `${item.title} (${item.badge}${item.badgeUnit ? ` ${item.badgeUnit}` : ''})`
                        : item.title;

                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={active}
                                tooltip={{ children: tooltipText }}
                            >
                                <Link
                                    href={item.href}
                                    prefetch
                                    aria-current={active ? 'page' : undefined}
                                    onClick={() => {
                                        if (isMobile) {
                                            setOpenMobile(false);
                                        }
                                    }}
                                >
                                    <item.icon aria-hidden="true" />
                                    <span className="truncate group-data-[collapsible=icon]:hidden">
                                        {item.title}
                                    </span>
                                </Link>
                            </SidebarMenuButton>
                            {hasBadge && isCollapsedDesktop && (
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute top-1 right-1 size-2.5 rounded-full bg-sidebar-badge ring-2 ring-sidebar"
                                />
                            )}
                            {hasBadge && (
                                <SidebarMenuBadge>
                                    {item.badge}
                                </SidebarMenuBadge>
                            )}
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
