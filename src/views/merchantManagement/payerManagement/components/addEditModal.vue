<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { postsaveUpdatePayer } from '@/api';
    import { useCustomModal, useParams, useCustomForm } from '@/hooks';
    import bankSettingModal from './bankSettingModal.vue';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.findAllPayerRes>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const { t } = useI18n();

    const STATUS_OPTION = [
        {
            label: t('启用'),
            value: 1,
        },
        {
            label: t('停用'),
            value: 0,
        },
    ];
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: null,
        payerName: '',
        payerCode: '',
        orderAddress: '',
        inquiryAddress: '',
        synchronizationAddress: '',
        paymentOrderAddress: '',
        paymentOrderInquiryAddress: '',
        paymentConfirmationAddress: '',
        paymentCounterCheckAddress: '',
        complaintInquiryAddress: '',
        complaintRequestAddress: '',
        complaintCallbackAddress: '',
        complaintCancellationAddress: '',
        balanceInquiryAddress: '',
        payerDomainName: '',
        status: 1,
        remark: '',
        bankConfig: [],
    };

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增支付商'), t('编辑支付商')],
        id: 'id',
    });
    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveUpdatePayerParams>(PARAMS, props);

    const rules: FormRules = {
        payerName: [{ required: true, message: t('充值类型和提款类型不能都为空'), trigger: ['blur', 'change'] }],
        payerCode: [{ required: true, message: t('充值类型和提款类型不能都为空'), trigger: ['blur', 'change'] }],
        remark: [{ required: true, message: t('备注信息不能为空'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const { message } = await postsaveUpdatePayer({ params: params.value });
            window.$notification?.success({ title: t(message), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
        params.value.bankConfig = props.curItemdetail.bankConfig ? props.curItemdetail.bankConfig : [];
        params.value.status = props.curItemdetail.status ? 1 : 0;
    };

    const handleInit = () => (props.curItemdetail.id ? handleParams() : initParams());

    const showSettingModal = ref(false);

    const handleSettingModal = () => {
        showSettingModal.value = true;
    };

    const setBankConfigData = data => {
        params.value.bankConfig = data;
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-1100" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" :show-feedback="false">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('支付商名称')" path="payerName" :show-feedback="true">
                    <n-input v-model:value="params.payerName" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('支付商编码')" path="payerCode" :show-feedback="true">
                    <n-input v-model:value="params.payerCode" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('银行设定')">
                    <n-button block type="primary" @click="handleSettingModal">{{ $t('编辑') }}</n-button>
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('网银下单地址')">
                    <n-input v-model:value="params.orderAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('网银订单查询地址')">
                    <n-input v-model:value="params.inquiryAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('网银异步同步地址')">
                    <n-input v-model:value="params.synchronizationAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('代付下单地址')">
                    <n-input v-model:value="params.paymentOrderAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('代付订单查询地址')">
                    <n-input v-model:value="params.paymentOrderInquiryAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('代付确认地址')">
                    <n-input v-model:value="params.paymentConfirmationAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('代付反查地址')">
                    <n-input v-model:value="params.paymentCounterCheckAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('申诉申请地址')">
                    <n-input v-model:value="params.complaintRequestAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('申诉查询地址')">
                    <n-input v-model:value="params.complaintInquiryAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('申诉回调地址')">
                    <n-input v-model:value="params.complaintCallbackAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('申诉取消地址')">
                    <n-input v-model:value="params.complaintCancellationAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('余额查询地址')">
                    <n-input v-model:value="params.balanceInquiryAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('支付商域名')">
                    <n-input v-model:value="params.payerDomainName" />
                </n-form-item-gi>
            </n-grid>
            <n-form-item :label="$t('状态')" path="status" class="mb-15">
                <n-radio-group v-model:value="params.status">
                    <n-space>
                        <n-radio v-for="(option, index) in STATUS_OPTION" :key="index" :value="option.value">
                            {{ option.label }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('描述')" path="remark">
                <n-input
                    type="textarea"
                    v-model:value="params.remark"
                    :maxlength="100"
                    :placeholder="$t('100字以内')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
        <bankSettingModal
            v-model:show="showSettingModal"
            :bankDetails="(params.bankConfig as Request_API.bankConfig[])"
            @setBankConfigData="setBankConfigData" />
    </CustomModal>
</template>
