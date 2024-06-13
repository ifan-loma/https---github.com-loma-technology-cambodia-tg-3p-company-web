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
        accountLoginActive: false,
        accountLoginType: 1,
        mobileLoginActive: false,
        mobileLoginType: 1,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { formRef } = useCustomForm();
    const { params, generateParams } = useParams<any>(PARAMS, props);

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('FRONT_END_LOGIN_CONFIG')({ params: params.value });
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
        <n-space vertical size="large">
            <h1 class="flex-y-center text-20">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                {{ props.label }}
            </h1>
            <CustomForm ref="formRef" :model="params" @handle="postData">
                <n-space vertical class="mb-10">
                    <div class="flex justify-between mb-10">
                        <n-card class="w-1/3 mr-10">
                            <n-form-item :label="$t('账号登录')">
                                <n-switch :disabled="!params.mobileLoginActive" v-model:value="params.accountLoginActive" />
                            </n-form-item>
                            <n-radio-group v-model:value="params.accountLoginType">
                                <n-space>
                                    <n-radio :value="0" :disabled="!params.accountLoginActive">{{ $t('密码') }}</n-radio>
                                    <n-radio :value="1" :disabled="!params.accountLoginActive">{{ $t('验证码') }}</n-radio>
                                </n-space>
                            </n-radio-group>
                        </n-card>
                        <n-card class="w-1/3 mr-10">
                            <n-form-item :label="$t('手机号登录')" :required="true">
                                <n-switch :disabled="!params.accountLoginActive" v-model:value="params.mobileLoginActive" />
                            </n-form-item>
                            <n-radio-group v-model:value="params.mobileLoginType">
                                <n-space>
                                    <n-radio :value="0" :disabled="!params.mobileLoginActive">{{ $t('密码') }}</n-radio>
                                    <n-radio :value="1" :disabled="!params.mobileLoginActive">{{ $t('验证码') }}</n-radio>
                                </n-space>
                            </n-radio-group>
                        </n-card>
                        <!-- <n-card class="w-1/3 mr-10">
                        <n-form-item :label="$t('社交账号登录')" :required="true" path="ip">
                            <n-switch v-model:value="params.socialAccountLoginActive" :placeholder="$t('站点名称')" />
                        </n-form-item>
                        <n-checkbox-group v-model:value="params.ip" name="ip" path="ip">
                            <n-space>
                                <n-checkbox :value="0">{{ $t('FB') }}</n-checkbox>
                                <n-checkbox :value="1">{{ $t('Tik tok') }}</n-checkbox>
                                <n-checkbox :value="2">{{ $t('Gmail') }}</n-checkbox>
                            </n-space>
                        </n-checkbox-group>
                    </n-card> -->
                    </div>
                    <n-space justify="center">
                        <n-button type="success" @click="postData" :loading="loading" v-auth="'frontendLoginConfig'">
                            <template #icon>
                                <TheIcon icon="ant-design:save-outlined" />
                            </template>
                            {{ $t('保存') }}
                        </n-button>
                    </n-space>
                </n-space>
            </CustomForm>
        </n-space>
    </n-card>
</template>

<style lang="scss" scoped></style>
