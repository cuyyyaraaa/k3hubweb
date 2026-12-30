import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { home, login, register } from '@/routes';
import type { AuthLayoutProps, K3HubShared } from '@/types';

export default function AuthLayout({
    title = '',
    description = '',
    children,
}: AuthLayoutProps) {
    const { props, url } = usePage<{ k3hub?: K3HubShared }>();
    const pathname = url.split('?')[0];
    const isLogin = pathname === '/login' || pathname.startsWith('/login/');
    const isRegister =
        pathname === '/register' || pathname.startsWith('/register/');
    const k3hub = props.k3hub;

    return (
        <div className="portal grid h-dvh w-full overflow-y-auto bg-white text-[#0F172A] lg:grid-cols-[40fr_60fr] lg:overflow-hidden">
            {/* Left Column (40%): Clean Visual Sidebar */}
            <aside className="hidden h-dvh bg-[#F3F5F8] p-3 lg:block">
                <div className="portal-hero relative h-full w-full overflow-hidden rounded-2xl border border-[#D6DFE9]">
                    <img
                        src="/images/gedung-kemnaker.jpg"
                        alt="Gedung Kementerian Ketenagakerjaan Republik Indonesia"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[68%_center] opacity-70"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B2A52]/70 via-[#0B4F8A]/20 to-[#0B2A52]/90"
                    />

                    {/* Top-Left Logo K3 Hub */}
                    <Link
                        href={home()}
                        className="group absolute top-5 left-5 z-10 inline-flex items-center gap-2.5 focus-visible:outline-none"
                    >
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/95 p-1 shadow-sm">
                            <img
                                src="/images/logo-k3.png"
                                alt="Logo K3 Hub"
                                className="size-full object-contain"
                            />
                        </div>
                        <span className="font-heading text-lg font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(11,31,58,0.65)] transition group-hover:text-amber-200">
                            {k3hub?.brand ?? 'K3 Hub'}
                        </span>
                    </Link>

                    {/* Bottom-Right Pusat Informasi K3 + Accent Rule */}
                    <div className="absolute right-6 bottom-6 z-10 flex flex-col items-end text-right">
                        <p className="font-heading text-2xl leading-tight font-extrabold tracking-tight text-slate-50 drop-shadow-[0_2px_18px_rgba(11,31,58,0.65)] xl:text-[28px]">
                            Pusat Informasi{' '}
                            <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400 bg-clip-text text-transparent">
                                K3
                            </span>
                        </p>
                        <div
                            aria-hidden="true"
                            className="mt-2.5 h-1 w-16 rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-400"
                        />
                    </div>
                </div>
            </aside>

            {/* Right Column (60%): Minimalist Clean Light Form Panel */}
            <div className="flex min-h-full flex-col justify-between px-5 py-4 sm:px-10 sm:py-5 lg:h-dvh lg:overflow-y-auto lg:px-12">
                {/* Top Header Bar */}
                <header className="flex shrink-0 items-center justify-between gap-4 lg:justify-end">
                    <Link
                        href={home()}
                        className="group inline-flex items-center gap-2.5 focus-visible:outline-none lg:hidden"
                    >
                        <img
                            src="/images/logo-k3.png"
                            alt="Logo K3 Hub"
                            className="size-7 shrink-0 object-contain"
                        />
                        <span className="font-heading text-sm font-extrabold tracking-tight text-[#0F2744] transition group-hover:text-[#0C6C41]">
                            {k3hub?.brand ?? 'K3 Hub'}
                        </span>
                    </Link>

                    <Link
                        href={home()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6DFE9] bg-[#F3F5F8] px-3 py-1.5 text-xs font-semibold text-[#0F2744] transition hover:border-slate-300 hover:bg-[#E7ECF3]"
                    >
                        <ArrowLeft className="size-3.5" />
                        Beranda
                    </Link>
                </header>

                {/* Center Form Container */}
                <main
                    className={`mx-auto my-auto w-full py-3 ${
                        isRegister ? 'max-w-[34rem]' : 'max-w-[27rem]'
                    }`}
                >
                    {(isLogin || isRegister) && (
                        <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl border border-[#D6DFE9] bg-[#F3F5F8] p-1">
                            <Link
                                href={login()}
                                className={`rounded-lg px-4 py-2.5 text-center text-xs font-bold transition ${
                                    isLogin
                                        ? 'bg-[#0F2744] text-[#F8FAFC] shadow-xs'
                                        : 'text-[#475569] hover:text-[#0F2744]'
                                }`}
                            >
                                Masuk
                            </Link>
                            <Link
                                href={register()}
                                className={`rounded-lg px-4 py-2.5 text-center text-xs font-bold transition ${
                                    isRegister
                                        ? 'bg-[#0C6C41] text-[#F8FAFC] shadow-xs'
                                        : 'text-[#475569] hover:text-[#0F2744]'
                                }`}
                            >
                                Daftar
                            </Link>
                        </div>
                    )}

                    <div className="mb-4">
                        <h1 className="font-heading text-xl font-extrabold tracking-tight text-[#0F2744] sm:text-2xl">
                            {title}
                        </h1>
                        {description && (
                            <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
                                {description}
                            </p>
                        )}
                    </div>

                    {children}
                </main>

                {/* Subtle Footer */}
                <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-[#D6DFE9]/70 pt-3 text-xs text-[#475569]">
                    <span>
                        {k3hub?.ministry ??
                            'Kementerian Ketenagakerjaan Republik Indonesia'}
                    </span>
                </footer>
            </div>
        </div>
    );
}
