<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: any;
    }
    const PARAMS = {
        turnoverResetSettingValue: 0,
        turnoverMagnificationValue: 0,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const { formRef, submit, validate } = useCustomForm();
    const { params, initParams, generateParams } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        turnoverResetSettingValue: [{ required: true, message: t('请输入IP'), trigger: ['blur', 'input'] }],
        turnoverMagnificationValue: [{ required: true, message: t('请输入IP'), trigger: ['blur', 'input'] }],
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

    watch(
        () => props.curItemdetail.id,
        n => {
            if (n) {
                generateParams();
            }
        },
    );
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-300">
        <h1 class="mb-20 flex-y-center text-20">
            <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
            {{ props.label }}
        </h1>

        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t(' 打码清零点设置')" :required="true" path="turnoverResetSettingValue">
                <n-input v-model:value="params.turnoverResetSettingValue" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t('打码倍率')" :required="true" path="turnoverMagnificationValue">
                <n-input v-model:value="params.turnoverMagnificationValue" :placeholder="$t(' 站点名称')" />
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
