<!--
 * @Author: your name
 * @Date: 2024-03-29 12:05:53
 * @LastEditors: your name
 * @LastEditTime: 2024-03-29 12:51:18
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberList\components\resetWithdrawalPassword\index.vue
-->
<script lang="ts" setup>
    import { resetMemberWithdrawPasswrod } from '@/api';
    import { useClipboard, useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormItemRule, FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        memberId: number;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = withDefaults(defineProps<Props>(), {
        show: false,
        memberId: undefined,
    });
    const emit = defineEmits<Emits>();

    const PARAMS = {
        password: '',
    };

    const passwordValidate = (rule: FormItemRule, val: string) => {
        if (!val) {
            return new Error(t('please_enter_a_new'));
        } else if (!/^[a-zA-Z0-9]{6}$/.test(val)) {
            return new Error(t('6c_numbers'));
        }
        return true;
    };

    const rules = computed<FormRules>(() => {
        return {
            password: [{ required: true, validator: passwordValidate, trigger: ['blur', 'change'] }],
        };
    });

    const { t } = useI18n();
    const { copy } = useClipboard();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('reset_withdrawal_password')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS);

    const close = () => initParams();

    const createhandle = async () => {
        setModalLoading(true);
        try {
            const res = await resetMemberWithdrawPasswrod({
                params: {
                    memberId: props.memberId,
                    newPassword: params.value.password,
                },
            });
            window.$notification?.success({ title: res.message, duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :on-after-leave="close" class="w-500" :title="title" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="createhandle">
            <n-row>
                <n-col :span="18">
                    <n-form-item :label="$t('new_password')" path="password">
                        <n-input v-model:value="params.password" :maxlength="6">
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
        </CustomForm>
    </CustomModal>
</template>
