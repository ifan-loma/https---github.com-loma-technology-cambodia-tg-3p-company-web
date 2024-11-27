<script lang="tsx" setup>
    import { createBankCardManagement, updateBankChannelManagement } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormItemRule, FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
        validBankChannelSettings: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: null,
        bankId: undefined,
        cardholdersName: '',
        bankCardnumber: '',
        sort: undefined,
        singleMinPayout: 0,
        singleMaxPayout: 0,
        singleMinReceive: 0,
        singleMaxReceive: 0,
        maxMonthlyDeposit: 0,
        paymentWarningAmount: 0,
        currentPaymentAmount: 0,
        remainingAvailableCredit: 0,
        purpose: 0,
        remarks: '',
        bankQrScan: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_new_receiving'), t('edit_receiving')],
    });

    const { formRef, submit, validate } = useCustomForm();

    const { params, generateParams, initParams } = useParams(PARAMS, props);

    const rules: FormRules = {
        bankId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('bank_name_cannot'),
            },
        ],
        cardholdersName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('cardholder_name_cannot'),
            },
        ],
        bankCardnumber: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('bank_card_number_cannot'),
            },
            {
                required: true,
                trigger: ['blur', 'input'],
                validator: async (rule: FormItemRule, value: string) => {
                    if (!value) return;
                    const isBankcardCheck = /^[1-9][0-9]{5,49}$/;
                    // const isBankcardCheck = /^[1-9](([0-9]{15,16})|([0-9]{18}))$/;
                    return new Promise<void>((resolve, reject) => {
                        if (!isBankcardCheck.test(value)) {
                            reject(new Error(t('Bank_card_number_format_error')));
                        } else {
                            resolve();
                        }
                    });
                },
            },
        ],
        sort: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('sorting_cannot'),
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
        maxMonthlyDeposit: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('monthly_maximum_receiving'),
            },
        ],
        paymentWarningAmount: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('receiving_warning_limit'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            isEdit.value ? await updateBankChannelManagement({ params: params.value }) : await createBankCardManagement({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('edit_receiving') : t('add_new_receiving'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInitParams = () => {
        initParams();
    };

    const handleInit = () => {
        props.curItemdetail.id ? generateParams() : handleInitParams();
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
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-grid :cols="2" :x-gap="24">
                    <n-form-item-gi label-placement="top" label-align="left" :label="$t('bank_name')" path="bankId">
                        <n-select v-model:value="params.bankId" :options="validBankChannelSettings" label-field="bankName" value-field="id" />
                    </n-form-item-gi>
                    <n-form-item-gi label-placement="top" label-align="left" :label="$t('cardholder_name')" :required="true" path="cardholdersName">
                        <CustomInput v-model:value="params.cardholdersName" :placeholder="$t('please_enter')" />
                    </n-form-item-gi>
                </n-grid>
                <n-grid :cols="2" :x-gap="24">
                    <n-form-item-gi label-placement="top" label-align="left" :label="$t('bank_card_number')" :required="true" path="bankCardnumber">
                        <CustomInput v-model:value="params.bankCardnumber" :placeholder="$t('please_enter')" />
                    </n-form-item-gi>
                    <n-form-item-gi label-placement="top" label-align="left" :label="$t('sort')" path="sort">
                        <n-input-number class="w-100%" v-model:value="params.sort" :min="1" :showButton="false" :precision="0" />
                    </n-form-item-gi>
                </n-grid>
                <n-grid :cols="2" :x-gap="24">
                    <n-form-item-gi label-placement="top" label-align="left" :label="$t('monthly_maximum')" path="maxMonthlyDeposit">
                        <n-input-number class="w-100%" v-model:value="params.maxMonthlyDeposit" :min="0" :showButton="false" :precision="2" />
                    </n-form-item-gi>

                    <n-form-item-gi label-placement="top" label-align="left" :label="$t('receiving_warning')" path="paymentWarningAmount">
                        <n-input-number class="w-100%" v-model:value="params.paymentWarningAmount" :min="0" :showButton="false" :precision="2" />
                    </n-form-item-gi>
                </n-grid>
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
                <n-form-item :label="$t('Bank_card_QR_code')" label-placement="top" label-align="left">
                    <Customupload ref="CustomuploadRef" v-model:src="params.bankQrScan" @finish="validate" :closevaliRatio="true" />
                </n-form-item>
                <n-form-item label-placement="top" label-align="left" :label="$t('remark')" required>
                    <CustomInput
                        type="textarea"
                        v-model:value="params.remarks"
                        :maxlength="100"
                        :placeholder="$t('within_100')"
                        :autosize="{
                            minRows: 4,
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
