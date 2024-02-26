<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { postsaveEventActivity } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';

    interface Props {
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        activityName: '',
        remarks: '',
    };

    const { t } = useI18n();
    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<Request_API.saveEventActivityParams>(PARAMS, props);

    const rules: FormRules = {
        activityName: [{ required: true, message: t('请输入活动种类'), trigger: ['blur', 'change'] }],
        remarks: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const data = await postsaveEventActivity({ params: params.value });
            window.$notification?.success({ title: data.message, duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        initParams();
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="$t('活动种类新增')" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('活动种类')" path="activityName">
                <n-input v-model:value="params.activityName" :maxlength="30" />
            </n-form-item>
            <n-form-item :label="$t('备注信息')" path="remarks">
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
