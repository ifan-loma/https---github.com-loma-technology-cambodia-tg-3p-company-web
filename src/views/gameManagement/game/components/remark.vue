<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { postSaveIp, putupdateIP } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.ipWhitelistResult>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: null,
        remark: '',
    };

    const { t } = useI18n();
    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, handleInit } = useParams<Request_API.saveIPParams>(PARAMS, props);

    const rules: FormRules = {
        remark: {
            required: true,
            trigger: ['blur', 'change'],
            message: t('请输入角色描述'),
        },
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await putupdateIP({ params: params.value });
            window.$notification?.success({ title: t('新增白名单'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="$t('备注')" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('备注')" path="remark">
                <n-input
                    type="textarea"
                    v-model:value="params.remark"
                    :maxlength="50"
                    :placeholder="$t('50 个字符')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
