<script lang="ts" setup>
    import { getBalanceApi, oneKeyRecoverApi, queryUserWalletList } from '@/api';
import { DialogReactive } from 'naive-ui';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

      interface Emits {
        (e: 'getData'): void;
    }

    const emit = defineEmits<Emits>();

    const resData = ref<any[]>([]);

    const loading = ref(false);
    const getData = async () => {
        loading.value = true;
        try {
            const { datas } = await queryUserWalletList({
                params: {
                    userId: props.curItemdetail.userId,
                },
            });
            resData.value = datas;
        } finally {
            loading.value = false;
        }
    };

    const onClickecycling = async (venueCode: any) => {
        const dialog = window.$dialog?.error({
            title: t('tip'),
            content: t('This_operation_will_recover_one_click_the_game_balance_whether_to_continue'),
            positiveText: t('confirm'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await oneKeyRecoverApi({
                        params: {
                            userId: props.curItemdetail.userId,
                            venueCode: venueCode,
                        },
                    });
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    emit('getData');
                    getData();
                } finally {
                    dialog.loading = false;
                    dialog.destroy();
                }
            },
        }) as DialogReactive;
    };

    //刷新余额
    const refreshHandle = async (item: any) => {
        try {
            item.loading = true;
            const { datas } = await getBalanceApi({
                params: {
                    userId: props.curItemdetail.userId,
                    venueCode: item.venueCode,
                },
            });
            resData.value.forEach((v: any) => {
                if (v.venueCode === datas.venueCode) {
                    v.balance = datas.balance;
                }
            });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
        } finally {
            item.loading = false;
        }
    };
    onMounted(() => {
        getData();
    });
</script>

<template>
    <div v-if="loading" class="text-center mt-60">
        <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
    </div>
    <n-descriptions label-placement="left" bordered :column="3" label-align="center">
        <n-descriptions-item :span="1" v-for="(item, index) in resData" :key="index" :label="item.venueCode">
            <n-space justify="space-between" items="center">
                <div>{{ item.balance }}</div>
                <n-space items="center">
                    <n-button text size="small" type="primary" @click="onClickecycling(item.venueCode)">
                        <template #icon>
                            <TheIcon icon="fluent:bin-recycle-20-regular"></TheIcon>
                        </template>
                        {{ $t('One_click_ecycling') }}
                    </n-button>
                    <span>|</span>
                    <n-button text size="small" type="error" :loading="item.loading" @click="refreshHandle(item)">
                        <template #icon>
                            <TheIcon icon="solar:refresh-outline"></TheIcon>
                        </template>
                        {{ $t('refresh') }}
                    </n-button>
                </n-space>
            </n-space>
        </n-descriptions-item>
        <n-descriptions-item v-if="(resData.length + 1) % 3 === 0"></n-descriptions-item>
        <n-descriptions-item v-if="(resData.length + 2) % 3 === 0"></n-descriptions-item>
        <n-descriptions-item v-if="(resData.length + 2) % 3 === 0"></n-descriptions-item>
    </n-descriptions>
</template>

<style scoped lang="scss">
    :deep(.n-descriptions-table-header) {
        width: 120px !important;
    }
</style>
