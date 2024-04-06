<!--
 * @Author: your name
 * @Date: 2024-03-29 12:05:53
 * @LastEditors: your name
 * @LastEditTime: 2024-03-29 15:28:53
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberList\components\transferMember\index.vue
-->
<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { memberTransfer, queryMerchantAgentList } from '@/api';
    import { useCustomForm, useCustomModal, useParams, useLoading } from '@/hooks';

    const { t } = useI18n();
    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = withDefaults(defineProps<Props>(), {
        show: false,
        curItemdetail: {} as any,
    });
    const emit = defineEmits<Emits>();

    const PARAMS = {
        memberId: '',
        newAgentId: null,
    };

    const rules = computed<FormRules>(() => {
        return {
            newAgentId: [{ required: true, type: 'number', message: t('请选择基础代理'), trigger: ['blur', 'change'] }],
        };
    });

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('转移会员')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS);
    const { loading, setLoading } = useLoading();

    const close = () => initParams();

    const createhandle = async () => {
        setModalLoading(true);
        try {
            const res = await memberTransfer({
                params: params.value,
            });
            window.$notification?.success({ title: res.message, duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const memberAccount = ref('');

    const basicAgentList = ref([]);

    const getBasicAgent = async () => {
        setLoading(true);
        try {
            const { datas } = await queryMerchantAgentList({
                params: {
                    type: 2,
                },
            });
            basicAgentList.value = datas;
        } finally {
            setLoading(false);
        }
    };

    const handleInit = () => {
        getBasicAgent();
        params.value.memberId = props.curItemdetail.memberId;
        memberAccount.value = props.curItemdetail.memberAccount;
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :on-after-leave="close"
        class="w-500"
        :title="title"
        @submit="submit"
        :handleInit="handleInit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="createhandle">
            <n-form-item :label="$t('会员账号')">
                <n-input v-model:value="memberAccount" disabled></n-input>
            </n-form-item>
            <n-form-item :label="$t('基层代理')" path="newAgentId">
                <n-select
                    :loading="loading"
                    v-model:value="params.newAgentId"
                    :options="basicAgentList"
                    label-field="agentName"
                    value-field="agentId" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
