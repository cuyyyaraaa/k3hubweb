import {
    K3DocumentFormView,
    type AdminCatalogFormProps,
} from '@/components/admin/k3-document-form-view';
import { index, store, update } from '@/routes/admin/regulations';

export default function AdminRegulationForm(props: AdminCatalogFormProps) {
    const isEdit = props.document !== null;

    return (
        <K3DocumentFormView
            {...props}
            indexUrl={index().url}
            submitUrl={isEdit ? update(props.document!.id).url : store().url}
        />
    );
}

AdminRegulationForm.layout = {
    breadcrumbs: [
        {
            title: 'Regulasi K3',
            href: index(),
        },
        {
            title: 'Formulir Regulasi',
            href: index(),
        },
    ],
};
