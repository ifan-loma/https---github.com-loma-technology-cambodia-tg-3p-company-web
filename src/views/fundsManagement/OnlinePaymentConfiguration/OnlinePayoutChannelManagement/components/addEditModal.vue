<script lang="tsx" setup>
    import type { FormRules, FormItemRule } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { addPayoutChannel, updatePayoutChannel } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.PaymentType>;
        payerSelectList: Partial<Request_API.Payer>[];
        currencySelectList: Partial<Request_API.allCurrenciesRes>[];
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.PaymentType = {
        id: null,
        currencyCode: undefined,
        paymentCompanyId: null,
        paymentCompany: '',
        channelName: '',
        sort: undefined,
        channelStatus: 0,
        singleLimitMinAmount: 0,
        singleLimitMaxAmount: 0,
        remark: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增线上出款通道'), t('编辑线上出款通道')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.PaymentType>(initialParams, props);

    const validateIndividualLimit = (rule: FormItemRule, value: any) => {
        if (typeof params.value.singleLimitMinAmount !== 'number' && typeof params.value.singleLimitMaxAmount !== 'number') {
            return Promise.reject(new Error(t('最大最小单笔限额必须填数字')));
        } else if (typeof params.value.singleLimitMinAmount !== 'number') {
            return Promise.reject(new Error(t('最小单笔限额必须填数字')));
        } else if (typeof params.value.singleLimitMaxAmount !== 'number') {
            return Promise.reject(new Error(t('最大单笔限额必须填数字')));
        } else if (params.value.singleLimitMinAmount > params.value.singleLimitMaxAmount) {
            return Promise.reject(new Error(t('最小值不能大于最大值')));
        } else {
            return Promise.resolve();
        }
    };

    const rules: FormRules = {
        currencyCode: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('货币类型不能为空'),
            },
        ],
        paymentCompanyId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('支付商不能为空'),
            },
        ],
        channelName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('通道名称不能为空'),
            },
        ],
        sort: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('排序不能为空'),
            },
        ],
        channelStatus: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('通道状态不能为空'),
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
            isEdit.value ? await updatePayoutChannel({ params: params.value }) : await addPayoutChannel({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('编辑线上出款通道') : t('新增线上出款通道'), duration: 1000 });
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
        () => params.value.paymentCompanyId,
        val => {
            if (Number.isInteger(val)) {
                params.value.paymentCompany = props.payerSelectList.filter(item => item.id === val)[0].payerName;
            } else {
                params.value.paymentCompany = '';
            }
        },
    );
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('货币类型')" path="currencyCode">
                <n-select v-model:value="params.currencyCode" :options="currencySelectList" label-field="currencyCode" value-field="currencyCode" />
            </n-form-item>
            <n-form-item :label="$t('支付商')" path="paymentCompanyId">
                <n-select v-model:value="params.paymentCompanyId" :options="payerSelectList" label-field="payerName" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('通道名称')" path="channelName">
                <CustomInput v-model:value="params.channelName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('排序')" path="sort">
                <n-input-number class="w-100%" v-model:value="params.sort" :min="0" :showButton="false" :precision="0" />
            </n-form-item>
            <n-form-item :label="$t('通道状态')" :required="true" path="channelStatus">
                <n-radio-group v-model:value="params.channelStatus" name="channelStatus" :required="true">
                    <n-space>
                        <n-radio :value="1">{{ $t('开启') }}</n-radio>
                        <n-radio :value="0">{{ $t('关闭') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('单笔限额')" path="individualLimit">
                <n-input-number class="w-45%" v-model:value="params.singleLimitMinAmount" :min="0" :showButton="false" :precision="2" />
                <span class="w-10% text-center">~</span>
                <n-input-number class="w-45%" v-model:value="params.singleLimitMaxAmount" :min="0" :showButton="false" :precision="2" />
            </n-form-item>
            <n-form-item :label="$t('备注')">
                <CustomInput
                    type="textarea"
                    v-model:value="params.remark"
                    :maxlength="200"
                    :placeholder="$t('200字以内')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
