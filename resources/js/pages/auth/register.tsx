import { Form, Head } from '@inertiajs/react';
import { IdCard, Lock, Mail, User } from 'lucide-react';
import InputError from '@/components/input-error';
import { K3Select } from '@/components/k3-select';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
    unitKerjaOptions: string[];
};

export default function Register({ passwordRules, unitKerjaOptions }: Props) {
    return (
        <>
            <Head title="Daftar" />

            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-3"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="grid gap-1 sm:col-span-2">
                                <Label
                                    htmlFor="name"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Nama Lengkap
                                </Label>
                                <div className="relative">
                                    <User className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="name"
                                        type="text"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="name"
                                        name="name"
                                        placeholder="Nama lengkap beserta gelar"
                                        className="h-9 rounded-lg border-[#D6DFE9] bg-[#F3F5F8]/80 pl-10 text-sm text-[#0F172A] transition placeholder:text-slate-400 focus:border-[#0F2744] focus:bg-[#FAFBFD]"
                                    />
                                </div>
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-1">
                                <Label
                                    htmlFor="identity_number"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    NIP / NIK
                                </Label>
                                <div className="relative">
                                    <IdCard className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="identity_number"
                                        type="text"
                                        required
                                        tabIndex={2}
                                        name="identity_number"
                                        placeholder="Nomor identitas"
                                        className="h-9 rounded-lg border-[#D6DFE9] bg-[#F3F5F8]/80 pl-10 text-sm text-[#0F172A] transition placeholder:text-slate-400 focus:border-[#0F2744] focus:bg-[#FAFBFD]"
                                    />
                                </div>
                                <InputError message={errors.identity_number} />
                            </div>

                            <div className="grid gap-1">
                                <Label
                                    htmlFor="email"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Email Pegawai
                                </Label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="email"
                                        type="email"
                                        required
                                        tabIndex={3}
                                        autoComplete="email"
                                        name="email"
                                        placeholder="nama@kemnaker.go.id"
                                        className="h-9 rounded-lg border-[#D6DFE9] bg-[#F3F5F8]/80 pl-10 text-sm text-[#0F172A] transition placeholder:text-slate-400 focus:border-[#0F2744] focus:bg-[#FAFBFD]"
                                    />
                                </div>
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid min-w-0 gap-1 sm:col-span-2">
                                <Label
                                    htmlFor="unit_kerja"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Unit Kerja
                                </Label>
                                <K3Select
                                    id="unit_kerja"
                                    name="unit_kerja"
                                    required
                                    placeholder="Pilih unit kerja Direktorat / Balai K3"
                                    triggerClassName="min-h-9 rounded-lg border-[#D6DFE9] bg-[#F3F5F8]/80 px-3.5 text-sm font-normal"
                                    options={unitKerjaOptions.map((unit) => ({
                                        value: unit,
                                        label: unit,
                                    }))}
                                />
                                <InputError message={errors.unit_kerja} />
                            </div>

                            <div className="grid gap-1">
                                <Label
                                    htmlFor="password"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Kata Sandi
                                </Label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-slate-400" />
                                    <PasswordInput
                                        id="password"
                                        required
                                        tabIndex={4}
                                        autoComplete="new-password"
                                        name="password"
                                        placeholder="Min. 8 karakter"
                                        passwordrules={passwordRules}
                                        className="h-9 rounded-lg border-[#D6DFE9] bg-[#F3F5F8]/80 pl-10 text-sm text-[#0F172A] transition placeholder:text-slate-400 focus:border-[#0F2744] focus:bg-[#FAFBFD]"
                                    />
                                </div>
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-1">
                                <Label
                                    htmlFor="password_confirmation"
                                    className="text-xs font-semibold text-[#0F2744]"
                                >
                                    Konfirmasi Sandi
                                </Label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-slate-400" />
                                    <PasswordInput
                                        id="password_confirmation"
                                        required
                                        tabIndex={5}
                                        autoComplete="new-password"
                                        name="password_confirmation"
                                        placeholder="Ulangi kata sandi"
                                        passwordrules={passwordRules}
                                        className="h-9 rounded-lg border-[#D6DFE9] bg-[#F3F5F8]/80 pl-10 text-sm text-[#0F172A] transition placeholder:text-slate-400 focus:border-[#0F2744] focus:bg-[#FAFBFD]"
                                    />
                                </div>
                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="mt-0.5 h-9.5 w-full rounded-lg bg-[#0C6C41] text-sm font-semibold text-[#F8FAFC] shadow-xs transition hover:bg-[#095633]"
                            tabIndex={6}
                            data-test="register-user-button"
                        >
                            {processing && <Spinner />}
                            Daftar Akun Pegawai
                        </Button>

                        <p className="text-center text-xs text-[#475569]">
                            Sudah punya akun?{' '}
                            <TextLink
                                href={login()}
                                tabIndex={7}
                                className="font-semibold text-[#0F2744] no-underline hover:underline"
                            >
                                Masuk sekarang
                            </TextLink>
                        </p>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = {
    title: 'Daftar Akun Pegawai',
    description:
        'Lengkapi data pegawai dan unit kerja. Akun akan aktif setelah disetujui Administrator.',
};
