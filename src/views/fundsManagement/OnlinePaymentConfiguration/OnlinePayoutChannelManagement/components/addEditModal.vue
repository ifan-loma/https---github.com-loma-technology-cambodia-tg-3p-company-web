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
        name: '',
        depositTypeId: undefined,
        // vendorId: undefined,
        payerId: undefined,
        currencyId: undefined,
        individualLimitMin: undefined,
        individualLimitMax: undefined,
        status: undefined,
        weighting: undefined,
        singleLimit: undefined,
        dailyLimit: undefined,
        remark: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增线上出款通道'), t('编辑线上出款通道')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.PaymentType>(initialParams, props);

    const rules: FormRules = {
        currencyId: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('货币类型不能为空'),
            },
        ],
        payerId: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('支付商不能为空'),
            },
        ],
        name: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('通道名称不能为空'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            // isEdit.value ? await putupdateIP({ params: params.value }) : await postSaveIp({ params: params.value });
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
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('货币类型')" path="currencyId">
                <n-select v-model:value="params.currencyId" :options="[]" label-field="paymentTypeName" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('支付厂商')" path="payerId">
                <n-select v-model:value="params.payerId" :options="[]" label-field="paymentTypeName" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('存款类型')" path="depositTypeId">
                <n-select v-model:value="params.depositTypeId" :options="[]" label-field="paymentTypeName" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('通道名称')" path="name">
                <n-input v-model:value="params.name" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('权重')" path="weighting">
                <n-input-number class="w-100%" v-model:value="params.weighting" :min="0" :showButton="false" :precision="0" />
            </n-form-item>
            <n-form-item :label="$t('状态')" :required="true">
                <n-radio-group v-model:value="params.status" name="status" :required="true" path="status">
                    <n-space>
                        <n-radio :value="0">{{ $t('关闭') }}</n-radio>
                        <n-radio :value="1">{{ $t('开启') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('单笔限额')" path="individualLimit">
                <n-input-number class="w-45%" v-model:value="params.individualLimitMin" :min="0" :showButton="false" :precision="2" />
                <span class="w-10% text-center">~</span>
                <n-input-number class="w-45%" v-model:value="params.individualLimitMax" :min="0" :showButton="false" :precision="2" />
            </n-form-item>
            <n-form-item :label="$t('单笔限额')" path="dailyLimit">
                <n-input-number class="w-100%" v-model:value="params.dailyLimit" :min="0" :showButton="false" :precision="0" />
            </n-form-item>
            <n-form-item :label="$t('日限额')" path="singleLimit">
                <n-input-number class="w-100%" v-model:value="params.singleLimit" :min="0" :showButton="false" :precision="0" />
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
        </CustomForm>
    </CustomModal>
</template>
