<script lang="tsx" setup>
    import type { FormRules, FormItemRule } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { saveOrUpdateDepositChannel } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.PaymentType>;
        paymentChannelSelectList: Partial<Request_API.PaymentType>[];
        payerSelectList: Partial<Request_API.Payer>[];
        currencySelectList: Partial<Request_API.allCurrenciesRes>[];
        depositTypeSelectList: Partial<Request_API.PaymentType>[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.PaymentType = {
        id: null,
        depositTypeId: undefined,
        channelName: '',
        paymentVendorId: undefined,
        currencyId: undefined,
        individualMin: 0,
        individualMax: 0,
        status: false,
        sort: undefined,
        remarks: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增存款类型'), t('编辑存款类型')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.PaymentType>(initialParams, props);

    const PAYMENT_CHANNEL = ref<Request_API.PaymentType[]>([]);

    watch(
        () => params.value.paymentTypeId,
        val => {
            if (!Number.isInteger(val)) {
                PAYMENT_CHANNEL.value = props.paymentChannelSelectList;
            } else {
                PAYMENT_CHANNEL.value = props.paymentChannelSelectList.filter(item => item.paymentType === val);
            }
            params.value.paymentChannelId = null;
        },
        { immediate: true },
    );

    const validateIndividualLimit = (rule: FormItemRule, value: any) => {
        if (typeof params.value.individualMin !== 'number' && typeof params.value.individualMax !== 'number') {
            return Promise.reject(new Error(t('最大最小单笔限额必须填数字')));
        } else if (typeof params.value.individualMin !== 'number') {
            return Promise.reject(new Error(t('最小单笔限额必须填数字')));
        } else if (typeof params.value.individualMax !== 'number') {
            return Promise.reject(new Error(t('最大单笔限额必须填数字')));
        } else if (params.value.individualMin > params.value.individualMax) {
            return Promise.reject(new Error(t('最小值不能大于最大值')));
        } else {
            return Promise.resolve();
        }
    };

    const rules: FormRules = {
        depositTypeId: [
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
        paymentVendorId: [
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
        sort: [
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
            isEdit.value ? await saveOrUpdateDepositChannel({ params: params.value }) : await saveOrUpdateDepositChannel({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('编辑存款通道') : t('新增存款通道'), duration: 1000 });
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
            <n-form-item :label="$t('货币类型')" path="currencyId">
                <n-select
                    v-model:value="params.currencyId"
                    :options="currencySelectList"
                    label-field="currencyName"
                    value-field="id"
                    :placeholder="$t('请选择货币类型')" />
            </n-form-item>
            <n-form-item :label="$t('支付商')" path="paymentVendorId">
                <n-select
                    v-model:value="params.paymentVendorId"
                    :options="payerSelectList"
                    label-field="payerName"
                    value-field="id"
                    :placeholder="$t('请选择支付商')" />
            </n-form-item>
            <n-form-item :label="$t('存款类型')" path="depositTypeId">
                <n-select
                    v-model:value="params.depositTypeId"
                    :options="depositTypeSelectList"
                    label-field="displayName"
                    value-field="id"
                    :placeholder="$t('请选择存款类型')" />
            </n-form-item>
            <n-form-item :label="$t('通道名称')" path="channelName">
                <CustomInput v-model:value="params.channelName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('排序')" path="sort">
                <n-input-number class="w-100%" v-model:value="params.sort" :showButton="false" :precision="0" :placeholder="$t('请输入')" />
            </n-form-item>

            <n-form-item :label="$t('通道状态')" :required="true" path="status">
                <n-radio-group v-model:value="params.status" name="status">
                    <n-space>
                        <n-radio :value="true">{{ $t('开启') }}</n-radio>
                        <n-radio :value="false">{{ $t('关闭') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>

            <n-form-item :label="$t('单笔限额')" path="individualLimit">
                <n-input-number class="w-45%" v-model:value="params.individualMin" :min="0" :showButton="false" :precision="2" />
                <span class="w-10% text-center">~</span>
                <n-input-number class="w-45%" v-model:value="params.individualMax" :min="0" :showButton="false" :precision="2" />
            </n-form-item>
            <n-form-item :label="$t('备注')">
                <CustomInput
                    type="textarea"
                    v-model:value="params.remarks"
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
