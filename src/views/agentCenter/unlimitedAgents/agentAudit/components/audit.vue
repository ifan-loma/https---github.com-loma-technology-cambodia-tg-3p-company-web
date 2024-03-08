<script setup lang="ts">
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';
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
        title: [t('审核')],
    });

    const PARAMS = {
        status: '',
        remark: '',
        LowerLevelAuthority: '',
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS);

    const rules = computed<FormRules>(() => {
        return {
            remark: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'input'] }],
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

    const statusList = [
        {
            label: t('审核通过'),
            value: 1,
        },
        {
            label: t('审核拒绝'),
            value: 2,
        },
    ];
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :on-after-leave="close" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="createAgent">
            <n-form-item :label="$t('代理账号')">65456456</n-form-item>
            <n-form-item :label="$t('申请时间')">2023-5-31 20:00:00</n-form-item>
            <n-form-item :label="$t('社交账号类型')">123</n-form-item>
            <n-form-item :label="$t('社交账号')">123</n-form-item>
            <n-form-item :label="$t('佣金比例')">30%</n-form-item>
            <n-form-item :label="$t('已交保证金')">30000</n-form-item>
            <n-form-item :label="$t('新增下级权限')">
                <n-radio-group v-model:value="params.LowerLevelAuthority" name="radiogroup">
                    <n-space>
                        <n-radio key="no" value="0">{{ $t('无') }}</n-radio>
                        <n-radio key="yes" value="1">{{ $t('有') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('状态')">
                <n-select v-model:value="params.status" :options="statusList"></n-select>
            </n-form-item>
            <n-form-item :label="$t('备注')" path="remark">
                <n-input v-model:value="params.remark" type="textarea"></n-input>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
