<script lang="ts" setup>
    import { useClipboard, useCustomForm, useCustomModal, useParams } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }

    const props = withDefaults(defineProps<Props>(), {
        curItemdetail: {},
        show: false,
    });
    const emit = defineEmits<Emits>();

    const PARAMS = {
        password: '',
        agentAccount: '',
    };

    const { t } = useI18n();

    const { copy } = useClipboard();

    const { title, showModal, modalLoading } = useCustomModal(props, emit, {
        title: [t('创建代理')],
    });
    const { formRef } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS);

    const close = () => initParams();
    const handleInit = () => {
        params.value.password = props.curItemdetail.password;
        params.value.agentAccount = props.curItemdetail.agentAccount;
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :hidenfooter="true"
        :loading="modalLoading"
        :on-after-leave="close"
        class="w-500"
        :title="title"
        :handleInit="handleInit">
        <CustomForm ref="formRef" :model="params">
            <n-row class="f-c-c">
                <n-col :span="10">
                    <n-form-item :label="$t('代理账号')" path="agentAccount">
                        {{ params.agentAccount }}
                    </n-form-item>
                </n-col>
                <n-col :span="4" class="ml-8">
                    <TheIcon icon="ant-design:copy-outlined" :size="16" @click="copy(params.agentAccount)" />
                    <!-- <n-button type="info" @click="copy(params.agentAccount)">
                        {{ $t('复制') }}
                        <template #icon>
                            <TheIcon icon="ant-design:copy-outlined" :size="16" @click="copy(params.agentAccount)" />
                        </template>
                    </n-button> -->
                </n-col>
            </n-row>
            <n-row class="f-c-c">
                <n-col :span="10">
                    <n-form-item :label="$t('登录密码')" path="password">
                        {{ params.password }}
                    </n-form-item>
                </n-col>
                <n-col :span="4" class="ml-8">
                    <!-- <n-button type="info" @click="copy(params.password)">
                        {{ $t('复制') }}
                        <template #icon>
                            <TheIcon icon="ant-design:copy-outlined" :size="16" />
                        </template>
                    </n-button> -->
                    <TheIcon icon="ant-design:copy-outlined" :size="16" />
                </n-col>
            </n-row>
            <n-space justify="center">
                <n-button type="success" @click="showModal = false">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('确认') }}
                </n-button>
            </n-space>
        </CustomForm>
    </CustomModal>
</template>
