<!--
 * @Author: ifan
 * @Date: 2024-03-09 11:03:35
 * @LastEditors: your name
 * @LastEditTime: 2024-04-10 09:20:36
 * @Description:  调整上级  Adjust superiors
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\components\adjustSuperiors.vue
-->
<script setup lang="ts">
    import { updateAgentConfig } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    const props = defineProps<{
        show: boolean;
        agentId: number;
        parentAgentName: string;
    }>();

    const emit = defineEmits<{
        (e: 'update:show', val: boolean): void;
    }>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('调整上级')],
    });

    const PARAMS = {
        agentId: '', //代理ID
        action: '', //调整上级：UPDATE_SUPERIOR，调整保证金：ADJUSTMENT_AMOUNT，调整佣金比例：COMMISSION_RATIO
        superiorAgentId: '', //调整上级-Required only when action=UPDATE_SUPERIOR
        remarks: '', //备注
        //amount: '', //保证金-Required only when action=ADJUSTMENT_AMOUNT
        //ratio: '', //调整佣金比例-Required only when action=COMMISSION_RATIO
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            targetUsername: [{ required: true, message: t('请输入目标用户名'), trigger: ['blur', 'input'] }],
        };
    });

    const close = () => initParams();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            await updateAgentConfig({
                params: {
                    agentId: params.agentId, //代理ID
                    action: 'UPDATE_SUPERIOR', //调整上级：UPDATE_SUPERIOR，调整保证金：ADJUSTMENT_AMOUNT，调整佣金比例：COMMISSION_RATIO
                    superiorAgentId: params.superiorAgentId, //调整上级-Required only when action=UPDATE_SUPERIOR
                    remarks: params.remarks, //备注
                },
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        params.value.superiorAgentId = props.superiorAgentId;
        params.value.agentId = props.agentId;
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :title="title"
        :handleInit="handleInit"
        :on-after-leave="close"
        @submit="submit"
        class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="createAgent">
            <n-form-item :label="$t('用户名')">
                <n-input v-model:value="params.superiorAgentId" disabled />
            </n-form-item>
            <n-form-item :label="$t('新上级')" path="superiorAgentId">
                <n-input v-model:value="params.superiorAgentId" :placeholder="$t('直接输入目标用户名')" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
