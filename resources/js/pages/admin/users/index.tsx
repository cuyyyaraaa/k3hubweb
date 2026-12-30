import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    AlertCircle,
    CheckCircle2,
    ClipboardCheck,
    Copy,
    KeyRound,
    PenSquare,
    Shield,
    UserCheck,
    UserCog,
    UserX,
    XCircle,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { K3SearchBar } from '@/components/k3-search-bar';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
    approve,
    index as adminUsersIndex,
    reactivate,
    reject,
    resetPassword,
    suspend,
    toggleRole,
} from '@/routes/admin/users';
import type { Auth, Paginated } from '@/types';

type UserRow = {
    id: number;
    name: string;
    email: string;
    identity_number: string | null;
    unit_kerja: string | null;
    status: 'pending' | 'active' | 'rejected' | 'suspended';
    status_label: string;
    status_reason: string | null;
    role: string | null;
    role_label: string | null;
    is_admin: boolean;
    is_writer: boolean;
    is_reviewer: boolean;
    approver_name: string | null;
    approved_at: string | null;
    created_at: string | null;
};

type RoleFilterOption = {
    value: string;
    label: string;
};

type Props = {
    users: Paginated<UserRow>;
    counts: {
        all: number;
        pending: number;
        active: number;
        rejected: number;
        suspended: number;
    };
    unitKerjaOptions: string[];
    roleFilterOptions: RoleFilterOption[];
    filters: {
        q: string;
        status: string;
        unit_kerja: string;
        role: string;
    };
    temporaryPasswordNotice?: {
        userName: string;
        email: string;
        password: string;
    } | null;
};

const baseRoleOptions = [
    {
        name: 'admin',
        label: 'Administrator Direktorat',
        description:
            'Akses penuh manajemen pengguna, dokumen, artikel, FAQ, bantuan, dan konfigurasi.',
    },
    {
        name: 'member',
        label: 'Pegawai / Penguji K3',
        description:
            'Peran dasar pegawai terverifikasi (Dasbor, Acara Rutin, Dokumen Internal). Dapat diberi tugas tambahan web di bawah.',
    },
] as const;

