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
        title: [t('查看订单')],
    });

    const handleInit = () => {};
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-500" :title="title" hidenfooter :loading="modalLoading" :handleInit="handleInit">
        <n-descriptions :column="1" label-placement="left" label-align="right">
            <n-descriptions-item :label="$t('订单号')">{{ props.curItemdetail.betNo ?? '--' }}</n-descriptions-item>
            <n-descriptions-item :label="$t('会员账号')">{{ props.curItemdetail.memberName ?? '--' }}</n-descriptions-item>
            <n-descriptions-item :label="$t('金额')">{{ props.curItemdetail.changeAmount ?? '--' }}</n-descriptions-item>
            <n-descriptions-item :label="$t('备注')">{{ props.curItemdetail.recordRemark ?? '--' }}</n-descriptions-item>
        </n-descriptions>
        <n-space justify="center" class="mt-25">
            <n-button type="success" @click="showModal = false">
                <template #icon>
                    <TheIcon icon="ant-design:logout-outlined" />
                </template>
                {{ $t('取消') }}
            </n-button>
        </n-space>
    </CustomModal>
</template>
