<script lang="tsx" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { createBankCardManagement, updateBankChannelManagement } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.Bank>;
        validBankChannelSettings: Request_API.Bank[];
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.Bank = {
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
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_new_receiving'), t('edit_receiving')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.Bank>(initialParams, props);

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
        ],
        singleMaxPayout: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('single_transaction_maximum_withdrawal_amount'),
            },
        ],
        singleMinReceive: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('single_transaction_minimum_receiving'),
            },
        ],
        singleMaxReceive: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('single_transaction_maximum_receiving'),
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
        remarks: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('remarks_cannot_empty'),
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
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item label-placement="left" :label="$t('bank_name')" path="bankId">
                <n-select
                    v-model:value="params.bankId"
                    :options="validBankChannelSettings"
                    label-field="bankName"
                    value-field="id"
                    :placeholder="$t('5~10_character')" />
            </n-form-item>
            <n-form-item :label="$t('cardholder_name')" :required="true" path="cardholdersName">
                <CustomInput v-model:value="params.cardholdersName" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('bank_card_number')" :required="true" path="bankCardnumber">
                <CustomInput v-model:value="params.bankCardnumber" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('sort')" path="sort">
                <n-input-number class="w-100%" v-model:value="params.sort" :min="1" :showButton="false" :precision="0" />
            </n-form-item>

            <n-form-item :label="$t('single_transaction_minimum_withdrawal')" path="singleMinPayout">
                <n-input-number class="w-100%" v-model:value="params.singleMinPayout" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('single_transaction_maximum_withdrawal')" path="singleMaxPayout">
                <n-input-number class="w-100%" v-model:value="params.singleMaxPayout" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('single_transaction_minimum')" path="singleMinReceive">
                <n-input-number class="w-100%" v-model:value="params.singleMinReceive" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('single_transaction_maximum')" path="singleMaxReceive">
                <n-input-number class="w-100%" v-model:value="params.singleMaxReceive" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('monthly_maximum')" path="maxMonthlyDeposit">
                <n-input-number class="w-100%" v-model:value="params.maxMonthlyDeposit" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('receiving_warning')" path="paymentWarningAmount">
                <n-input-number class="w-100%" v-model:value="params.paymentWarningAmount" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <!-- <n-form-item :label="$t('current_receiving')" path="currentCollection">
                <n-input-number class="w-100%" v-model:value="params.currentCollection" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('remaining_available')" path="remainingCredit">
                <n-input-number class="w-100%" v-model:value="params.remainingCredit" :min="0" :showButton="false" :precision="2" />
            </n-form-item> -->

            <n-form-item :label="$t('remarks_')" path="remarks">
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
    </CustomModal>
</template>
