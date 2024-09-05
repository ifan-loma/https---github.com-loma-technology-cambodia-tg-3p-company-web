<script lang="ts" setup>
    import { postsaveapplicationSetting } from '@/api';
    import { useCustomForm, useLoading, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: Request_API.PlatformSettingRes;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const PARAMS = {
        agentRebateLevel1: null,
        agentRebateLevel2: null,
        agentRebateLevel3: null,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        agentRebateLevel1: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentRebateLevel2: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentRebateLevel3: [{ required: true, message: t('please_enter'), trigger: ['blur', 'input'], type: 'number' }],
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
        if (props.curItemdetail) {
            for (const key in params.value) {
                params.value[key] = Number(props.curItemdetail[key]);
            }
        }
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
            <h1 class="flex-y-center text-20">
                <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
                {{ props.label }}
            </h1>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-form-item :label="$t('first-level_agent')" :required="true" path="agentRebateLevel1">
                    <n-input-number v-model:value="params.agentRebateLevel1" :showButton="false" />
                </n-form-item>
                <n-form-item :label="$t('second-level_agent')" :required="true" path="agentRebateLevel2">
                    <n-input-number v-model:value="params.agentRebateLevel2" :showButton="false" />
                </n-form-item>
                <n-form-item :label="$t('third-level_agent')" :required="true" path="agentRebateLevel3">
                    <n-input-number v-model:value="params.agentRebateLevel3" :showButton="false" />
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