export default function AdminUsersIndex({
    users,
    counts,
    unitKerjaOptions,
    roleFilterOptions,
    filters,
    temporaryPasswordNotice,
}: Props) {
    const { auth } = usePage<{ auth: Auth }>().props;
    const currentUser = auth.user;

    const [q, setQ] = useState(filters.q);
    const [reasonModal, setReasonModal] = useState<{
        mode: 'reject' | 'suspend';
        user: UserRow;
    } | null>(null);
    const [reasonText, setReasonText] = useState('');
    const [roleModalUser, setRoleModalUser] = useState<UserRow | null>(null);
    const [selectedRole, setSelectedRole] = useState<'admin' | 'member'>(
        'member',
    );
    const [editIsWriter, setEditIsWriter] = useState(false);
    const [editIsReviewer, setEditIsReviewer] = useState(false);

    const applyFilter = (patch: Partial<Props['filters']>) => {
        const next = { ...filters, ...patch };
        const clean: Record<string, string> = {};
        Object.entries(next).forEach(([k, v]) => {
            if (v) {
                clean[k] = v;
            }
        });
        router.get(adminUsersIndex().url, clean, { preserveState: true });
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        applyFilter({ q });
    };

    const submitReasonAction = (e: FormEvent) => {
        e.preventDefault();
        if (!reasonModal) {
            return;
        }
        const endpoint =
            reasonModal.mode === 'reject'
                ? reject(reasonModal.user.id).url
                : suspend(reasonModal.user.id).url;

        router.post(
            endpoint,
            { status_reason: reasonText },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setReasonModal(null);
                    setReasonText('');
                },
            },
        );
    };

    const openRoleModal = (u: UserRow) => {
        setRoleModalUser(u);
        setSelectedRole(u.is_admin ? 'admin' : 'member');
        setEditIsWriter(u.is_writer);
        setEditIsReviewer(u.is_reviewer);
    };

    const submitRoleChange = (e: FormEvent) => {
        e.preventDefault();
        if (!roleModalUser) {
            return;
        }
        router.post(
            toggleRole(roleModalUser.id).url,
            {
                role: selectedRole,
                is_writer: selectedRole === 'member' ? editIsWriter : false,
                is_reviewer: selectedRole === 'member' ? editIsReviewer : false,
            },
            {
                preserveScroll: true,
                onSuccess: () => setRoleModalUser(null),
            },
        );
    };

    const copyPassword = (pw: string) => {
        void navigator.clipboard.writeText(pw);
        toast.success('Kata sandi sementara disalin ke papan klip.');
    };

    const statusTabs = [
        { key: '', label: 'Semua', count: counts.all },
        { key: 'pending', label: 'Menunggu', count: counts.pending },
        { key: 'active', label: 'Aktif', count: counts.active },
        { key: 'rejected', label: 'Ditolak', count: counts.rejected },
        { key: 'suspended', label: 'Dinonaktifkan', count: counts.suspended },
    ];

    return (
        <>
            <Head title="Manajemen & Persetujuan Pengguna" />

            <div className="space-y-6 p-4 sm:p-6">
                <div>
                    <h1 className="font-heading text-2xl font-bold text-[#0F2744]">
                        Manajemen Pengguna &amp; Persetujuan Pegawai
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Verifikasi pendaftar baru berdasarkan NIP/NIK dan unit
                        kerja, kelola status aktif, reset kata sandi manual,
                        serta atur peran Administrator.
                    </p>
                </div>

                {temporaryPasswordNotice && (
                    <div className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-950 sm:flex-row sm:items-center">
                        <div>
                            <p className="font-bold">
                                Kata Sandi Sementara untuk{' '}
                                {temporaryPasswordNotice.userName} (
                                {temporaryPasswordNotice.email})
                            </p>
                            <p className="mt-0.5 text-xs text-emerald-800">
                                Salin dan sampaikan kata sandi ini kepada
                                pegawai yang bersangkutan. Nilai tidak
                                ditampilkan ulang setelah halaman dimuat ulang.
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <code className="rounded-lg border border-emerald-300 bg-[#FAFBFD] px-3 py-1.5 font-mono text-sm font-bold text-[#0F2744]">
                                {temporaryPasswordNotice.password}
                            </code>
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                    copyPassword(
                                        temporaryPasswordNotice.password,
                                    )
                                }
                                className="border-emerald-300 bg-[#FAFBFD]"
                            >
                                <Copy className="mr-1 size-3.5" /> Salin
                            </Button>
                        </div>
                    </div>
                )}

                {/* Status Tabs & Search */}
                <div className="space-y-4 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4">
                    <div className="flex flex-wrap gap-1.5">
                        {statusTabs.map((tab) => (
                            <button
                                key={tab.key || 'all'}
                                type="button"
                                onClick={() => applyFilter({ status: tab.key })}
                                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                                    filters.status === tab.key
                                        ? 'bg-[#0F2744] text-slate-100'
                                        : 'bg-[#E9EEF5] text-slate-700 hover:bg-slate-300/70'
                                }`}
                            >
                                <span>{tab.label}</span>
                                <span className="py-0.2 rounded-full bg-black/15 px-1.5 text-[10px]">
                                    {tab.count}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <K3SearchBar
                            value={q}
                            onChange={setQ}
                            onSubmit={handleSearch}
                            onClear={() => {
                                setQ('');
                                applyFilter({ q: '' });
                            }}
                            placeholder="Cari nama, email, atau NIP/NIK..."
                            size="sm"
                            className="flex-1"
                        />

                        <div className="flex flex-col gap-2 sm:flex-row">
                            <div className="w-full lg:w-56">
                                <K3Select
                                    value={filters.role}
                                    onValueChange={(val) =>
                                        applyFilter({ role: val })
                                    }
                                    emptyOptionLabel="Semua Peran & Tugas"
                                    options={roleFilterOptions}
                                />
                            </div>
                            <div className="w-full lg:w-64">
                                <K3Select
                                    value={filters.unit_kerja}
                                    onValueChange={(val) =>
                                        applyFilter({ unit_kerja: val })
                                    }
                                    emptyOptionLabel="Semua Unit Kerja"
                                    options={unitKerjaOptions.map((unit) => ({
                                        value: unit,
                                        label: unit,
                                    }))}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Users Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-[#FAFBFD]">
                    <table className="w-full table-auto text-left text-xs sm:text-sm">
                        <thead className="border-b border-slate-200 bg-[#EDF1F7] text-[11px] font-bold text-slate-600 uppercase">
                            <tr>
                                <th className="px-3 py-3">
                                    Pegawai &amp; Identitas
                                </th>
                                <th className="w-40 px-3 py-3">
                                    Status &amp; Peran
                                </th>
                                <th className="px-3 py-3 text-right">
                                    Tindakan
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {users.data.map((u) => (
                                <tr
                                    key={u.id}
                                    className="hover:bg-[#F3F5F8]/70"
                                >
                                    <td className="px-3 py-3 align-top">
                                        <div className="font-semibold text-[#0F2744]">
                                            {u.name}
                                        </div>
                                        <div className="text-xs break-all text-slate-600">
                                            {u.email}
                                        </div>
                                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-600">
                                            <span className="font-mono font-semibold text-[#0F2744]">
                                                {u.identity_number ?? '-'}
                                            </span>
                                            <span>&bull;</span>
                                            <span>{u.unit_kerja ?? '-'}</span>
                                        </div>
                                    </td>
                                    <td className="px-3 py-3 align-top">
                                        <div className="flex flex-wrap items-center gap-1.5">
                                            <span
                                                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                                                    u.status === 'active'
                                                        ? 'bg-emerald-100 text-emerald-800'
                                                        : u.status === 'pending'
                                                          ? 'bg-amber-100 text-amber-800'
                                                          : u.status ===
                                                              'rejected'
                                                            ? 'bg-red-100 text-red-800'
                                                            : 'bg-slate-200 text-slate-700'
                                                }`}
                                            >
                                                {u.status_label}
                                            </span>
                                            <span
                                                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                                                    u.is_admin
                                                        ? 'bg-[#0F2744] text-slate-100'
                                                        : 'bg-slate-200/80 text-slate-700'
                                                }`}
                                            >
                                                {u.is_admin && (
                                                    <Shield className="size-3" />
                                                )}
                                                {u.role_label ??
                                                    'Pegawai / Penguji K3'}
                                            </span>
                                            {u.is_writer && (
                                                <span className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                                                    <PenSquare className="size-3" />
                                                    Writer
                                                </span>
                                            )}
                                            {u.is_reviewer && (
                                                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-[#0C6C41] px-2 py-0.5 text-[11px] font-semibold text-slate-100">
                                                    <ClipboardCheck className="size-3" />
                                                    Reviewer
                                                </span>
                                            )}
                                        </div>
                                        {u.status_reason && (
                                            <p className="mt-1.5 text-xs text-red-700">
                                                Alasan: {u.status_reason}
                                            </p>
                                        )}
                                    </td>
                                    <td className="px-3 py-3 text-right align-top">
                                        <div className="flex flex-wrap justify-end gap-1.5">
                                            {u.status === 'pending' && (
                                                <>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        onClick={() =>
                                                            router.post(
                                                                approve(u.id)
                                                                    .url,
                                                                {},
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            )
                                                        }
                                                        className="bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                                                    >
                                                        <CheckCircle2 className="mr-1 size-3.5" />{' '}
                                                        Setujui
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() => {
                                                            setReasonText('');
                                                            setReasonModal({
                                                                mode: 'reject',
                                                                user: u,
                                                            });
                                                        }}
                                                    >
                                                        <XCircle className="mr-1 size-3.5" />{' '}
                                                        Tolak
                                                    </Button>
                                                </>
                                            )}

                                            {u.status === 'active' &&
                                                u.id !== currentUser?.id && (
                                                    <>
                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() =>
                                                                openRoleModal(u)
                                                            }
                                                            className="cursor-pointer border-slate-300 bg-[#F3F5F8] text-xs"
                                                        >
                                                            <UserCog className="mr-1 size-3.5" />
                                                            Atur Peran
                                                        </Button>

                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() =>
                                                                router.post(
                                                                    resetPassword(
                                                                        u.id,
                                                                    ).url,
                                                                    {},
                                                                    {
                                                                        preserveScroll: true,
                                                                    },
                                                                )
                                                            }
                                                            className="border-slate-300 bg-[#F3F5F8] text-xs"
                                                        >
                                                            <KeyRound className="mr-1 size-3.5" />{' '}
                                                            Reset Sandi
                                                        </Button>

                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => {
                                                                setReasonText(
                                                                    '',
                                                                );
                                                                setReasonModal({
                                                                    mode: 'suspend',
                                                                    user: u,
                                                                });
                                                            }}
                                                            className="border-red-200 bg-red-50 text-xs text-red-700 hover:bg-red-100"
                                                        >
                                                            <UserX className="mr-1 size-3.5" />{' '}
                                                            Nonaktifkan
                                                        </Button>
                                                    </>
                                                )}

                                            {(u.status === 'rejected' ||
                                                u.status === 'suspended') && (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    onClick={() =>
                                                        router.post(
                                                            reactivate(u.id)
                                                                .url,
                                                            {},
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                    className="bg-[#0F2744] text-slate-100 hover:bg-[#1A365D]"
                                                >
                                                    <UserCheck className="mr-1 size-3.5" />{' '}
                                                    Aktifkan Kembali
                                                </Button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {users.data.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={3}
                                        className="px-4 py-10 text-center text-sm text-slate-500"
                                    >
                                        Tidak ada data pengguna yang cocok
                                        dengan filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {users.last_page > 1 && (
                    <div className="flex flex-wrap justify-center gap-1.5">
                        {users.links.map((link, idx) =>
                            link.url ? (
                                <Link
                                    key={idx}
                                    href={link.url}
                                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                                        link.active
                                            ? 'bg-[#0F2744] text-slate-100'
                                            : 'border border-slate-200 bg-[#FAFBFD] text-slate-700'
                                    }`}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ) : null,
                        )}
                    </div>
                )}
            </div>

            {/* Role Assignment Dialog (Light & Dark Mode Contrast Safe) */}
            <Dialog
                open={roleModalUser !== null}
                onOpenChange={(open) => !open && setRoleModalUser(null)}
            >
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>
                            Atur Peran Pengguna: {roleModalUser?.name}
                        </DialogTitle>
                        <DialogDescription>
                            Tentukan peran utama akun serta tugas tambahan
                            redaksi web (khusus portal K3 Hub).
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submitRoleChange} className="space-y-5">
                        {/* Section 1: Base Role */}
                        <div className="space-y-2.5">
                            <p className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                                1. Peran Utama Akun
                            </p>
                            {baseRoleOptions.map((option) => {
                                const isChosen = selectedRole === option.name;
                                return (
                                    <label
                                        key={option.name}
                                        className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition focus-within:ring-2 focus-within:ring-[#0C6C41] ${
                                            isChosen
                                                ? 'border-[#0C6C41] bg-[#0C6C41]/10 ring-1 ring-[#0C6C41]/30 dark:border-emerald-500 dark:bg-emerald-500/15'
                                                : 'border-border bg-muted/50 hover:border-foreground/25 hover:bg-muted'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="role"
                                            value={option.name}
                                            checked={isChosen}
                                            onChange={() =>
                                                setSelectedRole(option.name)
                                            }
                                            className="mt-1 size-4 accent-[#0C6C41]"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="font-heading text-sm font-bold text-foreground">
                                                {option.label}
                                            </div>
                                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                                {option.description}
                                            </p>
                                        </div>
                                    </label>
                                );
                            })}
                        </div>

                        {/* Section 2: Additive Web Editorial Flags */}
                        <div className="space-y-2.5 border-t border-border pt-4">
                            <div>
                                <p className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                                    2. Tugas Tambahan Redaksi Web
                                </p>
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                    Jabatan khusus pengelolaan artikel &amp;
                                    agenda di web ini, bukan jabatan struktural
                                    direktorat (boleh merangkap).
                                </p>
                            </div>

                            {selectedRole === 'admin' ? (
                                <div className="rounded-xl border border-border bg-muted/60 p-3.5 text-xs text-muted-foreground">
                                    <strong className="text-foreground">
                                        Administrator Direktorat
                                    </strong>{' '}
                                    otomatis memiliki akses penuh redaksi
                                    (tulis, tinjau, dan terbitkan) tanpa perlu
                                    tugas tambahan terpisah.
                                </div>
                            ) : (
                                <div className="space-y-2.5">
                                    <label
                                        htmlFor="role-flag-writer"
                                        className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition focus-within:ring-2 focus-within:ring-[#0C6C41] ${
                                            editIsWriter
                                                ? 'border-amber-500/70 bg-amber-500/10 ring-1 ring-amber-500/25'
                                                : 'border-border bg-muted/50 hover:border-foreground/25 hover:bg-muted'
                                        }`}
                                    >
                                        <Checkbox
                                            id="role-flag-writer"
                                            checked={editIsWriter}
                                            onCheckedChange={(checked) =>
                                                setEditIsWriter(
                                                    Boolean(checked),
                                                )
                                            }
                                            className="mt-0.5"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-1.5 font-heading text-sm font-bold text-foreground">
                                                <PenSquare className="size-3.5 text-amber-600 dark:text-amber-400" />
                                                Penulis Artikel (Writer)
                                            </div>
                                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                                Dapat menulis draf Artikel &amp;
                                                Agenda, mengajukan ke Reviewer,
                                                dan memperbaiki naskah yang
                                                dikembalikan.
                                            </p>
                                        </div>
                                    </label>

                                    <label
                                        htmlFor="role-flag-reviewer"
                                        className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition focus-within:ring-2 focus-within:ring-[#0C6C41] ${
                                            editIsReviewer
                                                ? 'border-[#0C6C41] bg-[#0C6C41]/10 ring-1 ring-[#0C6C41]/25 dark:border-emerald-500 dark:bg-emerald-500/15'
                                                : 'border-border bg-muted/50 hover:border-foreground/25 hover:bg-muted'
                                        }`}
                                    >
                                        <Checkbox
                                            id="role-flag-reviewer"
                                            checked={editIsReviewer}
                                            onCheckedChange={(checked) =>
                                                setEditIsReviewer(
                                                    Boolean(checked),
                                                )
                                            }
                                            className="mt-0.5"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-1.5 font-heading text-sm font-bold text-foreground">
                                                <ClipboardCheck className="size-3.5 text-[#0C6C41] dark:text-emerald-400" />
                                                Peninjau Artikel (Reviewer)
                                            </div>
                                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                                Dapat meninjau naskah Writer,
                                                meminta revisi, dan langsung
                                                menerbitkan artikel ke publik.
                                            </p>
                                        </div>
                                    </label>

                                    {editIsWriter && editIsReviewer && (
                                        <div className="flex items-start gap-2 rounded-xl border border-sky-500/40 bg-sky-500/10 p-3 text-xs text-foreground">
                                            <AlertCircle className="mt-0.5 size-4 shrink-0 text-sky-600 dark:text-sky-400" />
                                            <span>
                                                Pengguna merangkap{' '}
                                                <strong>
                                                    Writer &amp; Reviewer
                                                </strong>
                                                : dapat menulis dan meninjau
                                                naskah penulis lain, namun{' '}
                                                <strong>
                                                    tidak dapat menyetujui
                                                    artikel tulisannya sendiri
                                                </strong>
                                                .
                                            </span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setRoleModalUser(null)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                className="cursor-pointer bg-[#0C6C41] text-slate-100 hover:bg-[#095633]"
                            >
                                Simpan Peran
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Reject / Suspend Reason Dialog */}
            <Dialog
                open={reasonModal !== null}
                onOpenChange={(open) => !open && setReasonModal(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {reasonModal?.mode === 'reject'
                                ? `Tolak Pendaftaran: ${reasonModal.user.name}`
                                : `Nonaktifkan Akun: ${reasonModal?.user.name}`}
                        </DialogTitle>
                        <DialogDescription>
                            Tuliskan alasan yang jelas (akan ditampilkan pada
                            halaman status akun pengguna).
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submitReasonAction} className="space-y-4">
                        <div className="grid gap-1.5">
                            <Label htmlFor="status_reason">
                                Alasan Keputusan
                            </Label>
                            <textarea
                                id="status_reason"
                                required
                                minLength={5}
                                rows={3}
                                value={reasonText}
                                onChange={(e) => setReasonText(e.target.value)}
                                placeholder="Contoh: NIP tidak ditemukan dalam daftar kepegawaian / mutasi ke unit lain."
                                className="w-full rounded-lg border border-input bg-[#F3F5F8] p-2.5 text-sm"
                            />
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setReasonModal(null)}
                            >
                                Batal
                            </Button>
                            <Button type="submit" variant="destructive">
                                {reasonModal?.mode === 'reject'
                                    ? 'Konfirmasi Penolakan'
                                    : 'Nonaktifkan Akun'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminUsersIndex.layout = {
    breadcrumbs: [
        {
            title: 'Persetujuan Pengguna',
            href: adminUsersIndex(),
        },
    ],
};
