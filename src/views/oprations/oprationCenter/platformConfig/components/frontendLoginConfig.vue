<script lang="ts" setup>
    import NCardItem from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: any;
    }
    const PARAMS = {
        passwordSwitch: 0,
        verificationCodeSwitch: 0,
        accountSwitch: 0,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const { formRef } = useCustomForm();
    const { params, generateParams } = useParams<any>(PARAMS, props);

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

        <CustomForm ref="formRef" :model="params" @handle="postData">
            <n-space vertical class="mb-10">
                <div class="flex justify-between mb-10">
                    <n-card class="w-1/3 mr-10">
                        <n-form-item :label="$t('账号登录')" :required="true" path="ip">
                            <n-switch v-model:value="params.accountLoginActive" :placeholder="$t('站点名称')" />
                        </n-form-item>
                        <n-radio-group v-model:value="params.ip" name="ip" path="ip">
                            <n-space>
                                <n-radio :value="0">{{ $t('密码') }}</n-radio>
                                <n-radio :value="1">{{ $t('验证码') }}</n-radio>
                            </n-space>
                        </n-radio-group>
                    </n-card>
                    <n-card class="w-1/3 mr-10">
                        <n-form-item :label="$t('手机号登录')" :required="true" path="ip">
                            <n-switch v-model:value="params.mobileLoginActive" :placeholder="$t('站点名称')" />
                        </n-form-item>
                        <n-radio-group v-model:value="params.ip" name="ip" path="ip">
                            <n-space>
                                <n-radio :value="0">{{ $t('密码') }}</n-radio>
                                <n-radio :value="1">{{ $t('验证码') }}</n-radio>
                            </n-space>
                        </n-radio-group>
                    </n-card>
                    <n-card class="w-1/3 mr-10">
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
                    </n-card>
                </div>

                <n-space justify="center">
                    <n-button type="success" @click="postData" :loading="loading">
                        <template #icon>
                            <TheIcon icon="ant-design:check-circle-outlined" />
                        </template>
                        {{ $t('保存') }}
                    </n-button>
                </n-space>
            </n-space>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
