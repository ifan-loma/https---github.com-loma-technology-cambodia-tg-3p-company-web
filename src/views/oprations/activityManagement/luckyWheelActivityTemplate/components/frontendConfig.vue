<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm } from '@/hooks';
    import { useLoading } from '@/hooks';

    const { loading, setLoading } = useLoading();

    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const formData = ref(props.curItemdetail);

    const { formRef, validate } = useCustomForm();

    const rules: FormRules = {
        ip: [
            { required: true, message: t('请输入IP'), trigger: ['blur', 'input'] },
            { pattern: /^(\d{1,3}\.){3}\d{1,3}$/, message: t('IP格式不正确'), trigger: 'blur' },
        ],
    };

    const updateParentData = () => {
        emit('update:data', formData.value, 'frontend');
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-450">
        <CustomForm ref="formRef" :model="formData" :rules="rules">
            <h1 class="mb-20 flex-y-center text-16">{{ $t('APP') }}</h1>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('APP主图')" path="pcGameIconsUrl" :required="true">
                    <Customupload v-model:src="formData.appMainPic" @finish="validate" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('APP列表图')" path="mobileterminalGameIconsUrl" :required="true">
                    <Customupload v-model:src="formData.appListPic" @finish="validate" />
                </n-form-item-gi>
            </n-grid>
            <n-divider />
            <h1 class="mb-20 flex-y-center text-16">{{ $t('PC') }}</h1>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('PC主图')" path="pcGameIconsUrl" :required="true">
                    <Customupload v-model:src="formData.pcMainPic" @finish="validate" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('PC列表图')" path="mobileterminalGameIconsUrl" :required="true">
                    <Customupload v-model:src="formData.pcListPic" @finish="validate" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
