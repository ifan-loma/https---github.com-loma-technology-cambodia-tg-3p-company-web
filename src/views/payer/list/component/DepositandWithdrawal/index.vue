<script setup lang="ts">
    import { saveMinMaxAmount } from '@/api';
    import { useCustomModal } from '@/hooks';

    const { t } = useI18n();
    const props = defineProps<{
        show: boolean;
        dataList: any;
    }>();

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const emit = defineEmits<Emits>();

    const { showModal } = useCustomModal(props, emit);

    const params = ref({
        providerId: '', //支付商ID - Payer ID
        merchantId: '', //商户ID - Merchant ID
        singleMinPayout: undefined, //单笔最小出款金额
        singleMaxPayout: undefined, //单笔最大出款金额
        singleMinReceive: undefined, //单笔最小收款金额
        singleMaxReceive: undefined, //单笔最大收款金额
    });

    const rules = {
        singleMinReceive: {
            type: 'number',
            required: true,
            message: t('Cant_be_empty'),
            trigger: ['blur', 'input'],
        },
        singleMaxReceive: {
            type: 'number',
            required: true,
            message: t('Cant_be_empty'),
            trigger: ['blur', 'input'],
        },
        singleMinPayout: {
            type: 'number',
            required: true,
            message: t('Cant_be_empty'),
            trigger: ['blur', 'input'],
        },
        singleMaxPayout: {
            type: 'number',
            required: true,
            message: t('Cant_be_empty'),
            trigger: ['blur', 'input'],
        },
    };

    const loading = ref(false);
    const saveHandle = async () => {
        try {
            loading.value = true;
            await saveMinMaxAmount({
                params: params.value,
            });
            emit('update:show', false);
            emit('getData');
            window.$notification?.success({ title: t('save_successful'), duration: 1000 });
        } finally {
            loading.value = false;
        }
    };

    watch(
        () => props.show,
        () => {
            params.value.merchantId = props.dataList.merchantId;
            params.value.providerId = props.dataList.providerId;
            params.value.singleMinPayout = props.dataList.singleMinPayout || undefined; //单笔最小出款金额
            params.value.singleMaxPayout = props.dataList.singleMaxPayout || undefined; //单笔最大出款金额
            params.value.singleMinReceive = props.dataList.singleMinReceive || undefined; //单笔最小收款金额
            params.value.singleMaxReceive = props.dataList.singleMaxReceive || undefined; //单笔最大收款金额
        },
    );
</script>

<template>
    <n-drawer v-model:show="showModal" :width="502" placement="right" :mask-closable="false">
        <n-drawer-content :title="$t('Deposit_and_Withdrawal_Configuration')" closable>
            <n-form ref="formRef" :label-width="80" :model="params" :rules="rules">
                <n-form-item :label="$t('Single_payment_amount_range')">
                    <n-space items="center">
                        <n-form-item path="singleMinReceive" :show-label="false">
                            <n-input-number
                                v-model:value="params.singleMinReceive"
                                :placeholder="$t('Minimum_single_payment_amount')"
                                :show-button="false"
                                :min="0"
                                :max="params.singleMaxReceive" />
                        </n-form-item>
                        <n-form-item :show-label="false">
                            <span>-</span>
                        </n-form-item>
                        <n-form-item path="singleMinReceive" :show-label="false">
                            <n-input-number
                                v-model:value="params.singleMaxReceive"
                                :placeholder="$t('Maximum_single_payment_amount')"
                                :show-button="false"
                                :min="params.singleMinReceive" />
                        </n-form-item>
                    </n-space>
                </n-form-item>
                <n-form-item :label="$t('Single_withdrawal_amount_range')">
                    <n-space items="center">
                        <n-form-item path="singleMinPayout" :show-label="false">
                            <n-input-number
                                v-model:value="params.singleMinPayout"
                                :placeholder="$t('Minimum_single_withdrawal_amount')"
                                :show-button="false"
                                :min="0"
                                :max="params.singleMaxPayout" />
                        </n-form-item>
                        <n-form-item :show-label="false">
                            <span>-</span>
                        </n-form-item>
                        <n-form-item path="singleMaxPayout" :show-label="false">
                            <n-input-number
                                v-model:value="params.singleMaxPayout"
                                :placeholder="$t('Maximum_single_withdrawal_amount')"
                                :show-button="false"
                                :min="params.singleMinPayout" />
                        </n-form-item>
                    </n-space>
                </n-form-item>
            </n-form>
            <template #footer>
                <div class="flex justify-center w-100%">
                    <n-button type="info" @click="saveHandle" :loading="loading">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
</template>
