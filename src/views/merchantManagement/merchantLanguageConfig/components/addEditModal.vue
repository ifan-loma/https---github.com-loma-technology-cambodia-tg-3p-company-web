<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { postaddLanguageMapping } from '@/api';
    import { useCustomModal, useParams, useCustomForm } from '@/hooks';
    import { useLangStore } from '@/store';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.viewLanguageMappingRes>;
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
        langId: [],
        remarks: '',
    };

    const { t } = useI18n();
    const langStore = useLangStore();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增商户语言种类'), t('编辑商户语言种类')],
        id: 'merchantId',
    });
    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveLanguageMappingParams>(PARAMS, props);

    const rules: FormRules = {
        merchantId: [{ required: !isEdit.value ? true : false, message: t('请选择商户'), trigger: ['blur', 'change'], type: 'number' }],
        langId: [{ required: true, message: t('请选择语言'), trigger: ['blur', 'change'], type: 'array' }],
        remarks: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const { message } = await postaddLanguageMapping({ params: params.value });
            window.$notification?.success({ title: t(message), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
        params.value.langId = props.curItemdetail.languageListVos ? props.curItemdetail.languageListVos.map(item => item.langId) : [];
    };

    const handleInit = () => (props.curItemdetail.merchantId ? handleParams() : initParams());
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-550" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('选择商户')" path="merchantId">
                <template v-if="isEdit">{{ curItemdetail.merchantName }}</template>
                <template v-else>
                    <n-select v-model:value="params.merchantId" :options="(merchantList as [])" label-field="merchantName" value-field="id" />
                </template>
            </n-form-item>
            <n-form-item :label="$t('选择语言')" path="langId">
                <n-select v-model:value="params.langId" multiple :options="langStore.getlanguageLabel" label-field="languageName" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('备注信息')" :required="true" path="remarks">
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
