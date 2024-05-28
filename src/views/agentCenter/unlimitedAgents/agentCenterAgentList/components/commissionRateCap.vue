<!--
 * @Author: your name
 * @Date: 2024-03-09 11:03:35
 * @LastEditors: your name
 * @LastEditTime: 2024-04-18 11:39:36
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\components\commissionRateCap.vue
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
        title: [t('默认佣金比例上限设置')],
    });

    const PARAMS = {
        defaultUpperLimit: '30%', //当前默认上限比例
        rate: '', //修改比例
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
        <CustomForm ref="formRef" :model="params" :rules="rules" label-placement="top" label-align="left" @handle="createAgent">
            <n-form-item :label="$t('当前默认上限比例') + ':'">
                <n-button text type="primary" class="font-bold text-20">{{ params.defaultUpperLimit }}</n-button>
            </n-form-item>
            <n-form-item :label="$t('修改比例') + ':'">
                <n-input-number v-model:value="params.rate" :min="10" :max="100" :placeholder="$t('请输入比例值')" :show-button="false">
                    <template #suffix>%</template>
                </n-input-number>
                <n-button text type="error" class="ml-8 text-13">*佣金比例范围是1%-99%</n-button>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
