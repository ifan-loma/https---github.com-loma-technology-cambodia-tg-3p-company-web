<script lang="ts" setup>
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
        passwordSwitch: false,
        verificationCodeSwitch: false,
        accountSwitch: false,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef } = useCustomForm();
    const { params, generateParams } = useParams<any>(PARAMS, props);

    const postData = async () => {
        setLoading(true);
        try {
            if (!params.value.passwordSwitch && !params.value.verificationCodeSwitch) {
                window.$message?.error(t('温馨提示，密码和验证码只能关闭一个'), { duration: 1000 });
            } else {
                await postsaveapplicationSetting('FRONT_END_REG_CONFIG')({ params: params.value });
                window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            }
            emit('getData');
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
    <n-card class="flex-1 p-5 max-w-1000">
        <n-space vertical size="large">
            <h1 class="flex-y-center text-20">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                {{ props.label }}
            </h1>
            <p class="color-#ef9f1d">{{ $t('温馨提示，密码和验证码只能关闭一个') }}</p>
            <CustomForm ref="formRef" :model="params">
                <n-form-item :label="$t('账号开关')">
                    <n-switch v-model:value="params.accountSwitch" />
                </n-form-item>
                <n-form-item :label="$t('密码开关')">
                    <n-switch v-model:value="params.passwordSwitch" />
                </n-form-item>
                <n-form-item :label="$t('验证码开关')">
                    <n-switch v-model:value="params.verificationCodeSwitch" />
                </n-form-item>
                <n-space justify="center">
                    <n-button type="success" @click="postData" :loading="loading" v-auth="'frontendRegistrationConfig'">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('保存') }}
                    </n-button>
                </n-space>
            </CustomForm>
        </n-space>
    </n-card>
</template>

<style lang="scss" scoped></style>
