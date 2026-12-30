import type { InertiaLinkProps } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { ChevronDown, type LucideIcon } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export type PortalNavItem = {
    label: string;
    description: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon: LucideIcon;
    active: boolean;
};

export type PortalNavGroup = {
    title?: string;
    items: PortalNavItem[];
};

const navLinkBase =
    'relative inline-flex min-h-[48px] items-center gap-1 rounded-lg px-2.5 text-[0.9375rem] font-semibold whitespace-nowrap transition';

export function navLinkClass(active: boolean): string {
    return `${navLinkBase} ${
        active
            ? 'text-[#0B4F8A] after:absolute after:inset-x-2.5 after:bottom-1 after:h-[3px] after:rounded-full after:bg-[#0B7253]'
            : 'text-[#1E2F42] hover:bg-[#EAF3FB] hover:text-[#0B4F8A]'
    }`;
}

export function PortalNavMenu({
    label,
    active,
    groups,
    columns = 1,
    footer,
}: {
    label: string;
    active: boolean;
    groups: PortalNavGroup[];
    columns?: 1 | 2;
    footer?: { label: string; href: PortalNavItem['href'] };
}) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    className={`group ${navLinkClass(active)}`}
                >
                    {label}
                    <ChevronDown
                        aria-hidden="true"
                        className="size-4 transition-transform group-data-[state=open]:rotate-180"
                    />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="start"
                sideOffset={8}
                className={`portal max-h-[calc(100vh-9rem)] overflow-y-auto rounded-2xl border border-[#DBE4EE] bg-white p-2.5 text-[#1E2F42] shadow-xl ${
                    columns === 2 ? 'w-[44rem]' : 'w-[23rem]'
                }`}
            >
                {groups.map((group, index) => (
                    <DropdownMenuGroup key={group.title ?? index}>
                        {group.title && (
                            <DropdownMenuLabel className="px-3 pt-2 pb-1 text-xs font-semibold text-[#0B7253]">
                                {group.title}
                            </DropdownMenuLabel>
                        )}
                        <div
                            className={columns === 2 ? 'grid grid-cols-2' : ''}
                        >
                            {group.items.map((item) => (
                                <DropdownMenuItem
                                    key={item.label}
                                    asChild
                                    className="cursor-pointer rounded-xl px-3 py-2.5 focus:bg-[#EAF3FB] focus:text-[#0B2A52]"
                                >
                                    <Link
                                        href={item.href}
                                        className="flex items-start gap-3"
                                    >
                                        <item.icon
                                            aria-hidden="true"
                                            className="mt-0.5 size-5 shrink-0 text-[#0B4F8A]"
                                        />
                                        <span className="min-w-0">
                                            <span
                                                className={`block text-sm leading-snug font-semibold ${
                                                    item.active
                                                        ? 'text-[#0B4F8A]'
                                                        : 'text-[#0B2A52]'
                                                }`}
                                            >
                                                {item.label}
                                            </span>
                                            <span className="block text-xs leading-snug text-slate-600">
                                                {item.description}
                                            </span>
                                        </span>
                                    </Link>
                                </DropdownMenuItem>
                            ))}
                        </div>
                    </DropdownMenuGroup>
                ))}
                {footer && (
                    <DropdownMenuItem
                        asChild
                        className="mt-1 cursor-pointer rounded-xl bg-[#EAF3FB] px-3 py-3 focus:bg-[#D9EAF8]"
                    >
                        <Link
                            href={footer.href}
                            className="text-sm font-bold text-[#0B4F8A]"
                        >
                            {footer.label}
                        </Link>
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
