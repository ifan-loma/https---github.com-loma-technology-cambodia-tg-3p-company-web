<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm } from '@/hooks';
    import { useLoading } from '@/hooks';
    import { postsaveapplicationSetting } from '@/api';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: any;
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
        domainName: [{ required: true, message: t('请输入域名'), trigger: ['blur', 'input'] }],
        siteAddressPc: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'] }],
        apkAddressIos: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'] }],
        siteAddressH5: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'] }],
        apkAddressAndroid: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'] }],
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
    <n-card class="flex-1 p-5 max-w-1000 h-550">
        <h1 class="mb-20 flex-y-center text-20">
            <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
            {{ props.label }}
        </h1>

        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('站点名称')" :required="true" path="domainName">
                <n-input v-model:value="params.domainName" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-grid :cols="24">
                <n-form-item-gi :span="8" :label="$t('Logo')" path="logoPath" :required="true">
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
            <n-form-item :label="$t('PC地址')" :required="true" path="siteAddressPc">
                <n-input v-model:value="params.siteAddressPc" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t('H5地址')" :required="true" path="siteAddressH5">
                <n-input v-model:value="params.siteAddressH5" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t('IOS下载地址')" :required="true" path="apkAddressIos">
                <n-input v-model:value="params.apkAddressIos" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t(' Android下载地址')" :required="true" path="apkAddressAndroid">
                <n-input v-model:value="params.apkAddressAndroid" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-space justify="center">
                <n-button type="success" @click="submit" :loading="loading">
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
