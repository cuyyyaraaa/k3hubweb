import type { LucideIcon } from 'lucide-react';
import {
    Award,
    BookOpenCheck,
    CalendarClock,
    ClipboardCheck,
    FileEdit,
    FolderTree,
    HelpCircle,
    History,
    Home,
    LayoutGrid,
    LifeBuoy,
    Mail,
    Newspaper,
    PenSquare,
    Radio,
    Scale,
    Tags,
    Users,
} from 'lucide-react';
import { toUrl } from '@/lib/utils';
import { dashboard, home } from '@/routes';
import {
    create as adminArticlesCreate,
    index as adminArticlesIndex,
} from '@/routes/admin/articles';
import { index as adminAuditLogsIndex } from '@/routes/admin/audit-logs';
import { index as adminCategoriesIndex } from '@/routes/admin/categories';
import { index as adminContactMessagesIndex } from '@/routes/admin/contact-messages';
import { index as adminFaqsIndex } from '@/routes/admin/faqs';
import { index as adminHelpGuidesIndex } from '@/routes/admin/help-guides';
import { index as adminRegulationsIndex } from '@/routes/admin/regulations';
import { index as adminRoutineEventsIndex } from '@/routes/admin/routine-events';
import { index as adminSkkniIndex } from '@/routes/admin/skkni-standards';
import { index as adminSniIndex } from '@/routes/admin/sni-standards';
import { index as adminTagsIndex } from '@/routes/admin/tags';
import { index as adminUsersIndex } from '@/routes/admin/users';
import { index as memberRoutineEventsIndex } from '@/routes/member/routine-events';
import type { NavItem, User } from '@/types';

export type SidebarNavItem = NavItem & {
    icon: LucideIcon;
    badge?: number;
    badgeUnit?: string;
    matchMode?: 'exact' | 'prefix' | 'query';
    excludePrefixes?: string[];
    excludeQueries?: Record<string, string>;
};

export type SidebarBadgeCounts = {
    pendingUsers: number;
    unreadMessages: number;
    pendingReview: number;
    needsRevision: number;
};

export function getUserRoleLabel(user: User): string {
    if (user.role_label && user.role_label.trim().length > 0) {
        return user.role_label;
    }

    if (user.is_admin) {
        return 'Administrator';
    }

    if (user.is_reviewer && user.is_writer) {
        return 'Peninjau & Penulis';
    }

    if (user.is_reviewer) {
        return 'Peninjau Artikel';
    }

    if (user.is_writer) {
        return 'Penulis Artikel';
    }

    return 'Pegawai K3';
}

function parseAppUrl(url: string): URL {
    return new URL(
        url,
        typeof window !== 'undefined'
            ? window.location.origin
            : 'http://localhost',
    );
}

export function isSidebarItemActive(
    item: SidebarNavItem,
    currentFullUrl: string,
): boolean {
    const current = parseAppUrl(currentFullUrl);
    const target = parseAppUrl(toUrl(item.href));

    if (item.excludeQueries) {
        for (const [key, value] of Object.entries(item.excludeQueries)) {
            if (current.searchParams.get(key) === value) {
                return false;
            }
        }
    }

    if (item.excludePrefixes) {
        for (const prefix of item.excludePrefixes) {
            if (
                current.pathname === prefix ||
                current.pathname.startsWith(`${prefix}/`)
            ) {
                return false;
            }
        }
    }

    const mode = item.matchMode ?? 'prefix';

    if (mode === 'query') {
        if (current.pathname !== target.pathname) {
            return false;
        }

        for (const [key, value] of target.searchParams.entries()) {
            if (current.searchParams.get(key) !== value) {
                return false;
            }
        }

        return true;
    }

    if (mode === 'exact') {
        return current.pathname === target.pathname;
    }

    return (
        current.pathname === target.pathname ||
        current.pathname.startsWith(`${target.pathname}/`)
    );
}

export function getMemberNavItems(): SidebarNavItem[] {
    return [
        {
            title: 'Dasbor Pegawai',
            href: dashboard(),
            icon: LayoutGrid,
            matchMode: 'exact',
        },
        {
            title: 'Acara Rutin',
            href: memberRoutineEventsIndex(),
            icon: CalendarClock,
            matchMode: 'prefix',
        },
        {
            title: 'Beranda',
            href: home(),
            icon: Home,
            matchMode: 'exact',
        },
    ];
}

