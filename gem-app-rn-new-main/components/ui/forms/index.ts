import FormWrappedTextInput from '@/components/ui/forms/FormWrappedTextInput';
import FormWrappedTextArea from '@/components/ui/forms/FormWrappedTextArea';
import FormWrappedNumberInput from '@/components/ui/forms/FormWrappedNumberInput';
import FormWrappedCurrencyInput from '@/components/ui/forms/FormWrappedCurrencyInput';
import FormWrappedSelect from '@/components/ui/forms/FormWrappedSelect';
import FormWrappedImagePicker from '@/components/ui/forms/FormWrappedImagePicker';
import FormWrappedTelephoneInput from '@/components/ui/forms/FromWrappedTelephoneInput';

// Gem Inputs
import GemTypeInput from '@/components/ui/forms/gem/GemTypeInput';
import GemWeightInput from '@/components/ui/forms/gem/GemWeightInput';
import GemTreatmentInput from '@/components/ui/forms/gem/GemTreatmentInput';
import GemQualityInput from '@/components/ui/forms/gem/GemQualityInput';
import GemShapeInput from '@/components/ui/forms/gem/GemShapeInput';
import GemClarityInput from '@/components/ui/forms/gem/GemClarityInput';
import GemCutInput from '@/components/ui/forms/gem/GemCutInput';
import GemColorInput from '@/components/ui/forms/gem/GemColorInput';
import GemCertificationInput from '@/components/ui/forms/gem/GemCertificationInput';

import { createFormHook } from '@tanstack/react-form';
import { fieldContext, formContext } from '@/components/ui/forms/context';

export const { useAppForm } = createFormHook({
    fieldContext,
    formContext,
    fieldComponents: {
        TextField: FormWrappedTextInput,
        TextArea: FormWrappedTextArea,
        NumberInput: FormWrappedNumberInput,
        TelephoneInput: FormWrappedTelephoneInput,
        CurrencyInput: FormWrappedCurrencyInput,
        Select: FormWrappedSelect,
        ImagePicker: FormWrappedImagePicker,
        GemType: GemTypeInput,
        GemWeight: GemWeightInput,
        GemTreatment: GemTreatmentInput,
        GemQuality: GemQualityInput,
        GemShape: GemShapeInput,
        GemClarity: GemClarityInput,
        GemCut: GemCutInput,
        GemColor: GemColorInput,
        GemCertification: GemCertificationInput
    },
    formComponents: {}
});
