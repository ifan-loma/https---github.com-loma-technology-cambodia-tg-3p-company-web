<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { postaddCurrencyMapping, postfindAllCurrencies } from '@/api';
    import { useCustomModal, useParams, useCustomForm } from '@/hooks';

    interface Props {
        show: boolean;
        merchantList: Request_API.merchantNameAndCodeRes[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        merchantId: null,
        currencyId: null,
    };

    const { t } = useI18n();
    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, handleInit } = useParams<Request_API.saveCurrencyMappingParams>(PARAMS, props);

    const rules: FormRules = {
        merchantId: [{ required: true, message: t('请选择商户'), trigger: ['blur', 'change'], type: 'number' }],
        currencyId: [{ required: true, message: t('请选择货币种类'), trigger: ['blur', 'change'], type: 'number' }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await postaddCurrencyMapping({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const optionList = ref<Request_API.allCurrenciesRes[]>([]);

    const _postfindAllCurrencies = async () => {
        const { datas } = await postfindAllCurrencies({ params: {} });
        optionList.value = datas.data || [];
    };

    _postfindAllCurrencies();
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        class="w-500"
        :title="$t('新增商户币种种类')"
        :loading="modalLoading"
        :handleInit="handleInit"
        @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('选择商户')" path="merchantId">
                <n-select v-model:value="params.merchantId" :options="(merchantList as [])" label-field="merchantName" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('货币种类')" path="currencyId">
                <n-select v-model:value="params.currencyId" :options="optionList" label-field="currencyName" value-field="id" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
