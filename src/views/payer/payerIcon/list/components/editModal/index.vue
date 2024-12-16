<script lang="tsx" setup>
    import { addOrEidtList } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { FormRules } from 'naive-ui';
    const { t } = useI18n();

    interface Props {
        show: boolean;
        curItemdetail: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const PARAMS = {
        id: null,
        payerName: '', //支付商名称
        payerCode: '', //支付商编码
        payerIcon: '', //支付商图标
        domainAddress: '', //域名地址
        paymentType: 1,
        isEnabled: true,
        remarks: '',
    };

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { showModal, modalLoading, title, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_payment_provider_icon'), t('edit_payment_provider_icon')],
    });
    const { params, initParams } = useParams<any>(PARAMS, props);
    const { formRef, submit, validate } = useCustomForm();
    const rules: FormRules = {
        payerName: [{ required: true, message: t('The_name_of_the_payment_dealer_cannot_be_empty'), trigger: ['blur', 'input'] }],
        payerCode: [{ required: true, message: t('Payment_coding_cannot_be_empty'), trigger: ['blur', 'input'] }],
        payerIcon: [{ required: true, message: t('Payment_icons_cannot_be_empty'), trigger: ['blur', 'input'] }],
    };

    const handleInit = () => {
        if (props.curItemdetail.id) {
            params.value = {
                id: props.curItemdetail.id,
                payerName: props.curItemdetail.payerName, //支付商名称
                payerCode: props.curItemdetail.payerCode, //支付商编码
                payerIcon: props.curItemdetail.payerIcon, //支付商图标
                domainAddress: props.curItemdetail.domainAddress, //域名地址
                paymentType: props.curItemdetail.paymentType,
                isEnabled: props.curItemdetail.isEnabled,
                remarks: props.curItemdetail.remarks,
            };
        } else {
            initParams();
        }
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await addOrEidtList({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    watch(
        () => showModal.value,
        o => {
            if (o) handleInit();
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" :width="650" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" label-placement="top" label-align="left">
                <n-form-item :label="$t('payment_provider')" path="payerName">
                    <CustomInput v-model:value="params.payerName" clearable />
                </n-form-item>
                <n-form-item :label="$t('payment_provider_code')" path="payerCode">
                    <CustomInput v-model:value="params.payerCode" clearable />
                </n-form-item>
                <n-form-item :label="$t('Payment_icon')" path="payerIcon">
                    <Customupload v-model:src="params.payerIcon" :closevaliRatio="true" @finish="validate" />
                    <div class="text-12 color-#d03030">
                        {{ $t('please_upload_an_image') }}
                        <!-- {{ $t('image_size') }} -->
                    </div>
                </n-form-item>
                <n-form-item :label="$t('Business_type')" path="paymentType" required>
                    <n-radio-group v-model:value="params.paymentType">
                        <n-space>
                            <n-radio :value="1" :label="$t('deposit_')"></n-radio>
                            <n-radio :value="2" :label="$t('withdrawal')"></n-radio>
                            <n-radio :value="3" :label="$t('deposit_and')"></n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item>
                <n-form-item :label="$t('status')" path="isEnabled" required>
                    <n-radio-group v-model:value="params.isEnabled">
                        <n-space>
                            <n-radio :value="true" :label="$t('enable')"></n-radio>
                            <n-radio :value="false" :label="$t('disable')"></n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item>
                <n-form-item :label="$t('domain_address')" path="domainAddress">
                    <CustomInput v-model:value="params.domainAddress" clearable />
                </n-form-item>
                <n-form-item :label="$t('remark')" path="remarks" label-placement="top" label-align="left">
                    <CustomInput type="textarea" v-model:value="params.remarks" :maxlength="100" :placeholder="$t('within_100')" show-count />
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
