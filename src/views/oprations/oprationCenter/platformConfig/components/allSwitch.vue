<!--
 * @Author: your name
 * @Date: 2024-03-04 17:14:28
 * @LastEditors: your name
 * @LastEditTime: 2024-07-29 18:35:30
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\oprations\oprationCenter\platformConfig\components\allSwitch.vue
-->
<script lang="ts" setup>
    import { postsaveapplicationSetting } from '@/api';
    import { useCustomForm, useLoading, useParams } from '@/hooks';

    const { loading, setLoading } = useLoading();
    interface Props {
        label: string;
        curItemdetail: any;
    }

    interface Emits {
        (e: 'getData'): void;
    }
    const PARAMS = {
        agentGenerationSwitch: 0,
    };
    const { t } = useI18n();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { formRef } = useCustomForm();
    const { params } = useParams<any>(PARAMS, props);

    const postData = async () => {
        setLoading(true);
        try {
            await postsaveapplicationSetting('AGENT_GENERATION_SWITCH_CONFIG')({ params: { agentConfig: params.value } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
        } finally {
            setLoading(false);
        }
    };
    const _generateParams = () => {
        if (props.curItemdetail.agentConfig) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail.agentConfig[key];
            }
        }
    };

    watch(
        () => props.curItemdetail.id,
        n => {
            if (n) {
                _generateParams();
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
            <p class="color-#ef9f1d">{{ $t('温馨提示：如果关闭，将隐藏客户端代理中心页面') }}</p>
            <CustomForm ref="formRef" :model="params">
                <n-form-item :label="$t('人人代开关')">
                    <n-switch v-model:value="params.agentGenerationSwitch" />
                </n-form-item>
                <n-space justify="center">
                    <n-button type="success" @click="postData" :loading="loading" v-auth="'allSwitch'">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('保存') }}
                    </n-button>
                </n-space>
            </CustomForm>
        </n-space>
    </n-card>
</template>

<style lang="scss" scoped></style>
