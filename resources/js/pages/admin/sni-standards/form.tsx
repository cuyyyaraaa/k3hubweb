import {
    K3DocumentFormView,
    type AdminCatalogFormProps,
} from '@/components/admin/k3-document-form-view';
import { index, store, update } from '@/routes/admin/sni-standards';

export default function AdminSniStandardForm(props: AdminCatalogFormProps) {
    const isEdit = props.document !== null;

    return (
        <K3DocumentFormView
            {...props}
            indexUrl={index().url}
            submitUrl={isEdit ? update(props.document!.id).url : store().url}
        />
    );
}

AdminSniStandardForm.layout = {
    breadcrumbs: [
        {
            title: 'Daftar SNI K3',
            href: index(),
        },
        {
            title: 'Formulir SNI K3',
            href: index(),
        },
    ],
};
