<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { getfindMerchantCompleteData } from '@/api';
    import { useCustomModal, useParams, useCustomForm, useLoading } from '@/hooks';
    import { useLangStore } from '@/store';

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

    const PARAMS = {
        merchantId: null,
        langId: [],
        remarks: '',
    };
    const { loading, setLoading } = useLoading();

    const { t } = useI18n();
    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增商户语言种类'), t('编辑商户语言种类')],
        id: 'merchantId',
    });
    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveLanguageMappingParams>(PARAMS, props);

    const rules: FormRules = {
        remarks: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            // const { message } = await postaddLanguageMapping({ params: params.value });
            // window.$notification?.success({ title: t(message), duration: 1000 });
            // showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => (props.curItemdetail.merchantId ? generateParams() : initParams());
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-550" :title="$t('审核订单')" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('订单号')" path="merchantId">
                {{ $t('Order number') }}
            </n-form-item>
            <n-form-item :label="$t('会员账号')" path="merchantId">
                {{ $t('Member account') }}
            </n-form-item>
            <n-form-item :label="$t('金额')" path="merchantId">
                {{ $t('Amount') }}
            </n-form-item>

            <n-form-item :label="$t('备注')" :required="true" path="remarks">
                <CustomInput
                    type="textarea"
                    v-model:value="params.remarks"
                    :default-value="params.remarks"
                    :maxlength="200"
                    :placeholder="$t('200字以内')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
        <template #footer>
            <n-space justify="center">
                <n-button type="warning" @click="submit" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('拒绝') }}
                </n-button>
                <n-button type="success" @click="showModal = false">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('审核通过') }}
                </n-button>
                <n-button type="success" @click="showModal = false">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('审核通过上分') }}
                </n-button>
                <n-button type="warning" @click="showModal = false">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('取消') }}
                </n-button>
            </n-space>
        </template>
    </CustomModal>
</template>
