import type { UrlMethodPair } from '@inertiajs/core';
import { router } from '@inertiajs/react';
import { usePasskeyVerify } from '@laravel/passkeys/react';
import { KeyRound } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Spinner } from '@/components/ui/spinner';

type Props = {
    routes?: {
        options: UrlMethodPair;
        submit: UrlMethodPair;
    };
    label?: string;
    loadingLabel?: string;
    separator?: string;
    separatorPosition?: 'top' | 'bottom';
};

export default function PasskeyVerify({
    routes,
    label,
    loadingLabel,
    separator,
    separatorPosition = 'bottom',
}: Props = {}) {
    const { verify, isLoading, error, isSupported } = usePasskeyVerify({
        ...(routes && {
            routes: {
                options: routes.options.url,
                submit: routes.submit.url,
            },
        }),
        onSuccess: (response) => {
            router.visit(response.redirect ?? '/dashboard');
        },
    });

    if (!isSupported) {
        return null;
    }

    const separatorElement = (
        <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
                <Separator className="w-full bg-[#D6DFE9]" />
            </div>
            <div className="relative flex justify-center text-[11px] tracking-wider uppercase">
                <span className="bg-[#FAFBFD] px-3 font-medium text-slate-400">
                    {separator ?? 'atau'}
                </span>
            </div>
        </div>
    );

    return (
        <>
            {separatorPosition === 'top' && separatorElement}

            <div className="grid gap-2">
                <Button
                    type="button"
                    variant="outline"
                    className="h-10 w-full rounded-lg border-[#D6DFE9] bg-[#F3F5F8] text-xs font-semibold text-[#0F2744] transition hover:border-slate-300 hover:bg-[#E7ECF3]"
                    onClick={verify}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <Spinner />
                    ) : (
                        <KeyRound className="h-4 w-4 text-[#0C6C41]" />
                    )}
                    {isLoading
                        ? (loadingLabel ?? 'Memverifikasi Passkey...')
                        : (label ?? 'Masuk dengan Passkey')}
                </Button>
                {error && (
                    <InputError message={error} className="text-center" />
                )}
            </div>

            {separatorPosition === 'bottom' && separatorElement}
        </>
    );
}
