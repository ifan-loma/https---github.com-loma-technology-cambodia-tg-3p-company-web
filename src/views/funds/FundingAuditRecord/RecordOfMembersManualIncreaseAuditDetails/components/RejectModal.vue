<script lang="tsx" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm, useLoading } from '@/hooks';
    // import { postSaveLoginIp, putupdateIP } from '@/api';
    import { Modal } from './index';

    interface Props {
        show: boolean;
        id: number | null;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: props.id,
        remark: '',
    };

    const params = ref(PARAMS);

    const { loading: modalLoading, setLoading: setModalLoading } = useLoading();

    const { t } = useI18n();

    const { formRef, submit } = useCustomForm();

    const rules: FormRules = {
        remark: [
            { required: true, message: t('please_enter_ip'), trigger: ['blur', 'input'] },
            // { pattern: /^(\d{1,3}\.){3}\d{1,3}$/, message: t('ip_format'), trigger: 'blur' },
        ],
        clientRemark: [{ required: true, message: t('please_enter_ip'), trigger: ['blur', 'input'] }],
    };

    const showModal = computed({
        get() {
            return props.show;
        },
        set(val: boolean) {
            emit('update:show', val);
        },
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            // isEdit.value ? await putupdateIP({ params: params.value }) : await postSaveLoginIp({ params: params.value });
            // window.$notification?.success({ title: isEdit.value ? t('edit_blacklist') : t('add_to'), duration: 1000 });
            // showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        params.value = PARAMS;
    };
</script>
<template>
    <Modal v-model:show="showModal" class="w-500" :title="t('submit_confirmation')" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('submit_review')" path="remark">
                <n-input
                    type="textarea"
                    v-model:value="params.remark"
                    :maxlength="50"
                    :placeholder="$t('within_50')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
            <n-form-item :label="$t('client_remarks')" path="clientRemark">
                <n-input
                    type="textarea"
                    v-model:value="params.remark"
                    :maxlength="30"
                    :placeholder="$t('within_30')"
                    :autosize="{
                        minRows: 2,
                        maxRows: 4,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
    </Modal>
</template>
