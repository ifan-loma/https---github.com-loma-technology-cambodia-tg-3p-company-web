<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';

    import { postaddCurrency, putupdateCurrency } from '@/api';

    import { useCustomForm, useCustomModal, useParams } from '@/hooks';

    interface Props {
        curItemdetail: Partial<Request_API.allCurrenciesRes>;
        show: boolean;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: null,
        currencyName: '',
        currencyCode: '',
        remarks: '',
    };

    const { t } = useI18n();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增货币种类'), t('修改货币种类')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, handleInit } = useParams<Request_API.saveCurrencyParams>(PARAMS, props);

    const rules: FormRules = {
        currencyName: [{ required: true, message: t('请输入货币种类'), trigger: ['blur', 'change'] }],
        currencyCode: [{ required: true, message: t('请输入货币编码'), trigger: ['blur', 'change'] }],
        remarks: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            isEdit.value ? await putupdateCurrency({ params: params.value }) : await postaddCurrency({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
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
            <n-form-item :label="$t('货币种类')" path="currencyName">
                <n-input v-model:value="params.currencyName" :maxlength="30" />
            </n-form-item>
            <n-form-item :label="$t('货币编码')" path="currencyCode">
                <n-input v-model:value="params.currencyCode" :maxlength="30" />
            </n-form-item>
            <n-form-item :label="$t('备注信息')" path="remarks">
                <n-input
                    type="textarea"
                    v-model:value="params.remarks"
                    :default-value="params.remarks"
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
