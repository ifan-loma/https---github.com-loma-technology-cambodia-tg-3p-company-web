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
        title: [t('新增银行'), t('编辑银行')],
    });

    const { formRef, submit, validate } = useCustomForm();

    const { params, generateParams, initParams } = useParams<Request_API.Bank>(initialParams, props);

    const rules: FormRules = {
        bankName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('银行名称不能为空'),
            },
        ],
        bankIcon: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传银行图标'),
            },
        ],
        // bankRemarks: [
        //     {
        //         required: true,
        //         trigger: ['blur', 'input'],
        //         message: t('请输入备注'),
        //     },
        // ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            isEdit.value ? await updateBankChannelSetting({ params: params.value }) : await createBankChannelSetting({ params: params.value });
            window.$notification?.success({ title: isEdit.value ? t('编辑银行') : t('新增银行'), duration: 1000 });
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
            <n-form-item :label="$t('银行名称')" path="bankName">
                <CustomInput v-model:value="params.bankName" :placeholder="$t('请输入银行名称')" />
            </n-form-item>
            <n-form-item :label="$t('银行图标')" path="bankIcon">
                <Customupload v-model:src="params.bankIcon" @finish="validate" />
                <div class="text-12 color-#d03030">
                    {{ $t('请上传大小不超过1MB格式为png/jpg/jpeg的图片') }}
                    {{ $t('图片大小比例为1:1') }}
                </div>
            </n-form-item>
            <n-form-item :label="$t('备注')" path="bankRemarks">
                <CustomInput
                    type="textarea"
                    v-model:value="params.bankRemarks"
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
