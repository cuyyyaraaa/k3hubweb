import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import type { User } from '@/types';

export function UserInfo({
    user,
    showEmail = false,
    subtitle,
    tone = 'popover',
}: {
    user: User;
    showEmail?: boolean;
    subtitle?: string;
    tone?: 'sidebar' | 'popover';
}) {
    const getInitials = useInitials();
    const isSidebar = tone === 'sidebar';
    const secondaryText = subtitle ?? (showEmail ? user.email : null);

    return (
        <>
            <Avatar className="size-8 shrink-0 overflow-hidden rounded-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback
                    className={cn(
                        'rounded-lg text-xs font-semibold',
                        isSidebar
                            ? 'bg-sidebar-primary text-sidebar-primary-foreground ring-1 ring-sidebar-ring/40'
                            : 'bg-primary text-primary-foreground',
                    )}
                >
                    {getInitials(user.name)}
                </AvatarFallback>
            </Avatar>
            <div
                className={cn(
                    'grid min-w-0 flex-1 text-left text-sm leading-tight',
                    isSidebar && 'group-data-[collapsible=icon]:hidden',
                )}
            >
                <span
                    className={cn(
                        'truncate font-semibold',
                        isSidebar
                            ? 'text-sidebar-foreground'
                            : 'text-foreground',
                    )}
                >
                    {user.name}
                </span>
                {secondaryText && (
                    <span
                        className={cn(
                            'truncate text-xs',
                            isSidebar
                                ? 'text-sidebar-muted-foreground'
                                : 'text-muted-foreground',
                        )}
                    >
                        {secondaryText}
                    </span>
                )}
            </div>
        </>
    );
}
