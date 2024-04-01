<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';
    import { postupdateQuotaManagementPage } from '@/api';
    import { cloneDeep } from 'lodash-es';
    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.GetAllQuotaRes>;
        type: string;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const PARAMS: Partial<Request_API.GetAllQuotaRes> = {
        remarks: '',
        id: null,
    };
    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, generateParams } = useParams<Partial<Request_API.GetAllQuotaRes>>(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            remarks: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'input'] }],
            depositAmountWarningRatio: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'], type: 'number' }],
        };
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            let data = cloneDeep(params.value);
            if (props.type === 'editWarningAmount') {
                delete data.depositAmount;
                delete data.remarks;
            } else if (props.type === 'editDepositAmount') {
                delete data.depositAmountWarningRatio;
            } else {
                delete data.depositAmount;
                delete data.depositAmountWarningRatio;
            }
            await postupdateQuotaManagementPage({ params: data });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };
    const handleInit = () => {
        generateParams();
        params.value.depositAmount = '';
        params.value.depositAmountWarningRatio = 0;
    };
    const computedTitle = computed(() => {
        if (props.type === 'editWarningAmount') {
            return t('当前押金预警比例');
        } else if (props.type === 'editDepositAmount') {
            return t('当前押金本金');
        } else {
            return t('是否重置押金额度');
        }
    });
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="computedTitle" :handleInit="handleInit" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="postData">
            <template v-if="type === 'editWarningAmount'">
                <n-form-item :label="$t('当前押金预警比例')">{{ props.curItemdetail.depositAmountWarningRatio + '%' }}</n-form-item>
                <n-form-item :label="$t('修改押金预警比例')">
                    <n-input-number
                        class="w-100%"
                        v-model:value="params.depositAmountWarningRatio"
                        :min="0"
                        :showButton="false"
                        :precision="2"
                        :max="100" />
                </n-form-item>
            </template>
            <template v-else-if="type === 'editDepositAmount'">
                <n-form-item :label="$t('当前押金本金')">{{ props.curItemdetail.depositAmount }}</n-form-item>
                <n-form-item :label="$t('修改押金本金')" path="remarks">
                    <CustomInput v-model="params.depositAmount"></CustomInput>
                </n-form-item>
                <n-form-item :label="$t('备注')" path="remarks">
                    <n-input v-model:value="params.remarks" type="textarea"></n-input>
                </n-form-item>
            </template>
            <template v-else>
                <n-form-item :label="$t('剩余押金额度')">{{ props.curItemdetail.remainingAmount }}</n-form-item>
                <n-form-item :label="$t('应交押金额度')">{{ props.curItemdetail.depositAmount }}</n-form-item>
                <span class="f-c-c mb-20">{{ $t('是否重置押金额度') }}</span>
                <n-space vertical>
                    <n-form-item :label="$t('备注')" path="remarks">
                        <n-input v-model:value="params.remarks" type="textarea"></n-input>
                    </n-form-item>
                </n-space>
            </template>
        </CustomForm>
    </CustomModal>
</template>
