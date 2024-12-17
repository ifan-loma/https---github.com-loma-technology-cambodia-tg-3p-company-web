<script lang="tsx" setup>
    import { updateVirtualCoinWallet } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
        virtualCoinList: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: undefined,
        virtualCoinId: null, //虚拟币ID
        protocolsId: null, //协议ID
        walletAddress: '', //钱包地址
        protocols: '',
        singleMinPayout: 0,
        singleMaxPayout: 0,
        singleMinReceive: 0,
        singleMaxReceive: 0,
        isEnabled: 1, //状态(1-启用 0--不启用) is enabled 1:enabled 2:disabled
        remarks: '', //备注
        sort: 1, //排序值
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('New_wallet'), t('Edit_wallet')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams(PARAMS, props);

    const rules: FormRules = {
        virtualCoinId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'change'],
                message: t('currency_cannot'),
            },
        ],
        protocolsId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'change'],
                message: t('The_virtual_currency_agreement_cannot_be_empty'),
            },
        ],
        walletAddress: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('wallet_address_cannot_empty'),
            },
        ],
        singleMinPayout: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('single_transaction_minimum_withdrawal_amount'),
            },
            {
                required: true,
                trigger: ['blur', 'input'],
                validator: async (rule: FormItemRule, value: string) => {
                    if (!value) return;
                    return new Promise<void>((resolve, reject) => {
                        if (Number(value) > Number(params.value.singleMaxPayout)) {
                            reject(new Error(t('The_minimum_amount_must_be_less_than_the_maximum_amount')));
                        } else {
                            resolve();
                        }
                    });
                },
            },
        ],
        singleMaxPayout: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('single_transaction_maximum_withdrawal_amount'),
            },
            {
                required: true,
                trigger: ['blur', 'input'],
                validator: async (rule: FormItemRule, value: string) => {
                    if (!value) return;
                    return new Promise<void>((resolve, reject) => {
                        if (Number(value) < Number(params.value.singleMinPayout)) {
                            reject(new Error(t('The_maximum_amount_must_be_less_than_the_minimum_amount')));
                        } else {
                            resolve();
                        }
                    });
                },
            },
        ],
        singleMinReceive: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('single_transaction_minimum_receiving'),
            },
            {
                required: true,
                trigger: ['blur', 'input'],
                validator: async (rule: FormItemRule, value: string) => {
                    if (!value) return;
                    return new Promise<void>((resolve, reject) => {
                        if (Number(value) > Number(params.value.singleMaxReceive)) {
                            reject(new Error(t('The_minimum_amount_must_be_less_than_the_maximum_amount')));
                        } else {
                            resolve();
                        }
                    });
                },
            },
        ],
        singleMaxReceive: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('single_transaction_maximum_receiving'),
            },
            {
                required: true,
                trigger: ['blur', 'input'],
                validator: async (rule: FormItemRule, value: string) => {
                    if (!value) return;
                    return new Promise<void>((resolve, reject) => {
                        if (Number(value) < Number(params.value.singleMinReceive)) {
                            reject(new Error(t('The_maximum_amount_must_be_less_than_the_minimum_amount')));
                        } else {
                            resolve();
                        }
                    });
                },
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await updateVirtualCoinWallet({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        if (props.curItemdetail.id) {
            generateParams();
            coinProtocolsList.value = props.virtualCoinList.find((v: any) => v.id === params.value.virtualCoinId).coinProtocolsList ?? [];
        } else {
            coinProtocolsList.value = [];
            initParams();
        }
    };

    const coinProtocolsList = ref([]);
    const virtualCoinChange = (val: any, option: any) => {
        coinProtocolsList.value = option.coinProtocolsList;
    };

    const allowInput = (val: any) => {
        if (val.indexOf(' ') !== -1) {
            return false;
        } else {
            return true;
        }
    };

    watch(
        () => props.show,
        o => {
            if (o) handleInit();
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="550" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" label-width="100" label-placement="top" label-align="left">
                <n-form-item :label="$t('Virtual_currency_name')" path="virtualCoinId">
                    <n-select
                        v-model:value="params.virtualCoinId"
                        :options="virtualCoinList"
                        value-field="id"
                        label-field="coinName"
                        @update:value="virtualCoinChange" />
                </n-form-item>
                <n-form-item :label="$t('Virtual_currency_protocol')" path="protocolsId">
                    <n-select v-model:value="params.protocolsId" :options="coinProtocolsList" value-field="id" label-field="protocols" />
                </n-form-item>

                <n-form-item :label="$t('Wallet_address')" path="walletAddress">
                    <n-input v-model:value="params.walletAddress" :placeholder="$t('Wallet_address')" clearable :allow-input="allowInput" />
                </n-form-item>
                <n-form-item label-placement="top" label-align="left" :show-feedback="false" required :label="$t('Single_withdrawal_amount_range')">
                    <n-space items="center" justify="space-between">
                        <n-form-item path="singleMinPayout" :show-label="false">
                            <n-input-number
                                :placeholder="$t('Minimum_single_withdrawal_amount')"
                                v-model:value="params.singleMinPayout"
                                :min="0"
                                :showButton="false"
                                :precision="2" />
                        </n-form-item>
                        <n-form-item :show-label="false">
                            <span>-</span>
                        </n-form-item>
                        <n-form-item path="singleMaxPayout" :show-label="false">
                            <n-input-number
                                :placeholder="$t('Maximum_single_withdrawal_amount')"
                                v-model:value="params.singleMaxPayout"
                                :min="0"
                                :showButton="false"
                                :precision="2" />
                        </n-form-item>
                    </n-space>
                </n-form-item>
                <n-form-item label-placement="top" label-align="left" :show-feedback="false" required :label="$t('Single_payment_amount_range')">
                    <n-space items="center">
                        <n-form-item path="singleMinReceive">
                            <n-input-number
                                class="w-100%"
                                :placeholder="$t('single_transaction_minimum')"
                                v-model:value="params.singleMinReceive"
                                :min="0"
                                :showButton="false"
                                :precision="2" />
                        </n-form-item>
                        <n-form-item :show-label="false">
                            <span>-</span>
                        </n-form-item>
                        <n-form-item path="singleMaxReceive">
                            <n-input-number
                                class="w-100%"
                                :placeholder="$t('single_transaction_maximum')"
                                v-model:value="params.singleMaxReceive"
                                :min="0"
                                :showButton="false"
                                :precision="2" />
                        </n-form-item>
                    </n-space>
                </n-form-item>
                <n-form-item :label="$t('status')" path="isEnabled" required>
                    <n-radio-group v-model:value="params.isEnabled">
                        <n-space>
                            <n-radio :value="1" :label="$t('enable')"></n-radio>
                            <n-radio :value="0" :label="$t('disable')"></n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item>
                <n-form-item :label="$t('sort')" path="sort">
                    <n-input-number v-model:value="params.sort" :min="1" :placeholder="$t('sort')" />
                </n-form-item>
                <n-form-item :label="$t('remark')">
                    <CustomInput
                        type="textarea"
                        v-model:value="params.remarks"
                        :maxlength="100"
                        :placeholder="$t('within_100')"
                        :autosize="{
                            minRows: 4,
                            maxRows: 6,
                        }"
                        show-count />
                </n-form-item>
            </CustomForm>
            <template #footer>
                <div class="w-100% f-c-c">
                    <n-button type="primary" @click="submit" :loading="modalLoading">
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
