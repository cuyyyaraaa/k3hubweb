import { Form, Head } from '@inertiajs/react';
import { Lock, Mail } from 'lucide-react';
import InputError from '@/components/input-error';
import PasskeyVerify from '@/components/passkey-verify';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Masuk" />

            {status && (
                <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-center text-xs font-medium text-emerald-800">
                    {status}
                </div>
            )}

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-4"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-4">
                            <div className="grid gap-1.5">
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
                                        name="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        placeholder="nama@kemnaker.go.id"
                                        className="h-10 rounded-lg border-[#D6DFE9] bg-[#F3F5F8]/80 pl-10 text-sm text-[#0F172A] transition placeholder:text-slate-400 focus:border-[#0F2744] focus:bg-[#FAFBFD]"
                                    />
                                </div>
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-1.5">
                                <div className="flex items-center justify-between gap-2">
                                    <Label
                                        htmlFor="password"
                                        className="text-xs font-semibold text-[#0F2744]"
                                    >
                                        Kata Sandi
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="text-xs font-semibold text-[#0C6C41] no-underline transition hover:underline"
                                            tabIndex={5}
                                        >
                                            Lupa sandi?
                                        </TextLink>
                                    )}
                                </div>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-slate-400" />
                                    <PasswordInput
                                        id="password"
                                        name="password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        placeholder="Masukkan kata sandi"
                                        className="h-10 rounded-lg border-[#D6DFE9] bg-[#F3F5F8]/80 pl-10 text-sm text-[#0F172A] transition placeholder:text-slate-400 focus:border-[#0F2744] focus:bg-[#FAFBFD]"
                                    />
                                </div>
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center gap-2 pt-0.5">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                />
                                <Label
                                    htmlFor="remember"
                                    className="cursor-pointer text-xs font-medium text-[#475569]"
                                >
                                    Ingat sesi saya pada perangkat ini
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-1 h-10 w-full rounded-lg bg-[#0F2744] text-sm font-semibold text-[#F8FAFC] shadow-xs transition hover:bg-[#1A365D]"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && <Spinner />}
                                Masuk ke K3 Hub
                            </Button>
                        </div>
                    </>
                )}
            </Form>

            <PasskeyVerify
                label="Masuk dengan Passkey Perangkat"
                loadingLabel="Memverifikasi Passkey..."
                separator="atau"
                separatorPosition="top"
            />

            <p className="mt-5 text-center text-xs text-[#475569]">
                Belum memiliki akun pegawai?{' '}
                <TextLink
                    href={register()}
                    tabIndex={6}
                    className="font-semibold text-[#0C6C41] no-underline hover:underline"
                >
                    Daftar sekarang
                </TextLink>
            </p>
        </>
    );
}

Login.layout = {
    title: 'Masuk ke Akun Anda',
    description:
        'Masukkan email dan kata sandi akun K3 Hub untuk mengakses layanan internal.',
};
