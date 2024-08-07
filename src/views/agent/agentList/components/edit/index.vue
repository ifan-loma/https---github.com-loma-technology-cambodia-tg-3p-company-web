<!--
 * @Author: your name
 * @Date: 2024-03-09 10:52:14
 * @LastEditors: your name
 * @LastEditTime: 2024-08-06 13:50:56
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agent\agentList\components\edit\index.vue
-->
<script lang="tsx" setup>
    import { addAgent, putupdateMerchant } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { type FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
        (e: 'setMerchantsList'): void;
        (e: 'showInfo', datas: any): void;
    }

    const PARAMS = {
        agentAccName: '', //代理账号(上级账号+代理账号) - Agent account (superior account + agent account)
        proxyModeType: 0, //代理模型（0佣金模式、1占成模式) - Agency Model (0 Commission Model, 1 Commission Model)
        commissionRatio: 0, //佣金比例或占成比例 - Commission Ratio
        depositAmount: 0, //押金 - Deposit Amount
        proxyRestrictionTiers: 3, //代理限制层级（佣金模式默认3级、占成模式默认无限 0无限) - Agent Restriction level (3 levels by default for commission mode, unlimited by default for commission mode 0 unlimited)
    };

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();
    const { isEdit, setModalLoading, modalLoading, showModal } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        agentAccName: [{ required: true, message: t('代理账号不能为空'), trigger: ['blur', 'input'] }],
        proxyModeType: [{ required: true, message: t('代理模型不能为空'), trigger: ['blur', 'input'], type: 'number' }],
        commissionRatio: [{ required: true, message: t('佣金比例或占成比例不能为空'), trigger: ['blur', 'input'], type: 'number' }],
        depositAmount: [{ required: true, message: t('押金不能为空'), trigger: ['blur', 'change'], type: 'number' }],
        proxyRestrictionTiers: [{ required: true, message: t('代理层级不能为空'), trigger: ['blur', 'change'], type: 'number' }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const cloneParams = cloneDeep(params.value);
            !isEdit.value ? await addAgent({ params: cloneParams }) : await putupdateMerchant({ params: cloneParams });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        Object.keys(params.value).forEach(key => {
            params.value[key] = props.curItemdetail[key];
        });
        params.value.languages = props.curItemdetail?.languageList?.map(item => item.langId) || [];
        params.value.gameVenues = props.curItemdetail?.merchantGameVenueVos?.map(item => item.gameVenueId) || [];
        params.value.currency = props.curItemdetail.currencyId;
        params.value.merchantAccount = props.curItemdetail.merchantAccount.slice(1);
        params.value.roleId = Number(props.curItemdetail.roleId);
        params.value.providerIds = props.curItemdetail?.providerIds || [];
        params.value.activities = props.curItemdetail?.activities || [];
    };

    const proxyModeTypeOptions = [
        {
            label: t('佣金模式'),
            value: 0,
        },
        {
            label: t('占成模式'),
            value: 1,
        },
    ];

    const handleInit = () => {
        props.curItemdetail.id ? handleParams() : initParams();
    };

    //代理模型切换事件
    const proxyModeTypeChange = () => {
        params.value.commissionRatio = 0;
        params.value.proxyRestrictionTiers = params.value.proxyModeType.toString() === '0' ? 3 : 0;
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        class="w-450"
        :title="isEdit ? $t('编辑代理') : $t('新增代理')"
        :loading="modalLoading"
        :handleInit="handleInit"
        @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item path="agentAccName" :label="t('代理账号')">
                <n-input v-model:value="params.agentAccName" :placeholder="t('代理账号')" clearable />
            </n-form-item>
            <n-form-item path="proxyModeType" :label="t('代理模型')">
                <n-select v-model:value="params.proxyModeType" :options="proxyModeTypeOptions" @update:value="proxyModeTypeChange" />
            </n-form-item>
            <n-form-item path="commissionRatio" :label="proxyModeTypeOptions.filter(i => i.value === params.proxyModeType)[0].label">
                <n-input-number
                    class="w-100%"
                    :min="0"
                    :max="100"
                    v-model:value="params.commissionRatio"
                    :placeholder="proxyModeTypeOptions.filter(i => i.value === params.proxyModeType)[0].label">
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
    </CustomModal>
</template>
