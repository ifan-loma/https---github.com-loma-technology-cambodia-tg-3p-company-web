<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { postsaveOrUpdateActivity } from '@/api';
    import { useCustomModal, useParams, useCustomForm, useAcitvityList } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.listActivityConfigRes>;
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
        activityId: [],
        remarks: '',
    };

    const { t } = useI18n();
    const { acitvitiesList } = useAcitvityList();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('商户活动类型新增'), t('商户活动类型编辑')],
        id: 'merchantId',
    });
    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveActivityParams>(PARAMS, props);

    const rules: FormRules = {
        merchantId: [{ required: !isEdit.value ? true : false, message: t('请选择商户'), trigger: ['blur', 'change'], type: 'number' }],
        activityId: [{ required: true, message: t('请选择活动类型'), trigger: ['blur', 'change'], type: 'array' }],
        remarks: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const { message } = await postsaveOrUpdateActivity({ params: params.value });
            window.$notification?.success({ title: t(message), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
        params.value.activityId = props.curItemdetail.activityList ? props.curItemdetail.activityList.map(item => item.activityId) : [];
    };

    const handleInit = () => (props.curItemdetail.merchantId ? handleParams() : initParams());
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('选择商户')" path="merchantId">
                <template v-if="isEdit">{{ curItemdetail.merchantName }}</template>
                <template v-else>
                    <n-select v-model:value="params.merchantId" :options="(merchantList as [])" label-field="merchantName" value-field="id" />
                </template>
            </n-form-item>
            <n-form-item :label="$t('活动类型')" path="activityId">
                <n-select v-model:value="params.activityId" multiple :options="acitvitiesList" label-field="activityName" value-field="id" />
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
