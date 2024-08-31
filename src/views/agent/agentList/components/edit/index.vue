<script lang="tsx" setup>
    import { addAgent } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';
    import { agentInfo } from '../../components';

    interface Props {
        show: boolean;
        proxymodeList: any;
        curItemdetail: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const PARAMS = {
        id: undefined,
        proxyModeType: '0', //代理模型（0佣金模式、1占成模式) - Agency Model (0 Commission Model, 1 Commission Model)
        commissionRatio: 0, //佣金比例或占成比例 - Commission Ratio
        depositAmount: 0, //押金 - Deposit Amount
        proxyRestrictionTiers: 3, //代理限制层级（佣金模式默认3级、占成模式默认无限 0无限) - Agent Restriction level (3 levels by default for commission mode, unlimited by default for commission mode 0 unlimited)
    };

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();
    const { setModalLoading, modalLoading, showModal } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        proxyModeType: [{ required: true, message: t('代理模型不能为空'), trigger: ['blur', 'input'], type: 'number' }],
        commissionRatio: [{ required: true, message: t('佣金比例或占成比例不能为空'), trigger: ['blur', 'input'], type: 'number' }],
        depositAmount: [{ required: true, message: t('押金不能为空'), trigger: ['blur', 'change'], type: 'number' }],
        proxyRestrictionTiers: [{ required: true, message: t('代理层级不能为空'), trigger: ['blur', 'change'], type: 'number' }],
    };

    const agentInfoShow = ref(false);
    const list = ref({});
    const postData = async () => {
        setModalLoading(true);
        try {
            const { datas } = await addAgent({ params: params.value });
            list.value = datas;
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
            showModal.value = false;
            agentInfoShow.value = true;
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        if (props.curItemdetail.id) {
            params.value = {
                id: props.curItemdetail.id,
                agentAccount: props.curItemdetail.agentAccount,
                proxyModeType: props.curItemdetail.proxyModeType,
                commissionRatio: props.curItemdetail.commissionRatio,
                depositAmount: props.curItemdetail.depositAmount,
                proxyRestrictionTiers: props.curItemdetail.proxyRestrictionTiers || 0,
            };
        } else {
            params.value = {
                id: undefined,
                proxyModeType: 0,
                commissionRatio: 0,
                depositAmount: 0,
                proxyRestrictionTiers: 3,
            };
        }
    };

    //代理模型切换
    const proxyModeTypeChange = () => {
        params.value.commissionRatio = 0;
        params.value.proxyRestrictionTiers = params.value.proxyModeType.toString() === '0' ? 3 : 0;
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        class="w-450"
        :title="params.id ? $t('编辑代理') : $t('新增代理')"
        :loading="modalLoading"
        :handleInit="handleInit"
        @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item path="agentAccName" :label="t('代理账号')" v-if="params.id">{{ params.agentAccount }}</n-form-item>
            <n-form-item path="proxyModeType" :label="t('代理模型')">
                <n-select v-model:value="params.proxyModeType" :options="proxymodeList" @update:value="proxyModeTypeChange" />
            </n-form-item>
            <n-form-item path="commissionRatio" :label="proxymodeList.filter((i:any) => i.value === params.proxyModeType)[0].label">
                <n-input-number
                    class="w-100%"
                    :min="0"
                    :max="100"
                    v-model:value="params.commissionRatio"
                    :placeholder="proxymodeList.filter((i:any) => i.value === params.proxyModeType)[0].label">
                    <template #suffix>%</template>
                </n-input-number>
            </n-form-item>
            <n-form-item path="proxyRestrictionTiers" :label="t('代理层级')">
                <n-input-number class="w-100%" :min="0" v-model:value="params.proxyRestrictionTiers" :placeholder="t('代理层级')" clearable />
            </n-form-item>
            <n-form-item path="depositAmount" :label="t('押金')">
                <n-input-number
                    class="w-100%"
                    :min="0"
                    v-model:value="params.depositAmount"
                    :placeholder="t('押金')"
                    clearable
                    :show-button="false" />
            </n-form-item>
            <span class="text-12 color-#ed1324">{{ $t('代理层级：0表示无限级，数字代表层级数') }}</span>
        </CustomForm>
        <agentInfo v-model:show="agentInfoShow" :list="list" />
    </CustomModal>
</template>
