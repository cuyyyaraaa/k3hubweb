import { Form, Head, usePage } from '@inertiajs/react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import DeleteUser from '@/components/delete-user';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/profile';
import type { Auth } from '@/types';

type PageProps = {
    auth: Auth;
    unitKerjaOptions: string[];
};

export default function Profile() {
    const { auth, unitKerjaOptions } = usePage<PageProps>().props;
    const user = auth.user!;

    return (
        <>
            <Head title="Pengaturan Profil" />

            <h1 className="sr-only">Pengaturan Profil</h1>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Informasi Profil Pegawai"
                    description="Perbarui nama lengkap, NIP/NIK/ID Pegawai, unit kerja, dan alamat email Anda."
                />

                <Form
                    {...ProfileController.update.form()}
                    options={{
                        preserveScroll: true,
                    }}
                    className="space-y-5"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-1.5">
                                <Label htmlFor="name">Nama Lengkap</Label>
                                <Input
                                    id="name"
                                    className="mt-1 block w-full bg-[#FAFBFD]"
                                    defaultValue={user.name}
                                    name="name"
                                    required
                                    autoComplete="name"
                                    placeholder="Nama lengkap beserta gelar"
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-1.5">
                                <Label htmlFor="identity_number">
                                    NIP / NIK / ID Pegawai
                                </Label>
                                <Input
                                    id="identity_number"
                                    className="mt-1 block w-full bg-[#FAFBFD]"
                                    defaultValue={user.identity_number ?? ''}
                                    name="identity_number"
                                    required
                                    placeholder="NIP ASN / PPPK / NIK"
                                />
                                <InputError message={errors.identity_number} />
                            </div>

                            <div className="grid gap-1.5">
                                <Label htmlFor="unit_kerja">Unit Kerja</Label>
                                <K3Select
                                    id="unit_kerja"
                                    name="unit_kerja"
                                    required
                                    defaultValue={user.unit_kerja ?? undefined}
                                    placeholder="-- Pilih Unit Kerja --"
                                    options={unitKerjaOptions.map((unit) => ({
                                        value: unit,
                                        label: unit,
                                    }))}
                                    triggerClassName="bg-[#FAFBFD]"
                                />
                                <InputError message={errors.unit_kerja} />
                            </div>

                            <div className="grid gap-1.5">
                                <Label htmlFor="email">Alamat Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    className="mt-1 block w-full bg-[#FAFBFD]"
                                    defaultValue={user.email}
                                    name="email"
                                    required
                                    autoComplete="username"
                                    placeholder="Alamat email"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="flex items-center gap-4">
                                <Button
                                    disabled={processing}
                                    className="bg-[#0F2744] text-slate-100 hover:bg-[#1A365D]"
                                    data-test="update-profile-button"
                                >
                                    Simpan Perubahan
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>

            <DeleteUser />
        </>
    );
}

Profile.layout = {
    breadcrumbs: [
        {
            title: 'Profil Pegawai',
            href: edit(),
        },
    ],
};
