import {
    K3DocumentIndexView,
    type AdminCatalogIndexProps,
} from '@/components/admin/k3-document-index-view';
import { create, destroy, edit, index } from '@/routes/admin/skkni-standards';

export default function AdminSkkniStandardsIndex(
    props: AdminCatalogIndexProps,
) {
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

AdminSkkniStandardsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Dokumen K3',
            href: index(),
        },
        {
            title: 'Daftar SKKNI K3',
            href: index(),
        },
    ],
};
