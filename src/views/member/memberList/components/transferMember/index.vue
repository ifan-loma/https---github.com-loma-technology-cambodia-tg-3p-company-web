<!--
 * @Author: your name
 * @Date: 2024-03-29 12:05:53
 * @LastEditors: your name
 * @LastEditTime: 2024-03-29 15:28:53
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberList\components\transferMember\index.vue
-->
<script lang="ts" setup>
    import { memberTransfer } from '@/api';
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
        memberId: '',
        newAgentId: '',
    };

    const rules = computed<FormRules>(() => {
        return {
            newAgentId: [{ required: true, type: 'number', message: t('新代理账号不能为空'), trigger: ['blur', 'change'] }],
        };
    });

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('转移会员')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS);

    const close = () => initParams();

    const createhandle = async () => {
        setModalLoading(true);
        try {
            const res = await memberTransfer({
                params: {
                    memberId: props.curItemdetail.memberId,
                    newAgentId: params.value.newAgentId,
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
    const getAgentList = () => {};

    const handleInit = () => {
        getAgentList();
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
                <span>{{ curItemdetail.memberAccount }}</span>
            </n-form-item>
            <n-form-item :label="$t('新代理账号')" path="newAgentId">
                <n-select v-model:value="params.newAgentId" :options="newAgentOptions" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
