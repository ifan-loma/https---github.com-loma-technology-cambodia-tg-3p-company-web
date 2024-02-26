<script lang="ts" setup>
    import { type FormInst } from 'naive-ui';

    interface Emits {
        (e: 'handle'): void;
    }

    const emit = defineEmits<Emits>();

    const formRef: Ref<FormInst | null> = ref(null);

    const submit = (e: Event) => {
        formRef.value?.validate(errors => {
            if (!errors) {
                emit('handle');
            } else {
                console.log(errors);
            }
        });
    };

    const restoreValidation = () => formRef.value?.restoreValidation();

    const validate = () => formRef.value?.validate();

    defineExpose({
        submit,
        restoreValidation,
        validate,
    });
</script>

<template>
    <n-form v-bind="$attrs" ref="formRef" label-placement="left" label-align="right" label-width="auto">
        <slot></slot>
    </n-form>
</template>

<style lang="scss" scoped></style>
