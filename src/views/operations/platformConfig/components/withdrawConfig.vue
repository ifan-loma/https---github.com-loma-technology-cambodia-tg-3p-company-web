<script lang="tsx" setup>
    import { postsaveapplicationSetting } from '@/api';
    import { useCustomForm, useLoading, useParams } from '@/hooks';
    import { FormRules } from 'naive-ui';

    const { t } = useI18n();

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: Request_API.PlatformSettingRes;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const PARAMS = {
        withdrawalMinMoney: 0, //每笔最底提现金额
        withdrawalMaxMoney: 0, //每笔最高提现金额
    };

    const rules: FormRules = {
        withdrawalMinMoney: [
            { required: true, message: t('The_bottom_amount_of_each_pen_can_not_be_empty'), trigger: ['blur', 'change'], type: 'number' },
        ],
        withdrawalMaxMoney: [
            { required: true, message: t('The_maximum_increase_in_each_pen_cannot_be_empty'), trigger: ['blur', 'change'], type: 'number' },
        ],
    };
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef, submit } = useCustomForm();
    const { params, generateParams } = useParams<any>(PARAMS, props);

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('WITHDRAWAL_CONFIGURATION')({ params: params.value });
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
                params.value.withdrawalMinMoney = parseFloat(params.value.withdrawalMinMoney);
                params.value.withdrawalMaxMoney = parseFloat(params.value.withdrawalMaxMoney);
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
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-form-item :label="$t('The_bottom_withdrawal_amount_per_pen')" path="withdrawalMinMoney">
                    <n-input-number v-model:value="params.withdrawalMinMoney" :placeholder="$t('The_bottom_withdrawal_amount_per_pen')" :min="0" />
                </n-form-item>
                <n-form-item :label="$t('The_maximum_withdrawal_amount_per_pen')" path="withdrawalMaxMoney">
                    <n-input-number v-model:value="params.withdrawalMaxMoney" :placeholder="$t('The_maximum_withdrawal_amount_per_pen')" :min="0" />
                </n-form-item>
                <n-space justify="center">
                    <n-button type="success" @click="submit" :loading="loading" v-auth="'rechargeSwitch'">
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
