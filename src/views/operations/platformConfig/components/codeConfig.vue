<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';
    import { postsaveapplicationSetting } from '@/api';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: Request_API.PlatformSettingRes;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const PARAMS = {
        turnoverResetSettingValue: null,
        turnoverMagnificationValue: null,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        turnoverResetSettingValue: [{ required: true, message: t('请输入周转率重置设置值'), trigger: ['blur', 'input'], type: 'number' }],
        turnoverMagnificationValue: [{ required: true, message: t('请输入周转放大倍数值'), trigger: ['blur', 'input'], type: 'number' }],
    };

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('PLATFORM_CODING_MAGNIFICATION_CONFIG')({ params: { agentConfig: params.value } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
        } finally {
            setLoading(false);
        }
    };
    const _gerateParams = () => {
        if (props.curItemdetail.agentConfig) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.agentConfig[key];
            }
        }
    };

    watch(
        () => props.curItemdetail.id,
        n => {
            if (n) {
                _gerateParams();
            }
        },
    );
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000">
        <n-space vertical size="large">
            <h1 class="flex-y-center text-20">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                {{ props.label }}
            </h1>
            <p class="color-#ef9f1d">{{ $t('温馨提示：当用户余额小于当前设置值时，用户剩余打码量清零') }}</p>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-form-item :label="$t('打码清零点设置')" :required="true" path="turnoverResetSettingValue">
                    <n-input-number v-model:value="params.turnoverResetSettingValue" :showButton="false" />
                </n-form-item>
                <n-form-item :label="$t('打码倍率')" :required="true" path="turnoverMagnificationValue">
                    <n-input-number v-model:value="params.turnoverMagnificationValue" :showButton="false" />
                </n-form-item>
                <n-space justify="center">
                    <n-button type="success" @click="submit" :loading="loading" v-auth="'codeConfig'">
                        <template #icon>
                            <TheIcon icon="ant-design:check-circle-outlined" />
                        </template>
                        {{ $t('保存') }}
                    </n-button>
                </n-space>
            </CustomForm>
        </n-space>
    </n-card>
</template>

<style lang="scss" scoped></style>
