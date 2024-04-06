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

    const userTitle = computed(() =>
        props.curItemdetail.agentLevel === 3 ? t('总代账号') : props.curItemdetail.agentLevel === 4 ? t('区域代理账号') : t('基层代理账号'),
    );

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
                <n-form-item :label="userTitle" path="agentAccount">
                    <n-input :value="params.agentAccount" type="text" readonly />
                    <IconButton class="ml-10" icon="ant-design:copy-outlined" :text="t('复制')" type="success" @click="copy(params.agentAccount)" />
                </n-form-item>
                <n-form-item :label="$t('登录密码')" path="password">
                    <n-input :value="params.password" type="text" readonly />
                    <IconButton class="ml-10" icon="ant-design:copy-outlined" :text="t('复制')" type="success" @click="copy(params.password)" />
                </n-form-item>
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
