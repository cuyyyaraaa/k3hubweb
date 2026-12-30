import {
    K3DocumentIndexView,
    type AdminCatalogIndexProps,
} from '@/components/admin/k3-document-index-view';
import { create, destroy, edit, index } from '@/routes/admin/regulations';

export default function AdminRegulationsIndex(props: AdminCatalogIndexProps) {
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

AdminRegulationsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Dokumen K3',
            href: index(),
        },
        {
            title: 'Regulasi K3',
            href: index(),
        },
    ],
};
