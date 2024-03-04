<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
    }
    const PARAMS = {
        id: null,
        ip: '',
        remark: '',
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const { formRef, submit } = useCustomForm();
    const { params, handleInit } = useParams<Request_API.saveIPParams>(PARAMS, props);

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
    <n-card class="flex-1 p-5 max-w-1000 h-550">
        <h1 class="mb-20 flex-y-center text-20">
            <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
            {{ props.label }}
        </h1>

        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('站点名称')" :required="true" path="ip">
                <n-input v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t('站点名称')" :required="true" path="ip">
                <n-input v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t('Logo')" :required="true" path="ip">
                <n-input v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t('PC地址')" :required="true" path="ip">
                <n-input v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t('H5地址')" :required="true" path="ip">
                <n-input v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t('IOS下载地址')" :required="true" path="ip">
                <n-input v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t(' Android下载地址')" :required="true" path="ip">
                <n-input v-model:value="params.ip" :placeholder="$t(' 站点名称')" />
            </n-form-item>

            <n-space justify="center">
                <n-button type="success" @click="postData" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('保存') }}
                </n-button>
            </n-space>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