export function getEditorialNavItems(
    user: User,
    badges: SidebarBadgeCounts,
): SidebarNavItem[] {
    const items: SidebarNavItem[] = [];

    if (user.is_reviewer) {
        items.push({
            title: 'Antrean Review',
            href: adminArticlesIndex({
                query: {
                    status: 'pending_review',
                },
            }),
            icon: ClipboardCheck,
            badge: badges.pendingReview > 0 ? badges.pendingReview : undefined,
            badgeUnit: 'menunggu',
            matchMode: 'query',
        });
    }

    if (user.is_writer) {
        items.push({
            title: 'Tulis Artikel Baru',
            href: adminArticlesCreate(),
            icon: PenSquare,
            matchMode: 'exact',
        });
    }

    items.push({
        title: user.is_reviewer
            ? 'Semua Artikel & Agenda'
            : 'Artikel & Agenda Saya',
        href: adminArticlesIndex(),
        icon: user.is_reviewer ? Newspaper : FileEdit,
        badge:
            user.is_writer && badges.needsRevision > 0
                ? badges.needsRevision
                : undefined,
        badgeUnit: 'revisi',
        matchMode: 'prefix',
        excludePrefixes: [toUrl(adminArticlesCreate())],
        excludeQueries: { status: 'pending_review' },
    });

    return items;
}

export function getAdminDocumentNavItems(): SidebarNavItem[] {
    return [
        {
            title: 'Regulasi K3',
            href: adminRegulationsIndex(),
            icon: Scale,
            matchMode: 'prefix',
        },
        {
            title: 'Daftar SNI K3',
            href: adminSniIndex(),
            icon: BookOpenCheck,
            matchMode: 'prefix',
        },
        {
            title: 'Daftar SKKNI K3',
            href: adminSkkniIndex(),
            icon: Award,
            matchMode: 'prefix',
        },
        {
            title: 'Acara Rutin & Edukasi',
            href: adminRoutineEventsIndex(),
            icon: Radio,
            matchMode: 'prefix',
        },
    ];
}

export function getAdminOperationsNavItems(
    badges: SidebarBadgeCounts,
): SidebarNavItem[] {
    return [
        {
            title: 'Persetujuan Pengguna',
            href: adminUsersIndex(),
            icon: Users,
            badge: badges.pendingUsers > 0 ? badges.pendingUsers : undefined,
            badgeUnit: 'menunggu',
            matchMode: 'prefix',
        },
        {
            title: 'Kelola Artikel & Agenda',
            href: adminArticlesIndex(),
            icon: Newspaper,
            badge: badges.pendingReview > 0 ? badges.pendingReview : undefined,
            badgeUnit: 'review',
            matchMode: 'prefix',
        },
        {
            title: 'Pesan Kontak',
            href: adminContactMessagesIndex(),
            icon: Mail,
            badge:
                badges.unreadMessages > 0 ? badges.unreadMessages : undefined,
            badgeUnit: 'belum dibaca',
            matchMode: 'prefix',
        },
    ];
}

export function getAdminReferenceNavItems(): SidebarNavItem[] {
    return [
        {
            title: 'Kelola FAQ',
            href: adminFaqsIndex(),
            icon: HelpCircle,
            matchMode: 'prefix',
        },
        {
            title: 'Kelola Bantuan Sistem',
            href: adminHelpGuidesIndex(),
            icon: LifeBuoy,
            matchMode: 'prefix',
        },
        {
            title: 'Kategori / Bidang',
            href: adminCategoriesIndex(),
            icon: FolderTree,
            matchMode: 'prefix',
        },
        {
            title: 'Topik / Tag',
            href: adminTagsIndex(),
            icon: Tags,
            matchMode: 'prefix',
        },
        {
            title: 'Log Aktivitas',
            href: adminAuditLogsIndex(),
            icon: History,
            matchMode: 'prefix',
        },
    ];
}

export function getFooterNavItems(): NavItem[] {
    return [];
}
