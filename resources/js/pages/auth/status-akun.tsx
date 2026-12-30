import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    Ban,
    Clock,
    Home,
    LogOut,
    Mail,
    Phone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { home, logout } from '@/routes';
import type { K3HubShared } from '@/types';

type Props = {
    account: {
        name: string;
        email: string;
        identity_number: string | null;
        unit_kerja: string | null;
        status: 'pending' | 'rejected' | 'suspended';
        status_label: string;
        status_reason: string | null;
        registered_at: string | null;
    };
};

export default function StatusAkun({ account }: Props) {
    const { k3hub } = usePage<{ k3hub: K3HubShared }>().props;

    const statusConfig = {
        pending: {
            icon: Clock,
            badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
            iconWrapClass: 'bg-amber-100 text-amber-700',
            heading: 'Akun Anda Sedang Menunggu Persetujuan Admin',
            description:
                'Terima kasih telah mendaftar di K3 Hub Kemnaker. Administrator pengelola sedang meninjau kecocokan data NIP/NIK dan unit kerja Anda sebelum mengaktifkan akses dokumen internal.',
        },
        rejected: {
            icon: Ban,
            badgeClass: 'border-red-200 bg-red-50 text-red-800',
            iconWrapClass: 'bg-red-100 text-red-700',
            heading: 'Permohonan Pendaftaran Akun Ditolak',
            description:
                'Mohon maaf, pendaftaran akun Anda belum dapat disetujui oleh Administrator. Silakan periksa alasan penolakan di bawah atau hubungi pengelola K3 Hub untuk verifikasi data.',
        },
        suspended: {
            icon: AlertTriangle,
            badgeClass: 'border-slate-300 bg-slate-200/80 text-slate-800',
            iconWrapClass: 'bg-slate-200 text-slate-700',
            heading: 'Akun Pegawai Anda Saat Ini Dinonaktifkan',
            description:
                'Akses akun internal Anda sedang dinonaktifkan sementara oleh Administrator (misalnya karena mutasi unit kerja atau penyesuaian kepegawaian). Dokumen publik tetap dapat diakses pada Beranda tanpa masuk.',
        },
    }[account.status];

    const StatusIcon = statusConfig.icon;

    const handleLogout = () => {
        router.post(logout().url);
    };

    return (
        <>
            <Head title="Status Verifikasi Akun" />

            {/* Deep Navy Top Header Band */}
            <section className="portal-hero py-10 text-slate-100 sm:py-14">
                <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
                        Verifikasi Keanggotaan Internal
                    </span>
                    <h1 className="mt-3 font-heading text-2xl font-extrabold sm:text-3xl">
                        Status Akun Pegawai K3 Hub
                    </h1>
                </div>
            </section>

            <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm sm:p-9">
                    <div className="flex flex-col items-center text-center">
                        <div
                            className={`flex size-16 items-center justify-center rounded-2xl ${statusConfig.iconWrapClass}`}
                        >
                            <StatusIcon className="size-8" />
                        </div>

                        <span
                            className={`mt-5 inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusConfig.badgeClass}`}
                        >
                            Status Akun: {account.status_label}
                        </span>

                        <h2 className="mt-4 font-heading text-2xl font-bold text-[#0F2744]">
                            {statusConfig.heading}
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                            {statusConfig.description}
                        </p>
                    </div>

                    {account.status_reason && (
                        <div className="mt-6 rounded-xl border border-red-200/80 bg-red-50/70 p-4">
                            <p className="text-xs font-bold text-red-800">
                                Catatan Administrator
                            </p>
                            <p className="mt-1 text-sm text-red-900">
                                {account.status_reason}
                            </p>
                        </div>
                    )}

                    <div className="mt-6 rounded-xl border border-slate-200 bg-[#F3F5F8] p-5">
                        <h2 className="text-xs font-bold text-slate-600">
                            Ringkasan Identitas Terdaftar
                        </h2>
                        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                            <div>
                                <dt className="text-xs text-slate-600">
                                    Nama Lengkap
                                </dt>
                                <dd className="font-semibold text-[#0F2744]">
                                    {account.name}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-slate-600">
                                    Email
                                </dt>
                                <dd className="font-medium text-slate-700">
                                    {account.email}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-slate-600">
                                    NIP / NIK / ID Pegawai
                                </dt>
                                <dd className="font-medium text-slate-700">
                                    {account.identity_number ?? '-'}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-slate-600">
                                    Unit Kerja
                                </dt>
                                <dd className="font-medium text-slate-700">
                                    {account.unit_kerja ?? '-'}
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
                        <h2 className="text-sm font-bold text-[#0F2744]">
                            Kontak Bantuan &amp; Verifikasi Kemnaker
                        </h2>
                        <p className="mt-1 text-xs text-slate-600">
                            Butuh percepatan aktivasi atau klarifikasi status
                            kepegawaian? Hubungi pengelola internal K3 Hub
                            Kemnaker:
                        </p>
                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-700">
                            <span className="inline-flex items-center gap-1.5">
                                <Phone className="size-4 text-[#0C6C41]" />{' '}
                                {k3hub.contact.phone}
                            </span>
                            <a
                                href={`mailto:${k3hub.contact.email}`}
                                className="inline-flex items-center gap-1.5 font-medium text-[#0F2744] hover:underline"
                            >
                                <Mail className="size-4 text-[#D97706]" />{' '}
                                {k3hub.contact.email}
                            </a>
                        </div>
                    </div>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-between">
                        <Button
                            asChild
                            variant="outline"
                            className="border-slate-300 bg-[#F3F5F8] text-[#0F2744]"
                        >
                            <Link href={home()}>
                                <Home className="mr-2 size-4" /> Kembali ke
                                Beranda Publik
                            </Link>
                        </Button>
                        <Button
                            type="button"
                            onClick={handleLogout}
                            className="bg-[#0F2744] text-slate-100 hover:bg-[#1A365D]"
                        >
                            <LogOut className="mr-2 size-4" /> Keluar Akun
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}
