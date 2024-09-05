<script lang="ts" setup>
    import { addBlackList, updateBlackList } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: null,
        ip: '',
        remark: '',
    };

    const { t } = useI18n();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_to'), t('edit_blacklist')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, handleInit } = useParams(PARAMS, props);

    const rules: FormRules = {
        ip: [
            { required: true, message: t('please_enter_ip'), trigger: ['blur', 'input'] },
            { pattern: /^(\d{1,3}\.){3}\d{1,3}$/, message: t('ip_format'), trigger: 'blur' },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            isEdit.value ? await updateBlackList({ params: params.value }) : await addBlackList({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('ip')" :required="true" path="ip">
                <CustomInput v-model:value="params.ip" :placeholder="$t('ip')" />
            </n-form-item>
            <n-form-item :label="$t('remarks_')">
                <CustomInput
                    type="textarea"
                    v-model:value="params.remark"
                    :maxlength="100"
                    :placeholder="$t('within_100')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
