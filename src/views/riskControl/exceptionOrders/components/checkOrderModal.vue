<!--
 * @Author: your name
 * @Date: 2024-03-16 17:23:42
 * @LastEditors: your name
 * @LastEditTime: 2024-03-30 16:21:57
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\exceptionOrders\components\checkOrderModal.vue
-->
<script lang="ts" setup>
    import { useCustomModal } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();
    const { modalLoading, showModal, title } = useCustomModal(props, emit, {
        title: [t('view_orders')],
    });

    const handleInit = () => {};
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" hidenfooter :loading="modalLoading" :handleInit="handleInit">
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
            <n-form-item :label="$t('remarks_')">
                {{ props.curItemdetail.recordRemark }}
            </n-form-item>
        </CustomForm>
        <n-space justify="center" class="mt-25">
            <n-button type="warning" @click="showModal = false">
                <template #icon>
                    <TheIcon icon="ion:ios-close-circle-outline" />
                </template>
                {{ $t('close') }}
            </n-button>
        </n-space>
    </CustomModal>
</template>
