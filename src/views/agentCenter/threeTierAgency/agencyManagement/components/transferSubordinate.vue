<script setup lang="ts">
    import type { FormRules } from 'naive-ui';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { getAgentRelationshipDropdownVo, posttransferAgent, putmobileAgentMerchant } from '@/api';

    interface Props {
        show: boolean;
        agentType: number;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const emit = defineEmits<Emits>();

    const props = withDefaults(defineProps<Props>(), {
        show: false,
        agentType: 0,
        curItemdetail: {},
    });

    const { t } = useI18n();

    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);

    const PLACEHOLDER = {
        3: t('请选择总代'),
        4: t('请选择区域代'),
        5: t('请选择基层代'),
    };

    const PARAMS: Request_API.TransferAgentParams = {
        transferredId: null,
        receiveTransferId: null,
        agentType: null,
    };

    const options = ref<Request_API.GetAgentRelationshipDropdownVoRes[]>([]);

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS);

    const isMoveMember = computed(() => {
        return props.agentType === 4 && props.curItemdetail.agentType === '5';
    });

    const rules = computed<FormRules>(() => {
        return {
            receiveTransferId: [{ required: true, message: t('请选择代理'), trigger: ['change'], type: 'number' }],
        };
    });

    const close = () => initParams();

    const _putmobileAgentMerchant = async () => {
        setModalLoading(true);
        try {
            const putparams = {
                baseId: props.curItemdetail.id as unknown as number,
                receiveTransferId: params.value.receiveTransferId as number,
            };
            await putmobileAgentMerchant({ params: putparams });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const transferAgent = async () => {
        setModalLoading(true);
        try {
            await posttransferAgent({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };
    const handleInit = async () => {
        const { datas } = await getAgentRelationshipDropdownVo(props.agentType ? props.agentType : props.curItemdetail.agentType);
        params.value.transferredId = props.curItemdetail.id;
        params.value.agentType = Number(props.curItemdetail.agentType);
        options.value = datas;
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :title="isMoveMember ? $t('移动代理') : props.curItemdetail.agentType === '5' ? $t('转移会员') : $t('转移下级')"
        :on-after-leave="close"
        :handleInit="handleInit"
        @submit="submit"
        class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="isMoveMember ? _putmobileAgentMerchant() : transferAgent()">
            <n-form-item :label="$t('转移目标')" path="receiveTransferId">
                <n-select
                    filterable
                    v-model:value="params.receiveTransferId"
                    :placeholder="isMoveMember ? t('请选择区域代') : PLACEHOLDER[curItemdetail.agentType]"
                    :options="options"
                    label-field="agentAccount"
                    value-field="id"></n-select>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
