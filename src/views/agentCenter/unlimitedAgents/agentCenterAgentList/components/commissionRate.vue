<!--
 * @Author: your name
 * @Date: 2024-03-09 11:03:35
 * @LastEditors: your name
 * @LastEditTime: 2024-03-09 12:30:09
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\components\commissionRate.vue
-->
<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';
    interface Props {
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('佣金比例调整')],
    });

    const PARAMS = {
        agentAccount: 'lucky123', //代理账号
        margin: '30%', //保证金
        adjustmentAmount: '', //调整金额
        remark: '', //备注
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS, props);

    const rules = computed<FormRules>(() => {
        return {
            remark: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'input'] }],
        };
    });

    const close = () => initParams();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            // await putresetPassword({
            //     params: {
            //         id: props.curItemdetail.id,
            //         newPassword: params.value.newPassword,
            //         confirmPassword: params.value.confirmPassword,
            //     },
            // });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    /**
     * @description: 初始化函数
     * @return {*}
     */
    const handleInit = () => {};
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
            <n-form-item :label="$t('代理账号')">
                <n-input v-model:value="params.agentAccount" disabled />
            </n-form-item>
            <n-form-item :label="$t('当前佣金比例')">
                <span>{{ params.margin }}</span>
            </n-form-item>
            <n-form-item :label="$t('调整比例')">
                <n-input v-model:value="params.adjustmentAmount" :placeholder="$t('佣金比例不能高于上级')" />
            </n-form-item>
            <n-form-item :label="$t('备注')" path="remark">
                <n-input type="textarea" v-model:value="params.remark" :placeholder="$t('请输入备注信息')" :rows="4" maxlength="200" show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
