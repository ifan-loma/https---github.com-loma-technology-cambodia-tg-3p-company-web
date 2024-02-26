<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { postsaveUpdatePaymentChannel } from '@/api';
    import { useCustomModal, useParams, useCustomForm } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.FindAllPaymentChannelRes>;
        merchantList: Request_API.merchantNameAndCodeRes[];
        withdrawalList: any;
        topupList: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        merchantId: null,
        topUpId: [],
        withdrawlId: [],
        remark: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('商户充提配置新增'), t('商户充提配置修改')],
        id: 'merchantId',
    });
    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Partial<Request_API.saveUpdatePaymentChannelParams>>(PARAMS, props);

    const rules: FormRules = {
        merchantId: [{ required: !isEdit.value ? true : false, message: t('商户名不能为空'), trigger: ['blur', 'change'], type: 'number' }],
        topUpId: [{ required: true, message: t('充值类型不能为空'), trigger: ['blur', 'change'], type: 'array' }],
        withdrawlId: [{ required: true, message: t('提款类型不能为空'), trigger: ['blur', 'change'], type: 'array' }],
        remark: [{ required: true, message: t('备注信息不能为空'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await postsaveUpdatePaymentChannel({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
        params.value.topUpId = props.curItemdetail.topUpId?.length ? props.curItemdetail.topUpId.map(item => Number(item)) : [];
        params.value.withdrawlId = props.curItemdetail.withdrawlId?.length ? props.curItemdetail.withdrawlId.map(item => Number(item)) : [];
    };

    const handleInit = () => (props.curItemdetail.merchantId ? handleParams() : initParams());
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('选择商户')" path="merchantId">
                <template v-if="isEdit">{{ merchantList.find(item => item.id === params.merchantId)?.merchantName }}</template>
                <template v-else>
                    <n-select v-model:value="params.merchantId" :options="(merchantList as [])" label-field="merchantName" value-field="id" />
                </template>
            </n-form-item>
            <n-form-item :label="$t('充值类型')" path="topUpId">
                <n-select v-model:value="params.topUpId" multiple :options="props.topupList" label-field="topUpName" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('提款类型')" path="withdrawlId">
                <n-select
                    v-model:value="params.withdrawlId"
                    multiple
                    :options="props.withdrawalList"
                    label-field="withdrawalsName"
                    value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('备注信息')" :required="true" path="remark">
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
