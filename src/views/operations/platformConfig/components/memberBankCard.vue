<script lang="ts" setup>
    import { postsaveapplicationSetting } from '@/api';
    import { useCustomForm, useLoading, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: Request_API.PlatformSettingRes;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const PARAMS = {
        maxSupportedBankCard: null,
    };

    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef, submit } = useCustomForm();
    const { params, generateParams } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        maxSupportedBankCard: [{ required: true, message: t('please_enter_the_maximum'), trigger: ['blur', 'input'], type: 'number' }],
    };

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('BANK_CARD_CONFIG')({ params: params.value });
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
            <p class="color-#ef9f1d">{{ $t('maximum_supported') }}</p>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-form-item :label="$t('binding_bank')" :required="true" path="maxSupportedBankCard">
                    <n-input-number v-model:value="params.maxSupportedBankCard" :min="0" />
                </n-form-item>
                <n-space justify="center">
                    <n-button type="success" @click="submit" :loading="loading" v-auth="'memberBankCard'">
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
