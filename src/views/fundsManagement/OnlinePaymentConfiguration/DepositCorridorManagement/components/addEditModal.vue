<script lang="tsx" setup>
    import { saveOrUpdateDepositChannel } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.PaymentType>;
        currencySelectList: Partial<Request_API.allCurrenciesRes>[];
        payerSelectList: any[];
        depositTypeSelectList: any[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
        (e: 'currencyUpdate', val: number): void;
        (e: 'payerUpdate', val: number): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams = {
        id: undefined,
        currencyId: undefined, //币种id
        providerId: undefined, //支付商id
        bizTypeCode: undefined, //存款类型-支付商所支持的业务类型(如银行卡/虚拟币/微信/支付宝等)
        channelName: '', //通道名称
        orderSort: undefined, //排序值
        isEnabled: 1, // 通道状态 -是否启用 1是 0否
        singleMinAmount: 0, //单笔限额 - 下限
        singleMaxAmount: 0, //单笔限额 -上限
        remark: '', //备注
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增存款通道'), t('编辑存款通道')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.PaymentType>(initialParams, props);

    const validateIndividualLimit = () => {
        if (typeof params.value.singleMinAmount !== 'number' && typeof params.value.singleMaxAmount !== 'number') {
            return Promise.reject(new Error(t('最大最小单笔限额必须填数字')));
        } else if (typeof params.value.singleMinAmount !== 'number') {
            return Promise.reject(new Error(t('最小单笔限额必须填数字')));
        } else if (typeof params.value.singleMaxAmount !== 'number') {
            return Promise.reject(new Error(t('最大单笔限额必须填数字')));
        } else if (params.value.singleMinAmount > params.value.singleMaxAmount) {
            return Promise.reject(new Error(t('最小值不能大于最大值')));
        } else {
            return Promise.resolve();
        }
    };

    const rules: FormRules = {
        bizTypeCode: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('存款类型不能为空'),
            },
        ],
        channelName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('通道名称不能为空'),
            },
        ],
        providerId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('支付商不能为空'),
            },
        ],
        currencyId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('货币类型不能为空'),
            },
        ],
        individualLimit: [
            {
                required: true,
                validator: validateIndividualLimit,
                trigger: ['blur', 'input'],
            },
        ],
        orderSort: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('排序不能为空'),
            },
        ],
        status: [
            {
                type: 'boolean',
                required: true,
                trigger: ['blur', 'input'],
                message: t('通道状态不能为空'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await saveOrUpdateDepositChannel({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInitParams = () => {
        initParams();
    };

    const handleInit = async () => {
        props.curItemdetail.id ? generateParams() : handleInitParams();
    };

    const currencyUpdate = async (value: number) => {
        params.value.currencyId = value;
        params.value.providerId = null;
        params.value.bizTypeCode = null;
        emit('currencyUpdate', value);
    };

    const payerUpdate = async (value: number) => {
        params.value.providerId = value;
        params.value.bizTypeCode = null;
        emit('payerUpdate', value);
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" require-mark-placement="left">
            <n-form-item :label="$t('货币类型')" path="currencyId">
                <n-select
                    v-model:value="params.currencyId"
                    :options="currencySelectList"
                    label-field="currencyName"
                    value-field="currencyId"
                    :placeholder="$t('请选择货币类型')"
                    :on-update:value="currencyUpdate" />
            </n-form-item>

            <n-form-item :label="$t('支付商')" path="providerId">
                <n-select
                    v-model:value="params.providerId"
                    :options="payerSelectList"
                    label-field="payerName"
                    value-field="id"
                    :placeholder="$t('请选择支付商')"
                    :on-update:value="payerUpdate" />
            </n-form-item>
            <n-form-item :label="$t('存款类型')" path="bizTypeCode">
                <n-select
                    v-model:value="params.bizTypeCode"
                    :options="depositTypeSelectList"
                    label-field="bizName"
                    value-field="bizCode"
                    :placeholder="$t('请选择存款类型')" />
            </n-form-item>
            <n-form-item :label="$t('通道名称')" path="channelName">
                <CustomInput v-model:value="params.channelName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('排序')" path="orderSort">
                <n-input-number class="w-100%" v-model:value="params.orderSort" :showButton="false" :precision="0" :placeholder="$t('请输入')" />
            </n-form-item>

            <n-form-item :label="$t('通道状态')" :required="true" path="isEnabled">
                <n-radio-group v-model:value="params.isEnabled" name="isEnabled">
                    <n-space>
                        <n-radio :value="true">{{ $t('开启') }}</n-radio>
                        <n-radio :value="false">{{ $t('关闭') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>

            <n-form-item :label="$t('单笔限额')" path="individualLimit">
                <n-input-number class="w-45%" v-model:value="params.singleMinAmount" :min="0" :showButton="false" :precision="2" />
                <span class="w-10% text-center">~</span>
                <n-input-number class="w-45%" v-model:value="params.singleMaxAmount" :min="0" :showButton="false" :precision="2" />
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
