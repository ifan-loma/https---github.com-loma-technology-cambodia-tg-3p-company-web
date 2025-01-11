<script lang="ts" setup>
    import { updateWhiteList, updateWhiteListIp } from '@/api';
    import { useCustomForm, useCustomModal, useMerchantsList, useParams } from '@/hooks';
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

    const { merchantList } = useMerchantsList();
    const PARAMS = {
        id: undefined,
        ip: '', //IP地址
        isEnabled: 0, //状态
        userType: 2, //用户类型
        merchantId: undefined, //商户ID
        remark: '', //备注
    };

    const { t } = useI18n();
    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add'), t('edit')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, handleInit } = useParams(PARAMS, props);

    const usertypeoptions = [
        {
            label: t('merchant'),
            value: 2,
        },
        {
            label: t('agent'),
            value: 3,
        },
    ];

    const rules: FormRules = {
        ip: [
            { required: true, message: t('IP_address_cannot_be_empty'), trigger: ['blur', 'input'] },
            { pattern: /^(\d{1,3}\.){3}\d{1,3}$/, message: t('ip_format'), trigger: 'blur' },
        ],
        merchantId: [
            {
                type: 'number',
                required: true,
                message: t('Merchants_cannot_be_empty'),
                trigger: ['change'],
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            if (params.value.id) {
                await updateWhiteListIp({ params: params.value });
            } else {
                await updateWhiteList({ params: params.value });
            }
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
            <n-form-item :label="$t('usertype')" label-placement="left" required>
                <n-select v-model:value="params.userType" :options="usertypeoptions" />
            </n-form-item>
            <n-form-item :label="$t('merchant_name')" label-placement="left" path="merchantId" v-if="params.userType === 2">
                <n-select v-model:value="params.merchantId" filterable :options="merchantList" label-field="merchantName" value-field="id" />
            </n-form-item>
            <n-form-item label="IP" :required="true" path="ip">
                <CustomInput v-model:value="params.ip" :placeholder="$t('please_enter_ip')" />
            </n-form-item>
            <n-form-item :label="$t('remarks')">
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
