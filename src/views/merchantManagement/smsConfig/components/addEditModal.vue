<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { postaddOrUpdateSmsChannelConfig } from '@/api';
    import { useCustomModal, useParams, useCustomForm } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.smsChannelConfigRes>;
        merchantList: Request_API.merchantNameAndCodeRes[];
        smsChannelList: Request_API.smsChannelListRes[];
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: null,
        merchantId: null,
        smsChannelId: null,
        description: '',
    };

    const { t } = useI18n();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('商户短信渠道新增'), t('商户短信渠道编辑')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveSmsChannelConfigParams>(PARAMS, props);

    const rules: FormRules = {
        merchantId: [
            { required: !isEdit.value ? true : false, type: 'number', message: t('商户名不能为空'), trigger: ['blur', 'change'], type: 'number' },
        ],
        smsChannelId: [{ required: true, message: t('短信通道不能为空'), trigger: ['blur', 'change'], type: 'number' }],
        description: [{ required: true, message: t('备注信息不能为空'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await postaddOrUpdateSmsChannelConfig({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
        params.value.smsChannelId = props.curItemdetail?.smsChannelConfig?.[0]?.id ?? null;
    };

    const handleInit = () => (props.curItemdetail.merchantId ? handleParams() : initParams());
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('选择商户')" path="merchantId">
                <template v-if="isEdit">{{ curItemdetail.merchantName }}</template>
                <template v-else>
                    <n-select v-model:value="params.merchantId" :options="(merchantList as [])" label-field="merchantName" value-field="id" />
                </template>
            </n-form-item>
            <n-form-item :label="$t('选择渠道')" path="smsChannelId">
                <n-select v-model:value="params.smsChannelId" :options="(smsChannelList  as [])" label-field="name" value-field="id" />
            </n-form-item>

            <n-form-item :label="$t('备注信息')" :required="true" path="description">
                <n-input
                    type="textarea"
                    v-model:value="params.description"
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
