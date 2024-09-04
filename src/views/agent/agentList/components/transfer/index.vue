<!--
 * @Author: your name
 * @Date: 2024-03-29 12:05:53
 * @LastEditors: your name
 * @LastEditTime: 2024-03-29 15:28:53
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberList\components\transferMember\index.vue
-->
<script lang="ts" setup>
    import { queryMerchantAgentList, updateTransferAgent } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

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
        transferredId: '',
        receiveTransferId: null,
    };

    const rules = computed<FormRules>(() => {
        return {
            receiveTransferId: [{ required: true, type: 'number', message: t('new_agent_cannot'), trigger: ['blur', 'change'] }],
        };
    });

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('transfer_agent')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS);

    const close = () => initParams();

    const createhandle = async () => {
        setModalLoading(true);
        try {
            const res = await updateTransferAgent({
                params: {
                    transferredId: props.curItemdetail.id,
                    receiveTransferId: params.value.receiveTransferId,
                },
            });
            window.$notification?.success({ title: res.message, duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const newAgentOptions = ref<any[]>([]);
    const getAgentList = async () => {
        newAgentOptions.value = [];
        try {
            const { datas } = await queryMerchantAgentList();
            datas &&
                datas.forEach((item: any) => {
                    if (item.id !== props.curItemdetail.id) {
                        newAgentOptions.value.push({
                            label: item.agentAccName,
                            value: item.id,
                        });
                    }
                });
        } catch (err) {
            console.error(err);
        }
    };

    const handleInit = () => {
        getAgentList();
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :on-after-leave="close"
        class="w-400"
        :title="title"
        @submit="submit"
        :handleInit="handleInit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="createhandle">
            <n-form-item :label="$t('agent_account')">
                <span>{{ curItemdetail.agentAccount }}</span>
            </n-form-item>
            <n-form-item :label="$t('new_agent')" path="receiveTransferId">
                <n-select v-model:value="params.receiveTransferId" :options="newAgentOptions" :placeholder="$t('new_agent')" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
