import { usePage } from '@inertiajs/react';
import { ChevronsUpDown } from 'lucide-react';
import { getUserRoleLabel } from '@/components/sidebar/nav-config';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { UserInfo } from '@/components/user-info';
import { UserMenuContent } from '@/components/user-menu-content';
import { useIsMobile } from '@/hooks/use-mobile';

export function NavUser() {
    const { auth } = usePage().props;
    const { isMobile } = useSidebar();
    const isNarrowViewport = useIsMobile();

    if (!auth.user) {
        return null;
    }

    const roleLabel = getUserRoleLabel(auth.user);

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            size="lg"
                            tooltip={{
                                children: `${auth.user.name} (${roleLabel})`,
                            }}
                            className="group rounded-lg border border-sidebar-border/80 bg-sidebar-accent/45 text-sidebar-foreground group-data-[collapsible=icon]:border-transparent group-data-[collapsible=icon]:bg-transparent hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[state=open]:bg-sidebar-accent"
                            data-test="sidebar-menu-button"
                        >
                            <UserInfo
                                user={auth.user}
                                subtitle={roleLabel}
                                tone="sidebar"
                            />
                            <ChevronsUpDown
                                className="ml-auto size-4 shrink-0 text-sidebar-muted-foreground group-data-[collapsible=icon]:hidden"
                                aria-hidden="true"
                            />
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                        align="end"
                        side={isMobile || isNarrowViewport ? 'bottom' : 'right'}
                    >
                        <UserMenuContent user={auth.user} />
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
