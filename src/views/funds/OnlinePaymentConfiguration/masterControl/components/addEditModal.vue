<script lang="tsx" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    // import { postSaveIp, putupdateIP } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.PaymentType>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.PaymentType = {
        id: null,
        paymentTypeId: undefined,
        // paymentChannelId: undefined,
        vendorId: undefined,
        currencyId: undefined,
        individualLimitMin: undefined,
        individualLimitMax: undefined,
        // fixedAmount: undefined,
        weighting: undefined,
        publicKey: '',
        privateKey: '',
        requestUrl: '',
        fallbackUrl: '',
        resultUrl: '',
        remark: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_new_deposit_type'), t('edit_deposit_type')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.PaymentType>(initialParams, props);

    const rules: FormRules = {
        paymentTypeId: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('payment_type_cannot'),
            },
        ],
        currencyId: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('payment_currency_cannot'),
            },
        ],
        vendorId: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('payment_vendor_cannot'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            // isEdit.value ? await putupdateIP({ params: params.value }) : await postSaveIp({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('edit_payment') : t('add_new_payment'), duration: 1000 });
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
    <CustomModal v-model:show="showModal" class="w-1000" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :x-gap="12" :cols="2">
                <n-grid-item>
                    <n-form-item :label="$t('withdrawal_type')" path="paymentTypeId">
                        <n-select v-model:value="params.paymentTypeId" :options="[]" label-field="paymentTypeName" value-field="id" />
                    </n-form-item>
                    <n-form-item :label="$t('payment_vendor')" path="vendorId">
                        <n-select v-model:value="params.vendorId" :options="[]" label-field="paymentTypeName" value-field="id" />
                    </n-form-item>
                    <n-form-item :label="$t('payment_currency')" path="currencyId">
                        <n-select v-model:value="params.currencyId" :options="[]" label-field="paymentTypeName" value-field="id" />
                    </n-form-item>
                    <n-form-item :label="$t('single_transaction')" path="individualLimit">
                        <n-input-number class="w-45%" v-model:value="params.individualLimitMin" :min="0" :showButton="false" :precision="2" />
                        <span class="w-10% text-center">~</span>
                        <n-input-number class="w-45%" v-model:value="params.individualLimitMax" :min="0" :showButton="false" :precision="2" />
                    </n-form-item>
                    <n-form-item :label="$t('weight')" path="weighting">
                        <n-input-number class="w-100%" v-model:value="params.weighting" :min="0" :showButton="false" :precision="0" />
                    </n-form-item>
                </n-grid-item>
                <n-grid-item>
                    <n-form-item :label="$t('public_key')" path="publicKey">
                        <n-input v-model:value="params.publicKey" :placeholder="$t('please_enter')" />
                    </n-form-item>
                    <n-form-item :label="$t('private_key')" path="privateKey">
                        <n-input v-model:value="params.privateKey" :placeholder="$t('please_enter')" />
                    </n-form-item>
                    <n-form-item :label="$t('request_url')" path="requestUrl">
                        <n-input v-model:value="params.requestUrl" :placeholder="$t('please_enter')" />
                    </n-form-item>
                    <n-form-item :label="$t('callback_url')" path="fallbackUrl">
                        <n-input v-model:value="params.fallbackUrl" :placeholder="$t('please_enter')" />
                    </n-form-item>
                    <n-form-item :label="$t('result_url')" path="resultUrl">
                        <n-input v-model:value="params.resultUrl" :placeholder="$t('please_enter')" />
                    </n-form-item>
                    <n-form-item :label="$t('remarks_')">
                        <n-input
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
                </n-grid-item>
            </n-grid>
        </CustomForm>
    </CustomModal>
</template>
