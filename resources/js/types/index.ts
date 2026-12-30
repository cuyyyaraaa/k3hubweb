export type * from './auth';
export type * from './feature';
export type * from './navigation';
export type * from './ui';

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
};

export type OptionItem = {
    value: string;
    label: string;
    shortLabel?: string;
};
