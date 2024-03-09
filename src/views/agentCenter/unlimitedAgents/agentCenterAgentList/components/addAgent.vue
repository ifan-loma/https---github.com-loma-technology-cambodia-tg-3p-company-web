<!--
 * @Author: your name
 * @Date: 2024-03-09 11:03:35
 * @LastEditors: your name
 * @LastEditTime: 2024-03-09 14:34:38
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\components\addAgent.vue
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
        title: [t('新增总代')],
    });

    const PARAMS = {
        agentAccount: '', //代理账号
        password: '', //密码
        confirmPassword: '', //确认密码
        socialAccountType: '1', //社交账号类型
        socialAccount: '', //社交账号
        commissionRate: '', //佣金比例
        margin: '', //保证金
        quota: '--', //额度
    };

    const socialAccountTypeOptions = [
        {
            label: 'telegram',
            value: '1',
        },
        {
            label: 'Skype',
            value: '2',
        },
        {
            label: 'facebook',
            value: '3',
        },
    ];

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
                <n-input v-model:value="params.agentAccount" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('密码')">
                <n-input type="password" v-model:value="params.password" :placeholder="$t('请输入密码')" />
            </n-form-item>
            <n-form-item :label="$t('确认密码')">
                <n-input type="password" v-model:value="params.confirmPassword" :placeholder="$t('请输入确认密码')" />
            </n-form-item>
            <n-form-item :label="$t('社交账号类型')">
                <n-select v-model:value="params.socialAccountType" :options="socialAccountTypeOptions"></n-select>
            </n-form-item>
            <n-form-item :label="$t('社交账号')">
                <n-input v-model:value="params.socialAccount" :placeholder="$t('请输入社交账号')" />
            </n-form-item>
            <n-form-item :label="$t('佣金比例')">
                <n-input v-model:value="params.commissionRate" :placeholder="$t('请输入佣金比例')">
                    <template #suffix>%</template>
                </n-input>
            </n-form-item>
            <n-form-item :label="$t('保证金')">
                <n-input v-model:value="params.commissionRate" :placeholder="$t('请输入保证金')" />
            </n-form-item>
            <n-form-item :label="$t('额度')">
                <span>{{ params.quota }}</span>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
