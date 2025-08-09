import type { FormInst } from 'naive-ui'

export default function useCustomForm() {
  const formRef: Ref<FormInst | any> = ref(null)

  const submit = () => formRef.value?.submit()

  const restoreValidation = () => formRef.value?.restoreValidation()

  const validate = () => {
    try {
      formRef.value?.validate()
    }
    catch (err) {
      console.error(err)
    }
  }

  return {
    formRef,
    submit,
    restoreValidation,
    validate,
  }
}
