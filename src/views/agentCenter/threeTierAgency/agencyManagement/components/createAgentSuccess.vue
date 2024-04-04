<script lang="ts" setup>
    import { useClipboard, useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { IconButton } from '@/components/custom';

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
            <n-result status="success" :title="t('创建成功')">
                <n-row class="f-c-c mt-20">
                    <n-col :span="10">
                        <n-form-item :label="$t('代理账号')" path="agentAccount">
                            {{ params.agentAccount }}
                        </n-form-item>
                    </n-col>
                    <n-col :span="4" class="ml-8">
                        <n-form-item>
                            <IconButton icon="ant-design:copy-outlined" :text="t('抄袭')" type="success" @click="copy(params.agentAccount)" />
                        </n-form-item>
                    </n-col>
                </n-row>
                <n-row class="f-c-c">
                    <n-col :span="10">
                        <n-form-item :label="$t('登录密码')" path="password">
                            {{ params.password }}
                        </n-form-item>
                    </n-col>
                    <n-col :span="4" class="ml-8">
                        <n-form-item>
                            <IconButton icon="ant-design:copy-outlined" :text="t('抄袭')" type="success" @click="copy(params.password)" />
                        </n-form-item>
                    </n-col>
                </n-row>
            </n-result>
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
