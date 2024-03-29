<!--
 * @Author: your name
 * @Date: 2024-03-28 13:10:09
 * @LastEditors: your name
 * @LastEditTime: 2024-03-28 14:42:07
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberList\components\memberGameBalance\index.vue
-->
<script setup lang="ts">
    import { queryMemberGameWalletBalance } from '@/api';
    import { useCustomModal } from '@/hooks';

    interface Props {
        show: boolean;
        memberId: number;
        walletList: Array<any>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
        memberId: 0,
        walletList: [] as any,
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading } = useCustomModal(props, emit, {
        title: [t('游戏余额')],
    });

    //获取游戏余额
    const getBalance = async (item: any) => {
        item.loading = true;
        try {
            const { datas } = await queryMemberGameWalletBalance({
                params: {
                    memberId: props.memberId,
                    walletId: item.walletId,
                },
            });
            item.balance = datas;
        } finally {
            item.loading = false;
        }
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" class="w-500" :hidenfooter="true">
        <n-descriptions label-placement="left" :column="3">
            <n-descriptions-item :label="item.gameName" v-for="(item, index) in walletList" :key="index">
                <n-space inline justify="center" align="center">
                    <span v-if="!item.balance">*****</span>
                    <span v-else>{{ item.balance }}</span>
                    <n-button text type="success" :loading="item.loading" @click="getBalance(item)">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="18" />
                        </template>
                    </n-button>
                </n-space>
            </n-descriptions-item>
        </n-descriptions>
        <n-space justify="end" class="mt-30">
            <n-button type="primary" size="medium" @click="showModal = false">{{ t('确定') }}</n-button>
        </n-space>
    </CustomModal>
</template>
