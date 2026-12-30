import { Link, usePage } from '@inertiajs/react';
import { FolderCog } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavUser } from '@/components/nav-user';
import {
    getAdminDocumentNavItems,
    getAdminOperationsNavItems,
    getAdminReferenceNavItems,
    getEditorialNavItems,
    getFooterNavItems,
    getMemberNavItems,
    type SidebarBadgeCounts,
} from '@/components/sidebar/nav-config';
import { SidebarCollapsibleSection } from '@/components/sidebar/sidebar-collapsible-section';
import { SidebarNavSection } from '@/components/sidebar/sidebar-nav-section';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarSeparator,
    useSidebar,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { Auth } from '@/types';

export function AppSidebar() {
    const { url, props } = usePage<{
        auth: Auth;
        pendingUsersCount?: number;
        unreadContactMessagesCount?: number;
        pendingReviewArticlesCount?: number;
        needsRevisionArticlesCount?: number;
    }>();
    const { isMobile, setOpenMobile } = useSidebar();
    const user = props.auth?.user;

    const badges: SidebarBadgeCounts = {
        pendingUsers: props.pendingUsersCount ?? 0,
        unreadMessages: props.unreadContactMessagesCount ?? 0,
        pendingReview: props.pendingReviewArticlesCount ?? 0,
        needsRevision: props.needsRevisionArticlesCount ?? 0,
    };

    const memberItems = getMemberNavItems();
    const editorialItems =
        user && !user.is_admin && (user.is_writer || user.is_reviewer)
            ? getEditorialNavItems(user, badges)
            : [];
    const adminDocItems = user?.is_admin ? getAdminDocumentNavItems() : [];
    const adminOpsItems = user?.is_admin
        ? getAdminOperationsNavItems(badges)
        : [];
    const adminRefItems = user?.is_admin ? getAdminReferenceNavItems() : [];
    const footerItems = getFooterNavItems();

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader className="border-b border-sidebar-border/80 pt-2.5 pb-3">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            tooltip={{ children: 'K3 Hub - Dasbor' }}
                        >
                            <Link
                                href={dashboard()}
                                prefetch
                                onClick={() => {
                                    if (isMobile) {
                                        setOpenMobile(false);
                                    }
                                }}
                            >
                                <AppLogo tone="sidebar" />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="gap-0.5 py-1.5">
                <nav
                    aria-label="Navigasi Dasbor"
                    className="flex flex-1 flex-col gap-0.5"
                >
                    <SidebarNavSection
                        label="Ruang Kerja"
                        items={memberItems}
                        currentUrl={url}
                    />

                    {editorialItems.length > 0 && user && (
                        <>
                            <SidebarSeparator className="my-0.5 opacity-75" />
                            <SidebarNavSection
                                label={
                                    user.is_reviewer
                                        ? 'Redaksi & Review'
                                        : 'Redaksi Artikel'
                                }
                                items={editorialItems}
                                currentUrl={url}
                            />
                        </>
                    )}

                    {user?.is_admin && (
                        <>
                            <SidebarSeparator className="my-0.5 opacity-75" />
                            <SidebarNavSection
                                label="Dokumen K3"
                                items={adminDocItems}
                                currentUrl={url}
                            />

                            <SidebarSeparator className="my-0.5 opacity-75" />
                            <SidebarNavSection
                                label="Operasional & Redaksi"
                                items={adminOpsItems}
                                currentUrl={url}
                            />

                            <SidebarSeparator className="my-0.5 opacity-75" />
                            <SidebarCollapsibleSection
                                label="Referensi & Sistem"
                                items={adminRefItems}
                                currentUrl={url}
                                icon={FolderCog}
                            />
                        </>
                    )}
                </nav>
            </SidebarContent>

            <SidebarFooter className="border-t border-sidebar-border/80 pt-2">
                {footerItems.length > 0 && <NavFooter items={footerItems} />}
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
