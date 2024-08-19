<!--
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-06-06 14:17:32
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\components\custom\CustomForm.vue
-->
<script lang="ts" setup>
    import { type FormInst } from 'naive-ui';

    interface Emits {
        (e: 'handle'): void;
    }

    const emit = defineEmits<Emits>();

    const formRef: Ref<FormInst | null> = ref(null);

    const submit = () => {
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
    <n-form v-bind="$attrs" ref="formRef" label-placement="left" require-mark-placement="left" label-align="right" label-width="auto">
        <slot></slot>
    </n-form>
</template>

<style lang="scss" scoped></style>
