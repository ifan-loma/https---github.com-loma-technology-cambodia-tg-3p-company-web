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
        domainName: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'] }],
        logoPath: [{ required: true, message: t('LOGO_cannot_be_empty'), trigger: ['change'] }],
        siteAddressPc: [
            {
                required: true,
                trigger: ['blur', 'input'],
                validator(rule: FormItemRule, value: string) {
                    if (!value) {
                        return new Error(t('pc_address'));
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
                    if (!value) {
                        return new Error(t('h5_address'));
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
                    if (!value) {
                        return new Error(t('ios_download'));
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
                    if (!value) {
                        return new Error(t('android_download'));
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
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
        () => props.curItemdetail,
        () => {
            generateParams();
        },
        {
            deep: true,
        },
    );
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000">
        <n-space vertical size="large">
            <h1 class="flex text-20 items-baseline">
                <span class="mr-16">{{ props.label }}</span>
                <span class="text-red-600 text-12">*{{ $t('Tips_Use_to_separate_multiple_addresses') }}</span>
            </h1>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-form-item :label="$t('site_name')" :required="true" path="domainName">
                    <n-input v-model:value="params.domainName" />
                </n-form-item>
                <n-grid :cols="24">
                    <n-form-item-gi :span="8" label="LOGO" path="logoPath">
                        <Customupload :closevaliRatio="true" v-model:src="params.logoPath" @finish="validate" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="16">
                        <n-space vertical class="text-12 color-#d03030">
                            <div>
                                {{ $t('image_format') }}
                            </div>
                            <div>
                                {{ $t('image_size_cannot') }}
                            </div>
                        </n-space>
                    </n-form-item-gi>
                </n-grid>
                <n-form-item :label="'PC' + $t('address')" :required="true" path="siteAddressPc">
                    <n-input v-model:value="params.siteAddressPc" />
                </n-form-item>
                <n-form-item :label="'H5' + $t('address')" :required="true" path="siteAddressH5">
                    <n-input v-model:value="params.siteAddressH5" />
                </n-form-item>
                <n-form-item :label="'IOS' + $t('download_address')" :required="true" path="apkAddressIos">
                    <n-input v-model:value="params.apkAddressIos" />
                </n-form-item>
                <n-form-item :label="'Android' + $t('download_address')" :required="true" path="apkAddressAndroid">
                    <n-input v-model:value="params.apkAddressAndroid" />
                </n-form-item>
                <n-space justify="center">
                    <n-button type="success" @click="submit" :loading="loading" v-auth="'platformConfig'">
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
