<script lang="ts" setup>
    import { postsaveapplicationSetting } from '@/api';
    import { useCustomForm, useLoading, useParams } from '@/hooks';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: Request_API.PlatformSettingRes;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const PARAMS = {
        accountSwitch: false, //账户开关1-启用，0-禁用
        accountVerificationCodeSwitch: false, //账号注册图片验证码开关:1-启用,0-禁用

        mobileRegisterSwitch: false, //手机注册切换:1-启用,0-禁用
        smsVerificationCodeSwitch: false, //手机注册短信验证码开关:1-启用,0-禁用
        verificationCodeSwitch: false, //手机注册图片验证码开关1-启用，0-禁用
        passwordSwitch: false, //手机注册密码开关1-启用，0-禁用
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef } = useCustomForm();
    const { params, generateParams } = useParams<any>(PARAMS, props);

    const postData = async () => {
        if (params.value.accountSwitch.toString() === 'false' && params.value.mobileRegisterSwitch.toString() === 'false') {
            window.$notification?.error({ title: t('【账号注册】或者【手机号注册】必须选择其中一项或2项都开启'), duration: 3000 });
            generateParams();
            return false;
        }

        if (params.value.mobileRegisterSwitch.toString() === 'true') {
            if (params.value.smsVerificationCodeSwitch.toString() === 'false' && params.value.passwordSwitch.toString() === 'false') {
                window.$notification?.error({ title: t('【短信验证码】或【密码】必须勾选其中一项'), duration: 3000 });
                generateParams();
                return false;
            }
        }

        setLoading(true);
        try {
            await postsaveapplicationSetting('FRONT_END_REG_CONFIG')({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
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
        <h1 class="flex-y-center text-20 mb-15">
            <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
            {{ props.label }}
        </h1>
        <CustomForm ref="formRef" :model="params">
            <div class="flex justify-between mb-15">
                <n-card class="mr-10">
                    <n-form-item :label="$t('账号注册')">
                        <n-switch v-model:value="params.accountSwitch" />
                    </n-form-item>
                    <n-form-item>
                        <n-checkbox v-model:checked="params.accountVerificationCodeSwitch">{{ $t('图片验证码') }}</n-checkbox>
                    </n-form-item>
                </n-card>
                <n-card class="mr-10">
                    <n-form-item :label="$t('手机号注册')">
                        <n-switch v-model:value="params.mobileRegisterSwitch" />
                    </n-form-item>
                    <n-form-item>
                        <n-space item-style="display: flex;" align="center">
                            <n-checkbox :label="$t('短信验证码')" v-model:checked="params.smsVerificationCodeSwitch" />
                            <n-checkbox :label="$t('密码')" v-model:checked="params.passwordSwitch" />
                            <n-checkbox :label="$t('图形验证码')" v-model:checked="params.verificationCodeSwitch" />
                        </n-space>
                    </n-form-item>
                </n-card>
            </div>
            <n-space justify="center">
                <n-button type="success" @click="postData" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:save-outlined" />
                    </template>
                    {{ $t('保存') }}
                </n-button>
            </n-space>
        </CustomForm>
    </n-card>
</template>
