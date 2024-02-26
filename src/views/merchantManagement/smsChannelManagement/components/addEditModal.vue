<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { postaddSmsChannel, postupdateSmsChannel } from '@/api';
    import { useCustomModal, useParams, useCustomForm } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.smsChannelListRes>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const PARAMS = {
        id: null,
        name: '',
        description: '',
        encodingCode: '',
        status: 1,
    };

    const STATUS_OPTION = [
        {
            label: t('启用'),
            value: 1,
        },
        {
            label: t('停用'),
            value: 0,
        },
    ];
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('短信渠道新增'), t('短信渠道修改')],
    });

    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveSMSChannelParams>(PARAMS, props);

    const rules: FormRules = {
        merchantId: [{ required: !isEdit.value ? true : false, message: t('商户名不能为空'), trigger: ['blur', 'change'], type: 'number' }],
        name: [{ required: true, message: t('不能为空'), trigger: ['blur', 'change'] }],
        encodingCode: [{ required: true, message: t('不能为空'), trigger: ['blur', 'change'] }],
        description: [{ required: true, message: t('备注信息不能为空'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const { message } = isEdit.value
                ? await postupdateSmsChannel({ params: params.value })
                : await postaddSmsChannel({ params: params.value });
            window.$notification?.success({ title: t(message), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
        params.value.status = props.curItemdetail.status ? 1 : 0;
    };

    const handleInit = () => (props.curItemdetail.id ? handleParams() : initParams());
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('短信渠道')" path="name">
                <n-input v-model:value="params.name" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('code编码')" path="encodingCode">
                <n-input v-model:value="params.encodingCode" :placeholder="$t('请输入')" :disabled="isEdit ? true : false" />
            </n-form-item>
            <n-form-item :label="$t('状态')" :required="true">
                <n-radio-group v-model:value="params.status">
                    <n-space>
                        <n-radio v-for="(option, index) in STATUS_OPTION" :key="index" :value="option.value">
                            {{ option.label }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('备注信息')" path="description">
                <n-input
                    type="textarea"
                    v-model:value="params.description"
                    :default-value="params.description"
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
