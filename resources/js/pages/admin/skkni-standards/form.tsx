import {
    K3DocumentFormView,
    type AdminCatalogFormProps,
} from '@/components/admin/k3-document-form-view';
import { index, store, update } from '@/routes/admin/skkni-standards';

export default function AdminSkkniStandardForm(props: AdminCatalogFormProps) {
    const isEdit = props.document !== null;

    return (
        <K3DocumentFormView
            {...props}
            indexUrl={index().url}
            submitUrl={isEdit ? update(props.document!.id).url : store().url}
        />
    );
}

AdminSkkniStandardForm.layout = {
    breadcrumbs: [
        {
            title: 'Daftar SKKNI K3',
            href: index(),
        },
        {
            title: 'Formulir SKKNI K3',
            href: index(),
        },
    ],
};
