import { type FormInst } from 'naive-ui';

export default function useCustomForm() {
    const formRef: Ref<FormInst | any> = ref(null);

    const submit = () => formRef.value?.submit();

    const restoreValidation = () => formRef.value?.restoreValidation();

    const validate = () => formRef.value?.validate();

    return {
        formRef,
        submit,
        restoreValidation,
        validate,
    };
}
