import type { ServiceMenuItem } from './feature';

export type UserStatus = 'pending' | 'active' | 'rejected' | 'suspended';

export type User = {
    id: number;
    name: string;
    email: string;
    identity_number: string | null;
    unit_kerja: string | null;
    status: UserStatus;
    status_label: string;
    status_reason: string | null;
    approved_at: string | null;
    role: string | null;
    role_label: string | null;
    is_admin: boolean;
    is_writer: boolean;
    is_reviewer: boolean;
    can_access_editorial: boolean;
    is_approved: boolean;
    avatar?: string;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User | null;
};

export type NewsflashItem = {
    id: number;
    title: string;
    slug: string;
};

export type K3HubShared = {
    brand: string;
    directorate: string;
    ministry: string;
    contact: {
        address: string;
        call_center: string;
        call_center_label: string;
        phone: string;
        email: string;
        service_hours: string;
        maps_url: string;
        maps_embed_label: string;
    };
    externalLinks: {
        temank3: { label: string; url: string; description: string };
        bsn_sni: { label: string; url: string; description: string };
        kemnaker: { label: string; url: string };
    };
    socialLinks: {
        instagram: string;
        youtube: string;
        facebook: string;
    };
    unitKerjaOptions: string[];
    serviceMenu: ServiceMenuItem[];
};

export type Passkey = {
    id: number;
    name: string;
    authenticator: string | null;
    created_at_diff: string;
    last_used_at_diff: string | null;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};
