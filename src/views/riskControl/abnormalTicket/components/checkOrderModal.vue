<script lang="ts" setup>
    import { useCustomModal, useCustomForm } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.AbonormalOrderRes>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { showModal } = useCustomModal(props, emit, {
        id: 'merchantId',
    });
    const { formRef } = useCustomForm();
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-550" :title="$t('view_orders')">
        <CustomForm ref="formRef">
            <n-form-item :label="$t('order_number')">
                {{ props.curItemdetail.betNo }}
            </n-form-item>
            <n-form-item :label="$t('member_account_')">
                {{ props.curItemdetail.memberName }}
            </n-form-item>
            <n-form-item :label="$t('amount')">
                {{ props.curItemdetail.changeAmount }}
            </n-form-item>
            <n-form-item :label="$t('remarks_')" :required="true" path="remarks">
                {{ props.curItemdetail.recordRemark }}
            </n-form-item>
        </CustomForm>
        <template #footer>
            <n-space justify="center">
                <n-button type="warning" @click="showModal = false">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('close') }}
                </n-button>
            </n-space>
        </template>
    </CustomModal>
</template>
