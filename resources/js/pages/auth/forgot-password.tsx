import { Form, Head, usePage } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { login } from '@/routes';
import { email } from '@/routes/password';
import type { K3HubShared } from '@/types';

export default function ForgotPassword({ status }: { status?: string }) {
    const { k3hub } = usePage<{ k3hub: K3HubShared }>().props;

    return (
        <>
            <Head title="Lupa Kata Sandi" />

            {status && (
                <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-center text-sm font-medium text-emerald-800">
                    {status}
                </div>
            )}

            <div className="mb-4 rounded-lg border border-slate-200 bg-[#F3F5F8] p-3 text-xs leading-relaxed text-slate-600">
                Apabila reset via email tidak tersedia pada lingkungan
                lokal/internal, silakan hubungi Administrator K3 Hub Kemnaker (
                <span className="font-semibold text-[#0F2744]">
                    {k3hub.contact.email}
                </span>
                ) untuk meminta <strong>Reset Kata Sandi Manual</strong>.
            </div>

            <div className="space-y-5">
                <Form {...email.form()}>
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="email">
                                    Alamat Email Terdaftar
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    autoComplete="off"
                                    autoFocus
                                    placeholder="nama@kemnaker.go.id"
                                    className="bg-[#F3F5F8]"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="mt-5">
                                <Button
                                    className="w-full bg-[#0F2744] text-slate-100 hover:bg-[#1A365D]"
                                    disabled={processing}
                                    data-test="email-password-reset-link-button"
                                >
                                    {processing && (
                                        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                                    )}
                                    Kirim Tautan Atur Ulang Sandi
                                </Button>
                            </div>
                        </>
                    )}
                </Form>

                <div className="space-x-1 border-t border-slate-200 pt-4 text-center text-sm text-slate-600">
                    <span>Kembali ke halaman</span>
                    <TextLink
                        href={login()}
                        className="font-semibold text-[#0C6C41]"
                    >
                        Masuk
                    </TextLink>
                </div>
            </div>
        </>
    );
}

ForgotPassword.layout = {
    title: 'Lupa Kata Sandi',
    description:
        'Masukkan email akun Anda atau hubungi Administrator K3 Hub Kemnaker untuk reset manual.',
};
