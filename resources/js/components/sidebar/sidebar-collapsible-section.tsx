import { Link } from '@inertiajs/react';
import { ChevronRight, MoreHorizontal, type LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
    isSidebarItemActive,
    type SidebarNavItem,
} from '@/components/sidebar/nav-config';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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

type SidebarCollapsibleSectionProps = {
    label: string;
    items: SidebarNavItem[];
    currentUrl: string;
    icon?: LucideIcon;
};

export function SidebarCollapsibleSection({
    label,
    items,
    currentUrl,
    icon: CollapsedIcon = MoreHorizontal,
}: SidebarCollapsibleSectionProps) {
    const { isMobile, state, setOpenMobile } = useSidebar();
    const isCollapsedDesktop = state === 'collapsed' && !isMobile;
    const hasActiveItem = items.some((item) =>
        isSidebarItemActive(item, currentUrl),
    );
    const [open, setOpen] = useState<boolean>(hasActiveItem);

    useEffect(() => {
        if (hasActiveItem) {
            setOpen(true);
        }
    }, [hasActiveItem]);

    if (items.length === 0) {
        return null;
    }

    if (isCollapsedDesktop) {
        return (
            <SidebarGroup className="px-2 py-1">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton
                                    isActive={hasActiveItem}
                                    tooltip={{ children: label }}
                                    aria-label={label}
                                >
                                    <CollapsedIcon aria-hidden="true" />
                                    <span className="sr-only">{label}</span>
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                side="right"
                                align="end"
                                className="min-w-56 rounded-lg"
                            >
                                <DropdownMenuLabel>{label}</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {items.map((item) => {
                                    const active = isSidebarItemActive(
                                        item,
                                        currentUrl,
                                    );

                                    return (
                                        <DropdownMenuItem
                                            key={item.title}
                                            asChild
                                        >
                                            <Link
                                                href={item.href}
                                                prefetch
                                                aria-current={
                                                    active ? 'page' : undefined
                                                }
                                                className={cn(
                                                    'flex w-full cursor-pointer items-center gap-2',
                                                    active &&
                                                        'bg-primary font-semibold text-primary-foreground focus:bg-primary/90 focus:text-primary-foreground',
                                                )}
                                            >
                                                <item.icon
                                                    className="size-4 shrink-0"
                                                    aria-hidden="true"
                                                />
                                                <span>{item.title}</span>
                                            </Link>
                                        </DropdownMenuItem>
                                    );
                                })}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarGroup>
        );
    }

    return (
        <Collapsible
            open={open}
            onOpenChange={setOpen}
            className="group/collapsible"
        >
            <SidebarGroup className="px-2 py-0.5">
                <SidebarGroupLabel asChild>
                    <CollapsibleTrigger className="flex min-h-9 w-full cursor-pointer items-center justify-between text-sidebar-muted-foreground transition-colors hover:text-sidebar-foreground">
                        <span>{label}</span>
                        <ChevronRight
                            className="size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 motion-reduce:transition-none"
                            aria-hidden="true"
                        />
                    </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent>
                    <SidebarMenu>
                        {items.map((item) => {
                            const active = isSidebarItemActive(
                                item,
                                currentUrl,
                            );
                            const hasBadge =
                                item.badge !== undefined && item.badge > 0;

                            return (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={active}
                                        tooltip={{ children: item.title }}
                                    >
                                        <Link
                                            href={item.href}
                                            prefetch
                                            aria-current={
                                                active ? 'page' : undefined
                                            }
                                            onClick={() => {
                                                if (isMobile) {
                                                    setOpenMobile(false);
                                                }
                                            }}
                                        >
                                            <item.icon aria-hidden="true" />
                                            <span className="truncate">
                                                {item.title}
                                            </span>
                                        </Link>
                                    </SidebarMenuButton>
                                    {hasBadge && (
                                        <SidebarMenuBadge>
                                            {item.badge}
                                        </SidebarMenuBadge>
                                    )}
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </CollapsibleContent>
            </SidebarGroup>
        </Collapsible>
    );
}
