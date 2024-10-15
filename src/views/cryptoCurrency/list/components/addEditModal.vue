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
        title: [t('New_virtual_currency'), t('Edit_virtual_currency')],
    });

    const { formRef, submit, validate } = useCustomForm();

    const { params, generateParams, initParams } = useParams(PARAMS, props);

    const rules: FormRules = {
        coinName: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('The_name_of_the_virtual_currency_cannot_be_empty'),
            },
        ],
        virtualCoinIcon: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('The_virtual_currency_icon_cannot_be_empty'),
            },
        ],
        isEnabled: [
            {
                type: 'number',
                required: true,
                trigger: ['change'],
                message: t('The_status_of_virtual_currency_cannot_be_empty'),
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
        props.curItemdetail.id ? generateParams() : handleInitParams();
        if (props.curItemdetail.id) {
            params.value.bankRemarks = props.curItemdetail.remarks as string;
        }
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-400" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" label-placement="top" label-align="left">
            <n-form-item :label="$t('Virtual_currency_name')" path="coinName">
                <CustomInput v-model:value="params.coinName" :placeholder="$t('Virtual_currency_name')" />
            </n-form-item>
            <n-form-item :label="$t('Virtual_currency_icon')" path="virtualCoinIcon">
                <Customupload v-model:src="params.virtualCoinIcon" @finish="validate" />
                <div class="text-12 color-#d03030">
                    {{ $t('please_upload_an_image') }}
                    {{ $t('image_size') }}
                </div>
            </n-form-item>
            <n-form-item :label="$t('status')" path="isEnabled" label-placement="left">
                <n-radio-group v-model:value="params.isEnabled">
                    <n-space>
                        <n-radio :value="1" :label="$t('enable')"></n-radio>
                        <n-radio :value="0" :label="$t('disable')"></n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('remark')">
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
