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
        title: [t('新增收款银行卡'), t('编辑收款银行卡')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.Bank>(initialParams, props);

    const rules: FormRules = {
        bankId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('银行名称不能为空'),
            },
        ],
        cardholdersName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('持卡人姓名不能为空'),
            },
        ],
        bankCardnumber: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('银行卡号不能为空'),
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
        singleMinPayout: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('单笔最小出款金额不能为空'),
            },
        ],
        singleMaxPayout: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('单笔最大出款金额不能为空'),
            },
        ],
        singleMinReceive: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('单笔最小收款金额不能为空'),
            },
        ],
        singleMaxReceive: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('单笔最大收款金额不能为空'),
            },
        ],
        maxMonthlyDeposit: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('每月最大收款额度不能为空'),
            },
        ],
        paymentWarningAmount: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('收款预警额度不能为空'),
            },
        ],
        // remarks: [
        //     {
        //         required: true,
        //         trigger: ['blur', 'input'],
        //         message: t('备注不能为空'),
        //     },
        // ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            isEdit.value ? await updateBankChannelManagement({ params: params.value }) : await createBankCardManagement({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('编辑收款银行卡') : t('新增收款银行卡'), duration: 1000 });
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
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item label-placement="left" :label="$t('银行名称')" path="bankId">
                <n-select
                    v-model:value="params.bankId"
                    :options="validBankChannelSettings"
                    label-field="bankName"
                    value-field="id"
                    :placeholder="$t('5~10位字母和数字组合')" />
            </n-form-item>
            <n-form-item :label="$t('持卡人姓名')" :required="true" path="cardholdersName">
                <n-input v-model:value="params.cardholdersName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('银行卡号')" :required="true" path="bankCardnumber">
                <n-input v-model:value="params.bankCardnumber" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('排序')" path="sort">
                <n-input-number class="w-100%" v-model:value="params.sort" :min="0" :showButton="false" :precision="0" />
            </n-form-item>

            <n-form-item :label="$t('单笔最小出款金额')" path="singleMinPayout">
                <n-input-number class="w-100%" v-model:value="params.singleMinPayout" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('单笔最大出款金额')" path="singleMaxPayout">
                <n-input-number class="w-100%" v-model:value="params.singleMaxPayout" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('单笔最小收款金额')" path="singleMinReceive">
                <n-input-number class="w-100%" v-model:value="params.singleMinReceive" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('单笔最大收款金额')" path="singleMaxReceive">
                <n-input-number class="w-100%" v-model:value="params.singleMaxReceive" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('每月最大收款额度')" path="maxMonthlyDeposit">
                <n-input-number class="w-100%" v-model:value="params.maxMonthlyDeposit" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('收款预警额度')" path="paymentWarningAmount">
                <n-input-number class="w-100%" v-model:value="params.paymentWarningAmount" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <!-- <n-form-item :label="$t('当前收款金额')" path="currentCollection">
                <n-input-number class="w-100%" v-model:value="params.currentCollection" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('剩余可用额度')" path="remainingCredit">
                <n-input-number class="w-100%" v-model:value="params.remainingCredit" :min="0" :showButton="false" :precision="2" />
            </n-form-item> -->

            <n-form-item :label="$t('备注')" path="remarks">
                <n-input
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
    </CustomModal>
</template>
