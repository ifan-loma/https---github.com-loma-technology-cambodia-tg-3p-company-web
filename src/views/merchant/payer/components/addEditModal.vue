<script lang="ts" setup>
    import { postsaveUpdatePayer } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';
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
            value: true,
        },
        {
            label: t('禁用'),
            value: false,
        },
    ];
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: 0,
        payerName: '',
        payerCode: '',
        domainAddress: '',
        isEnabled: true,
        remarks: '',
        kkOwn: true,
        payerIcon: '',
        bankAddressInfo: {
            id: 0,
            bizTypeCode: 0,
            betAddress: '',
            syncAddress: '',
            searchAddress: '',
        },
        blockChainAddressInfo: {
            id: 0,
            bizTypeCode: 0,
            paymentBetAddress: '',
            confirmAddress: '',
            paymentSearchAddress: '',
            reverseAddress: '',
        },
        complaintAddressInfo: {
            id: 0,
            bizTypeCode: 0,
            applyAddress: '',
            complaintSearchAddress: '',
            callbackAddress: '',
            cancelAddress: '',
            balanceAddress: '',
        },
        bankConfig: [
            {
                id: 0,
                bizTypeCode: 0,
                fromName: '',
                fromCode: '',
                orderSort: 0,
                isEnabled: true,
            },
        ],
    };
    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增支付商'), t('编辑支付商')],
        id: 'id',
    });
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams, initParams } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        payerName: [{ required: true, message: t('支付商名称不能为空'), trigger: ['blur', 'change'] }],
        payerCode: [{ required: true, message: t('支付商编码不能为空'), trigger: ['blur', 'change'] }],
        payerIcon: [{ required: true, message: t('支付商图标不能为空'), trigger: ['change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await postsaveUpdatePayer({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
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
    <CustomModal v-model:show="showModal" class="w-1200" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" :show-feedback="false">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('支付商名称')" path="payerName" :show-feedback="true">
                    <CustomInput v-model:value="params.payerName" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('支付商编码')" path="payerCode" :show-feedback="true">
                    <CustomInput v-model:value="params.payerCode" :maxLength="15" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('支付商图标')" path="payerIcon" :show-feedback="true">
                    <Customupload v-model:src="params.payerIcon" @finish="validate" />
                    <div class="text-12 color-#d03030">
                        {{ $t('请上传大小不超过1MB格式为png/jpg/jpeg的图片') }}
                    </div>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('银行设定')">
                    <n-button block type="primary" @click="handleSettingModal">{{ $t('编辑') }}</n-button>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('网银下单地址')">
                    <CustomInput v-model:value="params.bankAddressInfo.betAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('网银订单查询地址')">
                    <CustomInput v-model:value="params.bankAddressInfo.searchAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('网银异步同步地址')">
                    <CustomInput v-model:value="params.bankAddressInfo.syncAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('代付下单地址')">
                    <CustomInput v-model:value="params.blockChainAddressInfo.paymentBetAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('代付订单查询地址')">
                    <CustomInput v-model:value="params.blockChainAddressInfo.paymentSearchAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('代付确认地址')">
                    <CustomInput v-model:value="params.blockChainAddressInfo.confirmAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('代付反查地址')">
                    <CustomInput v-model:value="params.blockChainAddressInfo.reverseAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('申诉申请地址')">
                    <CustomInput v-model:value="params.complaintAddressInfo.applyAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('申诉查询地址')">
                    <CustomInput v-model:value="params.complaintAddressInfo.complaintSearchAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('申诉回调地址')">
                    <CustomInput v-model:value="params.complaintAddressInfo.callbackAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('申诉取消地址')">
                    <CustomInput v-model:value="params.complaintAddressInfo.cancelAddress" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('余额查询地址')">
                    <CustomInput v-model:value="params.complaintAddressInfo.balanceAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12" class="mb-15">
                <n-form-item-gi :span="12" :label="$t('支付商域名')">
                    <CustomInput v-model:value="params.domainAddress" />
                </n-form-item-gi>
            </n-grid>
            <n-form-item :label="$t('状态')" path="isEnabled" class="mb-15">
                <n-radio-group v-model:value="params.isEnabled">
                    <n-space>
                        <n-radio v-for="(option, index) in STATUS_OPTION" :key="index" :value="option.value">
                            {{ option.label }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('描述')" path="remarks" :show-feedback="true">
                <CustomInput
                    type="textarea"
                    v-model:value="params.remarks"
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
