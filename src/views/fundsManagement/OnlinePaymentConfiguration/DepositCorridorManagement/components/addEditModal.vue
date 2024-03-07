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
        paymentChannelId: undefined,
        vendorId: undefined,
        currencyId: undefined,
        individualLimitMin: undefined,
        individualLimitMax: undefined,
        fixedAmount: undefined,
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
        title: [t('新增存款类型'), t('编辑存款类型')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.PaymentType>(initialParams, props);

    const rules: FormRules = {
        paymentTypeId: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('支付类型不能为空'),
            },
        ],
        paymentChannelId: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('支付通道不能为空'),
            },
        ],
        vendorId: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('支付厂商不能为空'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            // isEdit.value ? await putupdateIP({ params: params.value }) : await postSaveIp({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('编辑支付类型') : t('新增支付类型'), duration: 1000 });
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
                    <n-form-item :label="$t('支付类型')" path="paymentTypeId">
                        <n-select v-model:value="params.paymentTypeId" :options="[]" label-field="paymentTypeName" value-field="id" />
                    </n-form-item>
                    <n-form-item :label="$t('支付通道')" path="paymentChannelId">
                        <n-select v-model:value="params.paymentChannelId" :options="[]" label-field="paymentTypeName" value-field="id" />
                    </n-form-item>
                    <n-form-item :label="$t('支付厂商')" path="vendorId">
                        <n-select v-model:value="params.vendorId" :options="[]" label-field="paymentTypeName" value-field="id" />
                    </n-form-item>
                    <n-form-item :label="$t('支付币种')" path="currencyId">
                        <n-select v-model:value="params.currencyId" :options="[]" label-field="paymentTypeName" value-field="id" />
                    </n-form-item>
                    <n-form-item :label="$t('单笔限额')" path="individualLimit">
                        <n-input-number class="w-45%" v-model:value="params.individualLimitMin" :min="0" :showButton="false" :precision="2" />
                        <span class="w-10% text-center">~</span>
                        <n-input-number class="w-45%" v-model:value="params.individualLimitMax" :min="0" :showButton="false" :precision="2" />
                    </n-form-item>
                    <n-form-item :label="$t('固定金额')" :required="true" path="fixedAmount">
                        <n-input v-model:value="params.fixedAmount" :placeholder="$t('支持多个金额，用，分隔')" />
                    </n-form-item>
                    <n-form-item :label="$t('权重')" path="weighting">
                        <n-input-number class="w-100%" v-model:value="params.weighting" :min="0" :showButton="false" :precision="0" />
                    </n-form-item>
                </n-grid-item>
                <n-grid-item>
                    <n-form-item :label="$t('公钥')" path="publicKey">
                        <n-input v-model:value="params.publicKey" :placeholder="$t('请输入')" />
                    </n-form-item>
                    <n-form-item :label="$t('私钥')" path="privateKey">
                        <n-input v-model:value="params.privateKey" :placeholder="$t('请输入')" />
                    </n-form-item>
                    <n-form-item :label="$t('请求url')" path="requestUrl">
                        <n-input v-model:value="params.requestUrl" :placeholder="$t('请输入')" />
                    </n-form-item>
                    <n-form-item :label="$t('回调url')" path="fallbackUrl">
                        <n-input v-model:value="params.fallbackUrl" :placeholder="$t('请输入')" />
                    </n-form-item>
                    <n-form-item :label="$t('结果url')" path="resultUrl">
                        <n-input v-model:value="params.resultUrl" :placeholder="$t('请输入')" />
                    </n-form-item>
                    <n-form-item :label="$t('备注')">
                        <n-input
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
                </n-grid-item>
            </n-grid>
        </CustomForm>
    </CustomModal>
</template>
