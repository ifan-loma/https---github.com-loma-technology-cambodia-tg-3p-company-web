<script lang="ts" setup>
    import { useCustomModal, useCustomForm, useLoading } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: Request_API.AbonormalOrderRes;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { modalLoading, showModal } = useCustomModal(props, emit, {
        id: 'merchantId',
    });
    const { formRef } = useCustomForm();
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-550" :title="$t('查看订单')" :loading="modalLoading" hidenfooter>
        <CustomForm ref="formRef" :model="params" :rules="rules">
            <n-form-item :label="$t('订单号')">
                {{ props.curItemdetail.betNo }}
            </n-form-item>
            <n-form-item :label="$t('会员账号')">
                {{ props.curItemdetail.memberName }}
            </n-form-item>
            <n-form-item :label="$t('金额')">
                {{ props.curItemdetail.changeBeforeAmount }}
            </n-form-item>

            <n-form-item :label="$t('备注')" :required="true" path="remarks">
                {{ props.curItemdetail.recordRemark }}
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
