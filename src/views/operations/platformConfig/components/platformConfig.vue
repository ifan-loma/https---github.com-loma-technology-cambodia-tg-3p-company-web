<script lang="ts" setup>
    import { postsaveapplicationSetting } from '@/api';
    import { useCustomForm, useLoading } from '@/hooks';
    import type { FormItemRule, FormRules } from 'naive-ui';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: Request_API.PlatformSettingRes;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const params = ref({
        id: null,
        domainName: '',
        siteAddressH5: '',
        siteAddressPc: '',
        apkAddressIos: '',
        apkAddressAndroid: '',
        logoPath: '',
    });
    const { t } = useI18n();

    const emit = defineEmits<Emits>();
    const props = defineProps<Props>();
    const { formRef, validate, submit } = useCustomForm();

    const rules: FormRules = {
        domainName: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'] }],
        siteAddressPc: [
            {
                required: true,
                trigger: ['blur', 'input'],
                validator(rule: FormItemRule, value: string) {
                    const regex =
                        /^(https?:\/\/)?((([a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,6})|localhost|(\d{1,3}\.){3}\d{1,3}|(\[[0-9a-fA-F:]{1,39}\]))(:\d{1,5})?(\/[^\s]*)?$/;
                    if (!value) {
                        return new Error(t('PC地址不能为空'));
                    } else if (!regex.test(value)) {
                        return new Error(t('PC地址格式有误，请重新输入'));
                    } else {
                        return true;
                    }
                },
            },
        ],
        siteAddressH5: [
            {
                required: true,
                trigger: ['blur', 'input'],
                validator(rule: FormItemRule, value: string) {
                    const regex =
                        /^(https?:\/\/)?((([a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,6})|localhost|(\d{1,3}\.){3}\d{1,3}|(\[[0-9a-fA-F:]{1,39}\]))(:\d{1,5})?(\/[^\s]*)?$/;
                    if (!value) {
                        return new Error(t('H5地址不能为空'));
                    } else if (!regex.test(value)) {
                        return new Error(t('H5地址格式有误，请重新输入'));
                    } else {
                        return true;
                    }
                },
            },
        ],

        apkAddressIos: [
            {
                required: true,
                trigger: ['blur', 'input'],
                validator(rule: FormItemRule, value: string) {
                    const regex =
                        /^(https?:\/\/)?((([a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,6})|localhost|(\d{1,3}\.){3}\d{1,3}|(\[[0-9a-fA-F:]{1,39}\]))(:\d{1,5})?(\/[^\s]*)?$/;
                    if (!value) {
                        return new Error(t('IOS下载地址不能为空'));
                    } else if (!regex.test(value)) {
                        return new Error(t('IOS下载地址格式有误，请重新输入'));
                    } else {
                        return true;
                    }
                },
            },
        ],
        apkAddressAndroid: [
            {
                required: true,
                trigger: ['blur', 'input'],
                validator(rule: FormItemRule, value: string) {
                    const regex =
                        /^(https?:\/\/)?((([a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,6})|localhost|(\d{1,3}\.){3}\d{1,3}|(\[[0-9a-fA-F:]{1,39}\]))(:\d{1,5})?(\/[^\s]*)?$/;
                    if (!value) {
                        return new Error(t('Android下载地址不能为空'));
                    } else if (!regex.test(value)) {
                        return new Error(t('Android下载地址格式有误，请重新输入'));
                    } else {
                        return true;
                    }
                },
            },
        ],
    };

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('PLATFORM_CONFIG')({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
        } finally {
            setLoading(false);
        }
    };
    const generateParams = () => {
        for (const key in params.value) {
            params.value[key] = props.curItemdetail[key];
        }
    };

    watch(
        () => props.curItemdetail.id,
        () => {
            generateParams();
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
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-form-item :label="$t('站点名称')" :required="true" path="domainName">
                    <n-input v-model:value="params.domainName" />
                </n-form-item>
                <n-grid :cols="24">
                    <n-form-item-gi :span="8" label="Logo" path="logoPath" :required="true">
                        <Customupload v-model:src="params.logoPath" @finish="validate" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="16">
                        <n-space vertical class="text-12 color-#d03030">
                            <div>
                                {{ $t('图片格式仅支持png/jpg/jpeg') }}
                            </div>
                            <div>
                                {{ $t('图片大小不能超过1MB') }}
                            </div>
                        </n-space>
                    </n-form-item-gi>
                </n-grid>
                <n-form-item :label="'PC' + $t('地址')" :required="true" path="siteAddressPc">
                    <n-input v-model:value="params.siteAddressPc" />
                </n-form-item>
                <n-form-item :label="'H5' + $t('地址')" :required="true" path="siteAddressH5">
                    <n-input v-model:value="params.siteAddressH5" />
                </n-form-item>
                <n-form-item :label="'IOS' + $t('下载地址')" :required="true" path="apkAddressIos">
                    <n-input v-model:value="params.apkAddressIos" />
                </n-form-item>
                <n-form-item :label="'Android' + $t('下载地址')" :required="true" path="apkAddressAndroid">
                    <n-input v-model:value="params.apkAddressAndroid" />
                </n-form-item>
                <n-space justify="center">
                    <n-button type="success" @click="submit" :loading="loading" v-auth="'platformConfig'">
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
