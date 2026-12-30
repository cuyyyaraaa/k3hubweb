import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import PublicLayout from '@/layouts/public-layout';
import SettingsLayout from '@/layouts/settings/layout';

const appName = import.meta.env.VITE_APP_NAME || 'K3 Hub';

const isPublicPage = (name: string): boolean => {
    return (
        name === 'home' ||
        name === 'welcome' ||
        name === 'tentang' ||
        name === 'struktur-organisasi' ||
        name === 'hubungi-kami' ||
        name === 'bantuan' ||
        name === 'faq' ||
        name.startsWith('dokumen-k3/') ||
        name.startsWith('informasi/') ||
        name.startsWith('pembinaan/') ||
        name.startsWith('layanan/') ||
        name.startsWith('artikel/')
    );
};

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case isPublicPage(name):
                return PublicLayout;
            case name === 'auth/status-akun':
                return PublicLayout;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
                <Toaster position="top-right" richColors />
            </TooltipProvider>
        );
    },
    progress: {
        color: '#0C6C41',
    },
});

initializeTheme();
