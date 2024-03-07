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
        id: null,
        domainName: '',
        siteAddressH5: '',
        siteAddressPc: '',
        apkAddressIos: '',
        apkAddressAndroid: '',
        logoPath: '',
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const { formRef, submit, validate } = useCustomForm();
    const { params, initParams, generateParams } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        domainName: [{ required: true, message: t('请输入IP'), trigger: ['blur', 'input'] }],
        siteAddressPc: [{ required: true, message: t('请输入IP'), trigger: ['blur', 'input'] }],
        apkAddressIos: [{ required: true, message: t('请输入IP'), trigger: ['blur', 'input'] }],
        siteAddressH5: [{ required: true, message: t('请输入IP'), trigger: ['blur', 'input'] }],
        apkAddressAndroid: [{ required: true, message: t('请输入IP'), trigger: ['blur', 'input'] }],
        logoPath: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传Logo游戏图标'),
            },
        ],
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
    <n-card class="flex-1 p-5 max-w-1000 h-550">
        <h1 class="mb-20 flex-y-center text-20">
            <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
            {{ props.label }}
        </h1>

        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('站点名称')" :required="true" path="domainName">
                <n-input v-model:value="params.domainName" :placeholder="$t(' 站点名称')" />
            </n-form-item>
            <n-form-item :label="$t('Logo')" :required="true" path="logoPath">
                <Customupload v-model:src="params.logoPath" @finish="validate" />
                <n-space vertical mb-10>
                    <div class="text-12 color-#d03030">
                        {{ $t('请上传大小不超过2MB格式为png/jpg/jpeg的图片') }}
                    </div>
                </n-space>
            </n-form-item>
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
