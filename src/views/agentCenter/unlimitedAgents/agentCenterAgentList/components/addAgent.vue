<!--
 * @Author: your name
 * @Date: 2024-03-09 11:03:35
 * @LastEditors: your name
 * @LastEditTime: 2024-04-09 16:48:33
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\components\addAgent.vue
-->
<script setup lang="ts">
    import { addAgent, querySocialAccountList } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';
    import { divisionOperation } from '@pureadmin/utils';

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
        id: undefined,
        agentAccName: '', //代理账号
        password: '', //密码
        confirmPassword: '', //确认密码
        socialAccountType: undefined, //社交账号类型
        socialAccount: '', //社交账号
        commissionRatio: undefined, //佣金比例
        depositAmount: undefined, //保证金
        quota: undefined, //额度
    };

    const socialAccountTypeOptions = ref([]);

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS, props);

    const validatePasswordSame = (rule: FormItemRule, value: string): boolean => {
        return value === params.value.password;
    };

    const rules = computed<FormRules>(() => {
        return {
            agentAccName: [{ required: true, message: t('请输入代理账号'), trigger: ['blur', 'input'] }],
            confirmPassword: [{ required: false, validator: validatePasswordSame, message: t('两次密码输入不一致'), trigger: ['blur', 'input'] }],
            socialAccountType: [{ required: true, message: t('请选择社交账号类型'), trigger: ['blur', 'change'] }],
            socialAccount: [{ required: true, message: t('请输入社交账号'), trigger: ['blur', 'input'] }],
            commissionRatio: [{ type: 'number', required: true, message: t('请输入佣金比例'), trigger: ['blur', 'input'] }],
            depositAmount: [{ type: 'number', required: true, message: t('请输入保证金'), trigger: ['blur', 'input'] }],
        };
    });

    const close = () => initParams();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            await addAgent({
                params: params.value,
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const getSocialTypeList = async () => {
        try {
            const { datas } = await querySocialAccountList();
            socialAccountTypeOptions.value = datas.data;
            console.log(datas);
        } catch (error) {
            console.error(error);
        }
    };

    /**
     * @description: 初始化函数
     * @return {*}
     */
    const handleInit = () => {
        getSocialTypeList();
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
            <n-form-item :label="$t('代理账号')" path="agentAccName">
                <CustomInput v-model:value="params.agentAccName" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('密码')" path="password">
                <CustomInput type="password" v-model:value="params.password" show-password-on="click" :placeholder="$t('请输入密码')" />
            </n-form-item>
            <n-form-item :label="$t('确认密码')" path="confirmPassword">
                <CustomInput type="password" v-model:value="params.confirmPassword" show-password-on="click" :placeholder="$t('请输入确认密码')" />
            </n-form-item>
            <n-form-item :label="$t('社交账号类型')" path="socialAccountType">
                <n-select
                    :placeholder="$t('请选择社交账号类型')"
                    v-model:value="params.socialAccountType"
                    label-field="name"
                    value-field="id"
                    :options="socialAccountTypeOptions"></n-select>
            </n-form-item>
            <n-form-item :label="$t('社交账号')" path="socialAccount">
                <CustomInput v-model:value="params.socialAccount" :placeholder="$t('请输入社交账号')" />
            </n-form-item>
            <n-form-item :label="$t('佣金比例')" path="commissionRatio">
                <n-input-number v-model:value="params.commissionRatio" :min="0" :max="100" :show-button="false" :placeholder="$t('请输入佣金比例')">
                    <template #suffix>%</template>
                </n-input-number>
            </n-form-item>
            <n-form-item :label="$t('保证金')" path="depositAmount">
                <n-input-number v-model:value="params.depositAmount" :min="0" :show-button="false" :placeholder="$t('请输入保证金')" />
            </n-form-item>
            <n-form-item :label="$t('额度')">
                <span>
                    {{
                        (params.depositAmount &&
                            params.commissionRatio &&
                            divisionOperation(params.depositAmount, divisionOperation(params.commissionRatio, 100))) ??
                        '-'
                    }}
                </span>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
