<!--
 * @Author: your name
 * @Date: 2024-08-01 11:35:33
 * @LastEditors: your name
 * @LastEditTime: 2024-08-01 12:09:13
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\config\platformConfig\components\rechargeSwitch.vue
-->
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
        rechargedVoucherSwitch: 0,
        rechargedVoucherIdSwitch: 0,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef } = useCustomForm();
    const { params, generateParams } = useParams<any>(PARAMS, props);

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('RECHARGE_VOUCHER_CONFIG')({ params: params.value });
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
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000">
        <n-space vertical size="large">
            <h1 class="flex-y-center text-20">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                {{ props.label }}
            </h1>
            <CustomForm ref="formRef" :model="params">
                <n-form-item :label="$t('upload_recharge')" :required="true" path="ip">
                    <n-switch v-model:value="params.rechargedVoucherSwitch" :placeholder="$t('site_name')" />
                </n-form-item>
                <n-form-item :label="$t('upload_recharge_id')" :required="true" path="ip">
                    <n-switch v-model:value="params.rechargedVoucherIdSwitch" :placeholder="$t('site_name')" />
                </n-form-item>
                <n-space justify="center">
                    <n-button type="success" @click="postData" :loading="loading" v-auth="'rechargeSwitch'">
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
