<script lang="ts" setup>
    import { postsaveapplicationSetting } from '@/api';
    import { useLoading, useParams } from '@/hooks';
    import { FormRules } from 'naive-ui';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: Request_API.PlatformSettingRes;
    }
    interface Emits {
        (e: 'getData'): void;
    }

    const PARAMS = {
        accountLoginActive: false, //帐户登录 1-启用，0-禁用 Account login 1-enabled, 0-disabled
        accountLoginVerification: false, //账户登录:验证码 1-启用，0-禁用 Account login type: 2 verification code 1-enable, 0-disable

        mobileLoginActive: false, //手机号登录 1-启用，0-禁用
        mobileLoginPassword: false, //手机号登录类型:密码 1-启用，0-禁用 Mobile phone number login type: password 1-enable, 0-disable
        mobileLoginVerification: false, //手机号登录类型:短信验证码1-启用，0-禁用 Mobile phone number login type: Verification code 1-enable, 0-disable
        mobileLoginGraphics: false, //手机号登录-图片验证码:1-启用，0-禁用 Login with mobile phone number-picture verification code 1-enabled, 0-disabled
        loginFailFrequency: 1, //登录失败次数
    };

    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { params, generateParams } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        loginFailFrequency: [{ type: 'number', required: true, message: t('login_failure_count'), trigger: ['blur', 'input'] }],
    };

    const postData = async () => {
        if (params.value.accountLoginActive.toString() === 'false' && params.value.mobileLoginActive.toString() === 'false') {
            window.$notification?.error({ title: t('account_login_tips'), duration: 3000 });
            generateParams();
            return false;
        }
        if (params.value.mobileLoginActive.toString() === 'true') {
            if (params.value.mobileLoginVerification.toString() === 'false' && params.value.mobileLoginPassword.toString() === 'false') {
                window.$notification?.error({ title: t('sms_verification_or_password'), duration: 3000 });
                generateParams();
                return false;
            }
        }
        setLoading(true);
        try {
            await postsaveapplicationSetting('FRONT_END_LOGIN_CONFIG')({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            emit('getData');
        } finally {
            setLoading(false);
        }
    };

    watch(
        () => props.curItemdetail,
        n => {
            if (n) {
                generateParams();
            }
        },
        {
            deep: true,
        },
    );

    const change = (value: any) => {
        params.value.mobileLoginGraphics = false;
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000">
        <n-space vertical size="large">
            <h1 class="flex-y-center text-20">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                {{ props.label }}
            </h1>
            <CustomForm ref="formRef" :model="params" :rules="rules">
                <div class="flex justify-between mb-15">
                    <n-card class="mr-10">
                        <n-form-item :label="$t('account_login')">
                            <n-switch v-model:value="params.accountLoginActive" />
                        </n-form-item>
                        <n-form-item>
                            <n-checkbox v-model:checked="params.accountLoginVerification" v-if="params.accountLoginActive">
                                {{ $t('image_verification') }}
                            </n-checkbox>
                        </n-form-item>
                    </n-card>
                    <n-card class="mr-10">
                        <n-form-item :label="$t('mobile_number')">
                            <n-switch v-model:value="params.mobileLoginActive" />
                        </n-form-item>
                        <n-form-item>
                            <n-space item-style="display: flex;" align="center">
                                <n-checkbox
                                    :label="$t('sms_verification')"
                                    v-model:checked="params.mobileLoginVerification"
                                    @update:checked="change"
                                    v-if="params.mobileLoginActive" />
                                <n-checkbox :label="$t('password')" v-model:checked="params.mobileLoginPassword" v-if="params.mobileLoginActive" />
                                <n-checkbox
                                    :label="$t('graphic_verification')"
                                    v-model:checked="params.mobileLoginGraphics"
                                    v-if="params.mobileLoginVerification && params.mobileLoginActive" />
                            </n-space>
                        </n-form-item>
                    </n-card>
                </div>
                <n-form-item :label="$t('login_failure')" path="loginFailFrequency">
                    <n-input-number v-model:value="params.loginFailFrequency" :placeholder="$t('login_failure')" :min="1" />
                </n-form-item>
                <n-space justify="center">
                    <n-button type="success" @click="postData" :loading="loading">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </n-space>
            </CustomForm>
        </n-space>
    </n-card>
</template>

<style lang="scss" scoped></style>
