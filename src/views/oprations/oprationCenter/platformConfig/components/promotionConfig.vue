<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm, useParams } from '@/hooks';
    import { useLoading } from '@/hooks';
    import { postsaveapplicationSetting } from '@/api';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'getData'): void;
    }
    const PARAMS = {
        agentRebateLevel1: 0,
        agentRebateLevel2: 0,
        agentRebateLevel3: 0,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const rules: FormRules = {
        agentRebateLevel1: [{ required: true, message: t('Please enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentRebateLevel2: [{ required: true, message: t('Please enter'), trigger: ['blur', 'input'], type: 'number' }],
        agentRebateLevel3: [{ required: true, message: t('Please enter'), trigger: ['blur', 'input'], type: 'number' }],
    };

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('PLAYER_REBATE_CONFIG')({ params: { agentConfig: params.value } });
            window.$notification?.success({ title: t('新增白名单'), duration: 1000 });
            emit('getData');
        } finally {
            setLoading(false);
        }
    };
    const _gerateParams = () => {
        for (const key in params.value) {
            params.value[key] = props.curItemdetail.agentConfig[key];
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
    <n-card class="flex-1 p-5 max-w-1000 h-300">
        <h1 class="mb-20 flex-y-center text-20">
            <TheIcon icon="ant-design:info-circle-outlined" :size="22" class="mr-6" />
            {{ props.label }}
        </h1>

        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('人人代一级')" :required="true" path="agentRebateLevel1">
                <n-input-number v-model:value="params.agentRebateLevel1" :placeholder="$t(' 站点名称')" :showButton="false" />
            </n-form-item>
            <n-form-item :label="$t('人人代二级')" :required="true" path="agentRebateLevel2">
                <n-input-number v-model:value="params.agentRebateLevel2" :placeholder="$t(' 站点名称')" :showButton="false" />
            </n-form-item>
            <n-form-item :label="$t('人人代三级')" :required="true" path="agentRebateLevel3">
                <n-input-number v-model:value="params.agentRebateLevel3" :placeholder="$t(' 站点名称')" :showButton="false" />
            </n-form-item>

            <n-space justify="center">
                <n-button type="success" @click="submit" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('保存') }}
                </n-button>
            </n-space>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
