<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { noSideSpace } from '@/utils/common';
    import { postaddMerchant, getgenerateMerchantSerialNumber } from '@/api';
    import { useCustomModal, useParams, useCustomForm } from '@/hooks';
    import { useLangStore } from '@/store';
    import { agentModeOptions } from '@/constant';

    interface Props {
        show: boolean;
        currencyList: any;
        acitvitiesList: any;
        _getfindMerchantCompleteData: Function;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
        (e: 'handleAddModal', val: number): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const langStore = useLangStore();

    const PARAMS = {
        merchantCode: '',
        merchantName: '',
        applicationNotes: '',
        agentMode: 1,
        currency: null,
        languages: [],
        activities: [],
    };

    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<Partial<Request_API.saveMerchantParams>>(PARAMS, props);

    const rules: FormRules = {
        merchantName: [{ required: true, message: t('请输入商户名称'), trigger: ['blur', 'input'] }],
        languages: [{ required: true, message: t('请至少设置一种语言'), trigger: ['blur', 'change'], type: 'array' }],
        currency: [{ required: true, message: t('请至少设置一个币种'), trigger: ['blur', 'change'], type: 'number' }],
        activities: [{ required: true, message: t('请至少设置一个活动'), trigger: ['blur', 'change'], type: 'array' }],
        applicationNotes: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const datas = await postaddMerchant({ params: params.value });
            showModal.value = false;
            const dialog = window.$dialog?.success({
                title: t('提交成功'),
                content: t('点击下一步对商户进行配置'),
                negativeText: t('以后'),
                positiveText: t('下一步'),
                onPositiveClick: async () => {
                    if (dialog) {
                        dialog.loading = true;
                        try {
                            await props._getfindMerchantCompleteData(datas.datas.id);
                        } finally {
                            dialog.loading = false;
                        }
                    }
                },
                onAfterLeave() {
                    emit('getData');
                },
            });
        } finally {
            setModalLoading(false);
        }
    };

    const _getgenerateMerchantSerialNumber = async () => {
        const { datas } = await getgenerateMerchantSerialNumber({ params: {} });
        params.value.merchantCode = datas;
    };

    const handleInit = () => {
        initParams();
        _getgenerateMerchantSerialNumber();
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-650" :title="$t('新增商户')" :handleInit="handleInit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('商户编码')" :required="true" path="merchant" :show-feedback="false">
                {{ params.merchantCode }}
            </n-form-item>
            <n-form-item :label="$t('商户名称')" :required="true" path="merchantName">
                <n-input v-model:value="params.merchantName" :placeholder="$t('不超过15个字符')" :maxlength="15" :allow-input="noSideSpace" />
            </n-form-item>
            <n-form-item :label="$t('支持语言')" :required="true" path="languages">
                <n-checkbox-group v-model:value="params.languages" name="languages">
                    <n-space>
                        <n-checkbox v-for="(option, index) in langStore.getlanguageLabel" :key="index" :value="option.id">
                            {{ option.languageCode }}
                        </n-checkbox>
                    </n-space>
                </n-checkbox-group>
            </n-form-item>
            <n-form-item :label="$t('货币种类')" :required="true" path="currency">
                <n-radio-group v-model:value="params.currency" name="currency">
                    <n-space>
                        <n-radio v-for="(option, index) in props.currencyList" :key="index" :value="option.id">
                            {{ $t(option.currencyName) }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('代理模式')" :required="true" path="agentMode">
                <n-radio-group v-model:value="params.agentMode" name="agentMode">
                    <n-space>
                        <n-radio v-for="(option, index) in agentModeOptions" :key="index" :value="option.value">
                            {{ $t(option.label) }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('活动配置')" :required="true" path="activities">
                <n-checkbox-group v-model:value="params.activities" name="activities">
                    <n-space>
                        <n-checkbox v-for="(option, index) in props.acitvitiesList" :key="index" :value="option.id">
                            {{ option.activityName }}
                        </n-checkbox>
                    </n-space>
                </n-checkbox-group>
            </n-form-item>
            <n-form-item :label="$t('申请备注')" :required="true" path="applicationNotes">
                <n-input
                    type="textarea"
                    v-model:value="params.applicationNotes"
                    :maxlength="100"
                    :placeholder="$t('100字以内')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
        <template #footer>
            <n-space justify="center">
                <n-button type="success" @click="submit" :loading="modalLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('确认') }}
                </n-button>
                <n-button type="warning" @click="handleInit">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
            </n-space>
        </template>
    </CustomModal>
</template>
