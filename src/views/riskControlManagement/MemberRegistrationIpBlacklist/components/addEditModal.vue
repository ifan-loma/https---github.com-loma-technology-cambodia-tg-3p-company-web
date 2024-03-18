<script lang="tsx" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { createBlackListRegistrationIp, putupdateIP } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.ipBlacklistResult>;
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
        title: [t('新增黑名单'), t('编辑黑名单')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.saveIPParams>(PARAMS, props);

    const rules: FormRules = {
        ip: [
            { required: true, message: t('请输入IP'), trigger: ['blur', 'input'] },
            { pattern: /^(\d{1,3}\.){3}\d{1,3}$/, message: t('IP格式不正确'), trigger: 'blur' },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            isEdit.value ? await putupdateIP({ params: params.value }) : await createBlackListRegistrationIp({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('编辑黑名单') : t('新增黑名单'), duration: 1000 });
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
            <n-form-item :label="$t('IP')" :required="true" path="ip">
                <n-input v-model:value="params.ip" :placeholder="$t('请输入IP')" />
            </n-form-item>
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
