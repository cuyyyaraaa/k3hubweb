import { Head, Link, useForm, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Clock,
    ExternalLink,
    HelpCircle,
    LifeBuoy,
    LoaderCircle,
    Mail,
    MapPin,
    Phone,
    Send,
} from 'lucide-react';
import { type FormEvent } from 'react';
import { FadeInSection } from '@/components/fade-in-section';
import InputError from '@/components/input-error';
import { K3Select } from '@/components/k3-select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { bantuan, faq } from '@/routes';
import { store as hubungiKamiStore } from '@/routes/hubungi-kami';
import type { K3HubShared } from '@/types';

type ContactReceipt = {
    reference: string;
    subject: string;
    topic: string;
};

type Props = {
    topics: string[];
    faqCount: number;
    helpGuideCount: number;
    contactReceipt: ContactReceipt | null;
};

export default function HubungiKami({
    topics,
    faqCount,
    helpGuideCount,
    contactReceipt,
}: Props) {
    const { k3hub } = usePage<{ k3hub: K3HubShared }>().props;

    const form = useForm({
        name: '',
        email: '',
        phone: '',
        organization: '',
        topic: topics[0] ?? 'Informasi Regulasi & Standar K3',
        subject: '',
        message: '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        form.post(hubungiKamiStore().url, {
            preserveScroll: true,
            onSuccess: () => {
                form.reset('subject', 'message');
            },
        });
    };

    const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(`Kementerian Ketenagakerjaan RI, ${k3hub.contact.address}`)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

    return (
        <>
            <Head title="Hubungi Kami — Kementerian Ketenagakerjaan RI" />

            {/* HERO */}
            <section className="portal-hero relative overflow-hidden py-10 text-slate-100 sm:py-14">
                <FadeInSection
                    as="div"
                    immediate
                    className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
                >
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#0C6C41]/25 px-3.5 py-1 text-xs font-bold text-emerald-200">
                            <Mail className="size-3.5" /> Layanan Informasi
                            &amp; Kontak Resmi
                        </span>
                        <h1 className="mt-4 font-heading text-3xl leading-[1.12] font-extrabold tracking-tight text-slate-100 sm:text-4xl">
                            Hubungi {k3hub.ministry}
                        </h1>
                        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
                            Sampaikan pertanyaan seputar regulasi K3, kendala
                            penggunaan portal K3 Hub, atau rujukan layanan K3
                            nasional melalui formulir di bawah ini.
                        </p>

                        <div className="mt-6 grid gap-3 sm:grid-cols-3">
                            <a
                                href={`tel:${k3hub.contact.call_center}`}
                                className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 transition hover:bg-white/15"
                            >
                                <p className="text-xs text-emerald-300">
                                    {k3hub.contact.call_center_label}
                                </p>
                                <p className="mt-0.5 font-heading text-xl font-extrabold text-slate-100">
                                    {k3hub.contact.call_center}
                                </p>
                            </a>
                            <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3">
                                <p className="text-xs text-amber-300">
                                    Jam Layanan Informasi
                                </p>
                                <p className="mt-0.5 font-heading text-base font-extrabold text-slate-100">
                                    {k3hub.contact.service_hours}
                                </p>
                            </div>
                            <a
                                href={`mailto:${k3hub.contact.email}`}
                                className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 transition hover:bg-white/15"
                            >
                                <p className="text-xs text-sky-300">
                                    Surat Elektronik Resmi
                                </p>
                                <p className="mt-0.5 truncate font-heading text-base font-extrabold text-slate-100">
                                    {k3hub.contact.email}
                                </p>
                            </a>
                        </div>
                    </div>
                </FadeInSection>
            </section>

            {/* MAIN CONTENT */}
            <div className="pb-8">
                <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
                    <div className="grid gap-8 lg:grid-cols-12">
                        {/* Left 7 Cols: Contact Form */}
                        <div className="lg:col-span-7">
                            <div className="rounded-3xl border border-[#D6DFE9] bg-white p-6 shadow-2xs sm:p-8">
                                <div className="border-b border-[#D6DFE9] pb-4">
                                    <span className="text-xs font-bold text-[#0C6C41]">
                                        Formulir Pesan Publik
                                    </span>
                                    <h2 className="mt-1 font-heading text-2xl font-extrabold text-[#0B1F3A]">
                                        Kirim Pertanyaan atau Masukan
                                    </h2>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                        Tim pengelola akan meninjau pesan Anda
                                        dan menindaklanjuti melalui alamat email
                                        yang dicantumkan.
                                    </p>
                                </div>

                                {contactReceipt && (
                                    <div
                                        role="status"
                                        className="mt-5 rounded-2xl border border-[#0C6C41]/30 bg-emerald-50/90 p-5 text-[#0B1F3A]"
                                    >
                                        <div className="flex items-start gap-3">
                                            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#0C6C41]" />
                                            <div className="min-w-0 flex-1">
                                                <p className="font-heading text-sm font-extrabold text-[#0C6C41]">
                                                    Pesan Berhasil Terkirim
                                                </p>
                                                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                                                    Nomor referensi Anda:{' '}
                                                    <strong className="rounded bg-white px-2 py-0.5 font-mono text-[#0B1F3A]">
                                                        {
                                                            contactReceipt.reference
                                                        }
                                                    </strong>{' '}
                                                    untuk subjek{' '}
                                                    <strong>
                                                        &ldquo;
                                                        {contactReceipt.subject}
                                                        &rdquo;
                                                    </strong>{' '}
                                                    ({contactReceipt.topic}).
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <form
                                    onSubmit={handleSubmit}
                                    className="mt-6 space-y-5"
                                >
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="grid gap-1.5">
                                            <Label htmlFor="contact-name">
                                                Nama Lengkap *
                                            </Label>
                                            <Input
                                                id="contact-name"
                                                required
                                                value={form.data.name}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'name',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama lengkap Anda"
                                                className="h-11 bg-[#F3F5F8]"
                                            />
                                            <InputError
                                                message={form.errors.name}
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="contact-email">
                                                Alamat Email *
                                            </Label>
                                            <Input
                                                id="contact-email"
                                                type="email"
                                                required
                                                value={form.data.email}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'email',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="nama@instansi.go.id"
                                                className="h-11 bg-[#F3F5F8]"
                                            />
                                            <InputError
                                                message={form.errors.email}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="grid gap-1.5">
                                            <Label htmlFor="contact-phone">
                                                Nomor Telepon / WhatsApp
                                            </Label>
                                            <Input
                                                id="contact-phone"
                                                type="tel"
                                                value={form.data.phone}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'phone',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Contoh: 0812xxxxxxxx"
                                                className="h-11 bg-[#F3F5F8]"
                                            />
                                            <InputError
                                                message={form.errors.phone}
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="contact-organization">
                                                Instansi / Perusahaan
                                            </Label>
                                            <Input
                                                id="contact-organization"
                                                value={form.data.organization}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'organization',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Nama perusahaan atau instansi"
                                                className="h-11 bg-[#F3F5F8]"
                                            />
                                            <InputError
                                                message={
                                                    form.errors.organization
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="grid gap-1.5">
                                            <Label htmlFor="contact-topic">
                                                Topik Pesan *
                                            </Label>
                                            <K3Select
                                                id="contact-topic"
                                                value={form.data.topic}
                                                onValueChange={(value) =>
                                                    form.setData('topic', value)
                                                }
                                                options={topics.map((t) => ({
                                                    value: t,
                                                    label: t,
                                                }))}
                                            />
                                            <InputError
                                                message={form.errors.topic}
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="contact-subject">
                                                Subjek Pesan *
                                            </Label>
                                            <Input
                                                id="contact-subject"
                                                required
                                                value={form.data.subject}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'subject',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Ringkasan topik pertanyaan"
                                                className="h-11 bg-[#F3F5F8]"
                                            />
                                            <InputError
                                                message={form.errors.subject}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-1.5">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="contact-message">
                                                Isi Pesan *
                                            </Label>
                                            <span className="text-xs text-slate-600 tabular-nums">
                                                {form.data.message.length} /
                                                3000
                                            </span>
                                        </div>
                                        <textarea
                                            id="contact-message"
                                            required
                                            rows={5}
                                            maxLength={3000}
                                            value={form.data.message}
                                            onChange={(e) =>
                                                form.setData(
                                                    'message',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Jelaskan pertanyaan, regulasi yang dicari, atau kendala yang Anda alami..."
                                            className="w-full rounded-xl border border-input bg-[#F3F5F8] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-600 focus:border-[#0C6C41] focus:ring-2 focus:ring-[#0C6C41]/25 focus:outline-none"
                                        />
                                        <InputError
                                            message={form.errors.message}
                                        />
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                                        <p className="text-xs text-slate-600">
                                            Untuk layanan perizinan PJK3 atau
                                            SKP, gunakan portal{' '}
                                            <a
                                                href={
                                                    k3hub.externalLinks.temank3
                                                        .url
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="font-semibold text-[#0C6C41] hover:underline"
                                            >
                                                TemanK3
                                            </a>
                                            .
                                        </p>

                                        <Button
                                            type="submit"
                                            disabled={form.processing}
                                            className="min-h-[48px] cursor-pointer rounded-full bg-[#0C6C41] px-6 text-sm font-bold text-slate-100 hover:bg-[#095633]"
                                        >
                                            {form.processing ? (
                                                <LoaderCircle className="mr-2 size-4 animate-spin" />
                                            ) : (
                                                <Send className="mr-2 size-4" />
                                            )}
                                            Kirim Pesan
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Right 5 Cols: Official Channels, Self-Service & Map */}
                        <div className="space-y-6 lg:col-span-5">
                            {/* Quick Self-Service Cards */}
                            <div className="rounded-3xl border border-[#D6DFE9] bg-white p-6 shadow-2xs">
                                <span className="text-xs font-bold text-[#D97706]">
                                    Layanan Mandiri
                                </span>
                                <h2 className="mt-1 font-heading text-lg font-extrabold text-[#0B1F3A]">
                                    Cari Jawaban Cepat Sebelum Mengirim Pesan
                                </h2>
                                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                                    <Link
                                        href={bantuan()}
                                        className="group flex items-center justify-between gap-3 rounded-2xl border border-[#D6DFE9] bg-[#F3F5F8] p-4 transition hover:border-[#0C6C41]/50 hover:bg-[#E9EEF5]"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0C6C41]/15 text-[#0C6C41]">
                                                <LifeBuoy className="size-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-[#0B1F3A]">
                                                    Bantuan Penggunaan Sistem
                                                </p>
                                                <p className="text-xs text-slate-600">
                                                    {helpGuideCount} panduan
                                                    langkah demi langkah
                                                </p>
                                            </div>
                                        </div>
                                        <ArrowRight className="size-4 shrink-0 text-[#0F2744] transition group-hover:translate-x-0.5" />
                                    </Link>

                                    <Link
                                        href={faq()}
                                        className="group flex items-center justify-between gap-3 rounded-2xl border border-[#D6DFE9] bg-[#F3F5F8] p-4 transition hover:border-[#0C6C41]/50 hover:bg-[#E9EEF5]"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2744]/10 text-[#0F2744]">
                                                <HelpCircle className="size-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-[#0B1F3A]">
                                                    Tanya Jawab (FAQ)
                                                </p>
                                                <p className="text-xs text-slate-600">
                                                    {faqCount} jawaban
                                                    pertanyaan umum K3
                                                </p>
                                            </div>
                                        </div>
                                        <ArrowRight className="size-4 shrink-0 text-[#0F2744] transition group-hover:translate-x-0.5" />
                                    </Link>
                                </div>
                            </div>

                            {/* Official Contact Details & Map */}
                            <div className="overflow-hidden rounded-3xl border border-[#D6DFE9] bg-white shadow-2xs">
                                <div className="space-y-3 p-6">
                                    <h2 className="font-heading text-lg font-extrabold text-[#0B1F3A]">
                                        Kantor Pusat {k3hub.ministry}
                                    </h2>

                                    <div className="space-y-3 text-xs text-slate-700 sm:text-sm">
                                        <div className="flex items-start gap-3">
                                            <MapPin className="mt-0.5 size-4 shrink-0 text-[#D97706]" />
                                            <span>{k3hub.contact.address}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Phone className="size-4 shrink-0 text-[#0C6C41]" />
                                            <span>
                                                {
                                                    k3hub.contact
                                                        .call_center_label
                                                }
                                                :{' '}
                                                <strong className="text-[#0B1F3A]">
                                                    {k3hub.contact.call_center}
                                                </strong>{' '}
                                                / {k3hub.contact.phone}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Mail className="size-4 shrink-0 text-[#0F2744]" />
                                            <a
                                                href={`mailto:${k3hub.contact.email}`}
                                                className="font-semibold text-[#0F2744] hover:underline"
                                            >
                                                {k3hub.contact.email}
                                            </a>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Clock className="size-4 shrink-0 text-slate-600" />
                                            <span>
                                                {k3hub.contact.service_hours}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t border-[#D6DFE9] bg-[#E9EEF5]">
                                    <iframe
                                        title="Peta Lokasi Kementerian Ketenagakerjaan RI"
                                        src={mapEmbedUrl}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="h-56 w-full border-0"
                                    />
                                    <div className="flex items-center justify-between bg-white px-5 py-3 text-xs">
                                        <span className="font-semibold text-[#0F2744]">
                                            {k3hub.contact.maps_embed_label}
                                        </span>
                                        <a
                                            href={k3hub.contact.maps_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1 font-bold text-[#0C6C41] hover:underline"
                                        >
                                            Buka Google Maps
                                            <ExternalLink className="size-3" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
