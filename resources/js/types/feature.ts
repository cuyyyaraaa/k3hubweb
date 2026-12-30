export type FeatureStatus = 'belum' | 'progres' | 'selesai';

export type FeatureNode = {
    no: string;
    label: string;
    status: FeatureStatus;
    status_label: string;
    children: FeatureNode[];
};

export type FeatureGroup = FeatureNode & {
    slug: string;
    description: string;
    has_temank3: boolean;
};

export type ServiceMenuItem = {
    slug: string;
    label: string;
    description: string;
    status: FeatureStatus;
    status_label: string;
};
