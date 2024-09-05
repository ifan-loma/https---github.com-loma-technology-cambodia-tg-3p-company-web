<script lang="tsx" setup>
    import { channelWithdrawSave } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.PaymentType>;
        payerSelectList: any[];
        currencySelectList: Partial<Request_API.allCurrenciesRes>[];
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
        (e: 'currencyUpdate', val: number): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.PaymentType = {
        id: undefined,
        currencyId: undefined, //币种id
        providerId: undefined, //支付商id
        channelName: '', //通道名称
        orderSort: undefined, //排序值
        isEnabled: 1, // 通道状态 -是否启用 1是 0否
        singleMinAmount: 0, //单笔限额 - 下限
        singleMaxAmount: 0, //单笔限额 -上限
        remark: '', //备注
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_withdrawal'), t('edit_withdrawal')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.PaymentType>(initialParams, props);

    const validateIndividualLimit = () => {
        if (typeof params.value.singleMinAmount !== 'number' && typeof params.value.singleMaxAmount !== 'number') {
            return Promise.reject(new Error(t('maximum_and')));
        } else if (typeof params.value.singleMinAmount !== 'number') {
            return Promise.reject(new Error(t('minimum_single')));
        } else if (typeof params.value.singleMaxAmount !== 'number') {
            return Promise.reject(new Error(t('maximum_single')));
        } else if (params.value.singleMinAmount > params.value.singleMaxAmount) {
            return Promise.reject(new Error(t('minimum_value')));
        } else {
            return Promise.resolve();
        }
    };

    const rules: FormRules = {
        currencyId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('currency_type_cannot'),
            },
        ],
        providerId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('payment_vendor_cannot_be'),
            },
        ],
        channelName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('channel_name_cannot'),
            },
        ],
        orderSort: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('sorting_cannot'),
            },
        ],
        isEnabled: [
            {
                type: 'boolean',
                required: true,
                trigger: ['blur', 'input'],
                message: t('channel_status_cannot'),
            },
        ],
        individualLimit: [
            {
                required: true,
                validator: validateIndividualLimit,
                trigger: ['blur', 'input'],
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await channelWithdrawSave({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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

    const currencyUpdate = async (value: number) => {
        params.value.currencyId = value;
        params.value.providerId = null;
        emit('currencyUpdate', value);
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('currency_type')" path="currencyId">
                <n-select
                    v-model:value="params.currencyId"
                    :options="currencySelectList"
                    label-field="currencyName"
                    value-field="currencyId"
                    :placeholder="$t('please_select_currency')"
                    :on-update:value="currencyUpdate" />
            </n-form-item>

            <n-form-item :label="$t('payment_vendor_')" path="providerId">
                <n-select
                    v-model:value="params.providerId"
                    :options="payerSelectList"
                    label-field="payerName"
                    value-field="id"
                    :placeholder="$t('please_select_payment')" />
            </n-form-item>
            <n-form-item :label="$t('channel_name')" path="channelName">
                <CustomInput v-model:value="params.channelName" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('sort')" path="orderSort">
                <n-input-number class="w-100%" v-model:value="params.orderSort" :min="0" :showButton="false" :precision="0" />
            </n-form-item>
            <n-form-item :label="$t('channel_status')" :required="true" path="isEnabled">
                <n-radio-group v-model:value="params.isEnabled" name="isEnabled" :required="true">
                    <n-space>
                        <n-radio :value="true">{{ $t('open') }}</n-radio>
                        <n-radio :value="false">{{ $t('close') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('single_transaction')" path="individualLimit">
                <n-input-number class="w-45%" v-model:value="params.singleMinAmount" :min="0" :showButton="false" :precision="2" />
                <span class="w-10% text-center">~</span>
                <n-input-number class="w-45%" v-model:value="params.singleMaxAmount" :min="0" :showButton="false" :precision="2" />
            </n-form-item>
            <n-form-item :label="$t('remarks_')">
                <CustomInput
                    type="textarea"
                    v-model:value="params.remark"
                    :maxlength="200"
                    :placeholder="$t('within_200')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
