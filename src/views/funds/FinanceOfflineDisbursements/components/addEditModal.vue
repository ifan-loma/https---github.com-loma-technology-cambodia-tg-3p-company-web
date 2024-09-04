<script lang="tsx" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    // import { putupdateIP } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.Disbursement>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: null,
        status: 1,
        remark: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('review'), t('review')],
    });

    const { formRef, submit } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.Disbursement>(PARAMS, props);

    const rules: FormRules = {};

    const postData = async () => {
        setModalLoading(true);
        try {
            // isEdit.value ? await putupdateIP({ params: params.value }) : await postSaveIp({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
            <n-form-item :label="$t('status')">
                <n-radio-group v-model:value="params.status" name="status">
                    <n-space>
                        <n-radio :value="1" :checked="props.curItemdetail.id && props.curItemdetail.status == 1 ? true : false">
                            {{ $t('pending_withdrawal') }}
                        </n-radio>
                        <n-radio :value="2" :checked="props.curItemdetail.id && props.curItemdetail.status == 2 ? true : false">
                            {{ $t('withdrawal_successful') }}
                        </n-radio>
                        <n-radio :value="3" :checked="props.curItemdetail.id && props.curItemdetail.status == 3 ? true : false">
                            {{ $t('withdrawal_failed') }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('remarks_')">
                <n-input
                    type="textarea"
                    v-model:value="params.remark"
                    :maxlength="200"
                    :placeholder="$t('within_200')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
