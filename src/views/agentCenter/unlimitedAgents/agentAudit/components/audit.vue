<!--
 * @Author: your name
 * @Date: 2024-03-16 17:23:41
 * @LastEditors: your name
 * @LastEditTime: 2024-04-17 12:40:55
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentAudit\components\audit.vue
-->
<script setup lang="ts">
    import { putupdateAgentAuditLog } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';
    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.GetAllAgentOverflowAuditListingRes>;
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
        depositAmount: 0,
    };
    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('审核')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, generateParams } = useParams<Request_API.UpdateAgentAuditLogParams>(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            remarks: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'input'] }],
            subordinatePermissions: [{ required: true, message: t('请选择新增下级权限'), trigger: ['blur', 'input'], type: 'number' }],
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

    const handleInit = () => {
        generateParams();
        params.value.state = 1;
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :handleInit="handleInit" @submit="submit" class="w-800">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="postData">
            <n-grid :cols="2" :x-gap="24">
                <n-form-item-gi :label="$t('代理账号')">{{ props.curItemdetail.agentAccName }}</n-form-item-gi>
                <n-form-item-gi :label="$t('申请时间')">{{ props.curItemdetail.registeredTime }}</n-form-item-gi>
                <n-form-item-gi :label="$t('社交账号类型')">{{ props.curItemdetail.socialAccountType }}</n-form-item-gi>
                <n-form-item-gi :label="$t('社交账号')">{{ props.curItemdetail.socialAccount }}</n-form-item-gi>
                <n-form-item-gi :label="$t('佣金比例')">{{ props.curItemdetail.commissionRatio }}%</n-form-item-gi>
            </n-grid>
            <n-grid :x-gap="24" :cols="1">
                <n-form-item-gi :label="$t('已交保证金')">
                    <n-input-number class="w-300" v-model:value="params.depositAmount" :placeholder="$t('请输入已交保证金')" :showButton="false" />
                </n-form-item-gi>
                <n-form-item-gi :label="$t('新增下级权限')" path="subordinatePermissions">
                    <n-radio-group v-model:value="params.subordinatePermissions">
                        <n-space>
                            <n-radio :value="0">{{ $t('无') }}</n-radio>
                            <n-radio :value="1">{{ $t('有') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
                <n-form-item-gi :label="$t('状态')">
                    <n-radio-group v-model:value="params.state">
                        <n-space>
                            <n-radio :value="1">{{ $t('审核通过') }}</n-radio>
                            <n-radio :value="2">{{ $t('审核拒绝') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
                <n-form-item-gi :label="$t('备注')" path="remarks">
                    <n-input v-model:value="params.remarks" type="textarea" :maxlength="200" :placeholder="$t('请输入备注')"></n-input>
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </CustomModal>
</template>
