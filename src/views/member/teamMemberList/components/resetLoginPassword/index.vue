<script lang="ts" setup>
    import { useClipboard, useCustomForm, useCustomModal, useParams } from '@/hooks';

    interface Props {
        show: boolean;
        loginPassword: string;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }

    const props = withDefaults(defineProps<Props>(), {
        loginPassword: '',
        show: false,
    });
    const emit = defineEmits<Emits>();

    const PARAMS = {
        password: '',
    };

    const { t } = useI18n();
    const { copy } = useClipboard();

    const { title, showModal, modalLoading } = useCustomModal(props, emit, {
        title: [t('reset_login')],
    });
    const { formRef } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS);

    const close = () => initParams();
    const handleInit = () => {
        params.value.password = props.loginPassword;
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
            <n-row>
                <n-col :span="18">
                    <n-form-item :label="$t('new_password')" path="password">
                        <n-input v-model:value="params.password" :disabled="true">
                            <template #prefix>
                                <TheIcon icon="ant-design:lock-outlined" :size="18" />
                            </template>
                        </n-input>
                    </n-form-item>
                </n-col>
                <n-col :span="4" class="ml-8">
                    <n-button type="info" @click="copy(params.password)">
                        {{ $t('copy') }}
                        <template #icon>
                            <TheIcon icon="ant-design:copy-outlined" :size="18" />
                        </template>
                    </n-button>
                </n-col>
            </n-row>
            <n-space justify="center">
                <n-button type="success" @click="showModal = false">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('confirm') }}
                </n-button>
            </n-space>
        </CustomForm>
    </CustomModal>
</template>
