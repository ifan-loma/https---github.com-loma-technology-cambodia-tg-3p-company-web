<script lang="tsx" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    // import { postSaveIp, putupdateIP } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.Bank>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.Bank = {
        id: null,
        bankName: '',
        cardHolderName: '',
        cardNumber: '',
        sort: undefined,
        minWithdrawal: 0,
        maxOutgoing: 0,
        minReceipt: 0,
        maxReceipt: 0,
        maxCollection: 0,
        collectionWarning: 0,
        currentCollection: 0,
        remainingCredit: 0,
        uses: 0,
        collectionStatus: 0,
        status: 0,
        remark: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增收款银行卡'), t('编辑收款银行卡')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.Bank>(initialParams, props);

    const rules: FormRules = {
        bankName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('银行名称不能为空'),
            },
        ],
        cardHolderName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('持卡人姓名不能为空'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            // isEdit.value ? await putupdateIP({ params: params.value }) : await postSaveIp({ params: params.value });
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
            <n-form-item :label="$t('银行名称')" :required="true" path="bankName">
                <n-input v-model:value="params.bankName" :placeholder="$t('5~10位字母和数字组合')" />
            </n-form-item>
            <n-form-item :label="$t('持卡人姓名')" :required="true" path="cardHolderName">
                <n-input v-model:value="params.cardHolderName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('银行卡号')" :required="true" path="cardNumber">
                <n-input v-model:value="params.cardNumber" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('排序')" path="sort">
                <n-input-number class="w-100%" v-model:value="params.sort" :min="0" :showButton="false" :precision="0" />
            </n-form-item>

            <n-form-item :label="$t('单笔最小出款金额')" path="minWithdrawal">
                <n-input-number class="w-100%" v-model:value="params.minWithdrawal" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('单笔最大出款金额')" path="maxOutgoing">
                <n-input-number class="w-100%" v-model:value="params.maxOutgoing" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('单笔最小收款金额')" path="minReceipt">
                <n-input-number class="w-100%" v-model:value="params.minReceipt" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('单笔最大收款金额')" path="maxReceipt">
                <n-input-number class="w-100%" v-model:value="params.maxReceipt" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('每月最大收款额度')" path="maxCollection">
                <n-input-number class="w-100%" v-model:value="params.maxCollection" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('收款预警额度')" path="collectionWarning">
                <n-input-number class="w-100%" v-model:value="params.collectionWarning" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <!-- <n-form-item :label="$t('当前收款金额')" path="currentCollection">
                <n-input-number class="w-100%" v-model:value="params.currentCollection" :min="0" :showButton="false" :precision="2" />
            </n-form-item>

            <n-form-item :label="$t('剩余可用额度')" path="remainingCredit">
                <n-input-number class="w-100%" v-model:value="params.remainingCredit" :min="0" :showButton="false" :precision="2" />
            </n-form-item> -->

            <n-form-item :label="$t('备注')">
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
    </CustomModal>
</template>
