<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';
    import { putupdateAgentAuditLog } from '@/api';
    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.GetAllAgentOverflowAuditListingRes>;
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

    const PARAMS: Request_API.UpdateAgentAuditLogParams = {
        subordinatePermissions: '',
        state: 1,
        remarks: '',
        id: null,
    };
    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('审核')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, generateParams } = useParams<Request_API.UpdateAgentAuditLogParams>(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            remarks: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'input'] }],
            subordinatePermissions: [{ required: true, message: t('请输入'), trigger: ['blur', 'input'], type: 'number' }],
        };
    });

    const postData = async () => {
        setModalLoading(true);
        try {
            await putupdateAgentAuditLog({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const statusList = [
        { value: 1, label: t('通过') },
        { value: 2, label: t('拒绝') },
    ];
    const handleInit = () => {
        generateParams();
        params.value.state = 1;
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :handleInit="handleInit" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="postData">
            <template v-if="type === 'editWarningAmount'">
                <n-form-item :label="$t('当前押金预警比例')">{{ props.curItemdetail.agentAccName }}</n-form-item>
                <n-form-item :label="$t('修改押金预警比例')">
                    <n-input-number class="w-100%" v-model:value="params.demandFlow" :min="0" :showButton="false" :precision="2" :max="100" />
                </n-form-item>
            </template>
            <template v-else-if="type === 'editDepositAmount'">
                <n-form-item :label="$t('当前押金本金')">{{ props.curItemdetail.agentAccName }}</n-form-item>
                <n-form-item :label="$t('修改押金本金')" path="remarks">
                    <CustomInput v-model="params.applyTime"></CustomInput>
                </n-form-item>

                <n-form-item :label="$t('备注')" path="remarks">
                    <n-input v-model:value="params.remarks" type="textarea"></n-input>
                </n-form-item>
            </template>
            <template v-else>
                <n-form-item :label="$t('剩余押金额度')">{{ props.curItemdetail.agentAccName }}</n-form-item>
                <n-form-item :label="$t('应交押金额度')">{{ props.curItemdetail.registeredTime }}</n-form-item>
                <div class="f-c-c">{{ $t('是否重置押金额度') }}</div>
                <n-form-item :label="$t('备注')" path="remarks">
                    <n-input v-model:value="params.remarks" type="textarea"></n-input>
                </n-form-item>
            </template>
        </CustomForm>
    </CustomModal>
</template>
