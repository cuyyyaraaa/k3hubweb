import {
    K3DocumentIndexView,
    type AdminCatalogIndexProps,
} from '@/components/admin/k3-document-index-view';
import { create, destroy, edit, index } from '@/routes/admin/sni-standards';

export default function AdminSniStandardsIndex(props: AdminCatalogIndexProps) {
    return (
        <K3DocumentIndexView
            {...props}
            indexUrl={index().url}
            createUrl={create().url}
            editUrl={(id) => edit(id).url}
            destroyUrl={(id) => destroy(id).url}
        />
    );
}

AdminSniStandardsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Dokumen K3',
            href: index(),
        },
        {
            title: 'Daftar SNI K3',
            href: index(),
        },
    ],
};
