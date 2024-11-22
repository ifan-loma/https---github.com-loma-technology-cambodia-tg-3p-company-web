<script lang="ts" setup>
    import { postsaveapplicationSetting } from '@/api';
    import { useCustomForm, useLoading, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const PARAMS = {
        profitCommissionSwitch: true,
        agentProfitRebateLevel1: null,
        agentProfitRebateLevel2: null,
        agentProfitRebateLevel3: null,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        agentProfitRebateLevel1: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentProfitRebateLevel2: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentProfitRebateLevel3: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
    };

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('PLAYER_REBATE_CONFIG')({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            emit('getData');
        } finally {
            setLoading(false);
        }
    };
    const _gerateParams = () => {
        params.value.profitCommissionSwitch = props.curItemdetail.profitCommissionSwitch;
        params.value.agentProfitRebateLevel1 = Number(props.curItemdetail.agentProfitRebateLevel1);
        params.value.agentProfitRebateLevel2 = Number(props.curItemdetail.agentProfitRebateLevel2);
        params.value.agentProfitRebateLevel3 = Number(props.curItemdetail.agentProfitRebateLevel3);
    };

    watch(
        () => props.curItemdetail.id,
        n => {
            if (n) {
                _gerateParams();
            }
        },
    );
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000">
        <n-space vertical size="large">
            <h1 class="flex-y-center text-20 mb-15">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                <span class="mr-24">{{ props.label }}</span>
                <n-switch v-model:value="params.profitCommissionSwitch" />
            </h1>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-form-item :label="$t('first_level_agent')" :required="true" path="agentProfitRebateLevel1">
                    <n-input-number v-model:value="params.agentProfitRebateLevel1" :min="0" />
                </n-form-item>
                <n-form-item :label="$t('second_level_agent')" :required="true" path="agentProfitRebateLevel2">
                    <n-input-number v-model:value="params.agentProfitRebateLevel2" :min="0" />
                </n-form-item>
                <n-form-item :label="$t('third_level_agent')" :required="true" path="agentProfitRebateLevel3">
                    <n-input-number v-model:value="params.agentProfitRebateLevel3" :min="0" />
                </n-form-item>
                <n-space justify="center">
                    <n-button type="success" @click="submit" :loading="loading" v-auth="'promotionConfig'">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </n-space>
            </CustomForm>
        </n-space>
    </n-card>
</template>

<style lang="scss" scoped></style>
