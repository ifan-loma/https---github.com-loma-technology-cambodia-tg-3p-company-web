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
            <n-form-item :label="$t('代理账号')">{{ props.curItemdetail.agentAccName }}</n-form-item>
            <n-form-item :label="$t('申请时间')">{{ props.curItemdetail.registeredTime }}</n-form-item>
            <n-form-item :label="$t('社交账号类型')">{{ props.curItemdetail.socialAccountType }}</n-form-item>
            <n-form-item :label="$t('社交账号')">{{ props.curItemdetail.socialAccount }}</n-form-item>
            <n-form-item :label="$t('佣金比例')">{{ props.curItemdetail.commissionRatio }}%</n-form-item>
            <n-form-item :label="$t('已交保证金')">{{ props.curItemdetail.depositAmount }}</n-form-item>
            <n-form-item :label="$t('新增下级权限')" path="subordinatePermissions">
                <n-radio-group v-model:value="params.subordinatePermissions">
                    <n-space>
                        <n-radio :value="0">{{ $t('无') }}</n-radio>
                        <n-radio :value="1">{{ $t('有') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('状态')">
                <n-select v-model:value="params.state" :options="statusList"></n-select>
            </n-form-item>
            <n-form-item :label="$t('备注')" path="remarks">
                <n-input v-model:value="params.remarks" type="textarea"></n-input>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
