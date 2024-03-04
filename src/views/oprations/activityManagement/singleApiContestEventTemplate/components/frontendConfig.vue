<script lang="ts" setup>
    import type { FormRules, NDatePicker } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';

    const { loading, setLoading } = useLoading();

    const PARAMS = {
        id: null,
        ip: '',
        remark: '',
    };
    const { t } = useI18n();

    const { formRef, submit, validate } = useCustomForm();
    const { params } = useParams<Request_API.saveIPParams>(PARAMS);

    const rules: FormRules = {
        ip: [
            { required: true, message: t('请输入IP'), trigger: ['blur', 'input'] },
            { pattern: /^(\d{1,3}\.){3}\d{1,3}$/, message: t('IP格式不正确'), trigger: 'blur' },
        ],
    };

    const postData = async () => {
        setLoading(true);
        try {
            // isEdit.value ? await putupdateIP({ params: params.value }) : await postSaveIp({ params: params.value });
            // window.$notification?.success({ title: isEdit.value ? t('编辑白名单') : t('新增白名单'), duration: 1000 });
        } finally {
            setLoading(false);
        }
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-450">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <h1 class="mb-20 flex-y-center text-16">{{ $t('APP') }}</h1>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('APP主图')" path="pcGameIconsUrl" :required="true">
                    <Customupload v-model:src="params.pcGameIconsUrl" @finish="validate" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('APP列表图')" path="mobileterminalGameIconsUrl" :required="true">
                    <Customupload v-model:src="params.mobileterminalGameIconsUrl" @finish="validate" />
                </n-form-item-gi>
            </n-grid>
            <n-divider />
            <h1 class="mb-20 flex-y-center text-16">{{ $t('PC') }}</h1>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('PC主图')" path="pcGameIconsUrl" :required="true">
                    <Customupload v-model:src="params.pcGameIconsUrl" @finish="validate" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('PC列表图')" path="mobileterminalGameIconsUrl" :required="true">
                    <Customupload v-model:src="params.mobileterminalGameIconsUrl" @finish="validate" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
