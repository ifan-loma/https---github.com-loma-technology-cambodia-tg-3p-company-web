<script lang="tsx" setup>
    import { updateVitrtualCoin } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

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

    const PARAMS = {
        id: null,
        coinName: '', //虚拟币名称 virtual name
        virtualCoinIcon: '', //虚拟币钱包图标 Virtual currency wallet icon
        isEnabled: 1, //状态 0:禁用,1:启用
        bankRemarks: '', //备注
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增虚拟币'), t('编辑虚拟币')],
    });

    const { formRef, submit, validate } = useCustomForm();

    const { params, generateParams, initParams } = useParams(PARAMS, props);

    const rules: FormRules = {
        coinName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('虚拟币名称不能为空'),
            },
        ],
        virtualCoinIcon: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('虚拟币图标不能为空'),
            },
        ],
        isEnabled: [
            {
                type: 'number',
                required: true,
                trigger: ['change'],
                message: t('虚拟币状态不能为空'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await updateVitrtualCoin({ params: params.value });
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
        console.log(props.curItemdetail);
        props.curItemdetail.id ? generateParams() : handleInitParams();
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('虚拟币名称')" path="coinName">
                <CustomInput v-model:value="params.coinName" :placeholder="$t('please_enter_the_bank')" />
            </n-form-item>
            <n-form-item :label="$t('虚拟币图标')" path="virtualCoinIcon">
                <Customupload v-model:src="params.virtualCoinIcon" @finish="validate" />
                <div class="text-12 color-#d03030">
                    {{ $t('please_upload_an_image') }}
                    {{ $t('image_size') }}
                </div>
            </n-form-item>
            <n-form-item :label="$t('status')" path="isEnabled">
                <n-radio-group v-model:value="params.isEnabled">
                    <n-space>
                        <n-radio :value="1" :label="$t('启用')"></n-radio>
                        <n-radio :value="0" :label="$t('禁用')"></n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('remarks_')">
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
