<script setup lang="ts">
    import type { FormRules } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    interface Props {
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('编辑佣金分成比')],
    });

    const PARAMS = {
        rate: '',
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<Request_API.ResetPasswordParams>(PARAMS);

    const rules = computed<FormRules>(() => {
        return {
            rate: [{ required: true, message: t('请输入佣金比例'), trigger: ['blur', 'input'] }],
        };
    });

    const close = () => initParams();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            // await putresetPassword({
            //     params: {
            //         id: props.curItemdetail.id,
            //         newPassword: params.value.newPassword,
            //         confirmPassword: params.value.confirmPassword,
            //     },
            // });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :on-after-leave="close" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="createAgent">
            <n-form-item :label="$t('佣金比例')" path="rate">
                <n-input-number :min="0" :max="100" v-model:value="params.rate" :placeholder="$t('请输入佣金比例')">
                    <template #suffix>%</template>
                </n-input-number>
            </n-form-item>
            <n-text>温馨提示：该分成比决定自己分的多少比例的佣金，剩余的就是区域代和基层代理获得的</n-text>
            <!-- <n-text>温馨提示：温馨提示：该分成比决定自己分的多少比例的佣金，剩余的就是基层代理获得的佣金</n-text> -->
        </CustomForm>
    </CustomModal>
</template>
