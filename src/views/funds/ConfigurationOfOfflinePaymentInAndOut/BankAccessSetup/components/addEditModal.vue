<script lang="tsx" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { createBankChannelSetting, updateBankChannelSetting } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.Bank>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.Bank = {
        id: null,
        bankName: '',
        bankIcon: '',
        status: false,
        bankRemarks: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_new_bank'), t('edit_bank')],
    });

    const { formRef, submit, validate } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.Bank>(initialParams, props);

    const rules: FormRules = {
        bankName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('bank_name_cannot'),
            },
        ],
        bankIcon: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('please_upload_the'),
            },
        ],
        // bankRemarks: [
        //     {
        //         required: true,
        //         trigger: ['blur', 'input'],
        //         message: t('please_enter_remarks'),
        //     },
        // ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            isEdit.value ? await updateBankChannelSetting({ params: params.value }) : await createBankChannelSetting({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('edit_bank') : t('add_new_bank'), duration: 1000 });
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
            <n-form-item :label="$t('bank_name')" path="bankName">
                <CustomInput v-model:value="params.bankName" :placeholder="$t('please_enter_the_bank')" />
            </n-form-item>
            <n-form-item :label="$t('bank_logo')" path="bankIcon">
                <Customupload v-model:src="params.bankIcon" @finish="validate" />
                <div class="text-12 color-#d03030">
                    {{ $t('please_upload_an_image') }}
                    {{ $t('image_size') }}
                </div>
            </n-form-item>
            <n-form-item :label="$t('remarks_')" path="bankRemarks">
                <CustomInput
                    type="textarea"
                    v-model:value="params.bankRemarks"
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
