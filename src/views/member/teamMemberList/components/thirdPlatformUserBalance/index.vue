<script setup lang="tsx">
    import { queryMerchantGameCode, queryThirdTotalUserBalanceInfo } from '@/api';
    import { useCustomModal, useList } from '@/hooks';
    import { DataTableColumns, NButton } from 'naive-ui';
    import TheIcon from '~/src/components/custom/TheIcon.vue';
    const props = defineProps<{
        show: boolean;
    }>();

    const emit = defineEmits<{
        (e: 'update:show', val: boolean): void;
    }>();

    const { showModal } = useCustomModal(props, emit);

    const params = ref({
        handicap: '',
        venueCode: null,
    });

    const { t } = useI18n();
    const { tableLoading } = useList({
        params,
        queryMethod: queryMerchantGameCode,
        isInit: false,
    });

    const columns: DataTableColumns = [
        {
            title: t('Venues_Code'),
            key: 'venueCode',
            align: 'center',
        },
        {
            title: t('Total_balance'),
            key: 'totalBalance',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text class="font-700" type="error">
                        {{ default: () => row.totalBalance ?? '-' }}
                    </NButton>
                );
            },
        },
        {
            title: t('Start_query_time'),
            key: 'scheduleTimeStart',
            align: 'center',
        },
        {
            title: t('Query_results_time'),
            key: 'scheduleTimeEnd',
            align: 'center',
        },
        {
            title: t('operation'),
            key: '',
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NButton text type="primary" loading={row.loading} onClick={() => queryBalance(row)}>
                        {{ default: () => t('Query_balance'), icon: () => <TheIcon icon="solar:card-search-line-duotone"></TheIcon> }}
                    </NButton>
                );
            },
        },
    ];

    const queryBalance = async (row: any) => {
        row.loading = true;
        try {
            const { datas } = await queryThirdTotalUserBalanceInfo({
                params: {
                    venueCode: row.venueCode,
                },
            });
            gameVenueList.value.forEach(item => {
                if (item.venueCode === row.venueCode) {
                    item.scheduleTimeStart = datas.scheduleTimeStart;
                    item.scheduleTimeEnd = datas.scheduleTimeEnd;
                    item.totalBalance = datas.totalBalance;
                }
            });
            console.log(datas);
        } finally {
            row.loading = false;
        }
    };

    const gameVenueList = ref<any[]>([]);
    const getGameVenueCodeList = async () => {
        gameVenueList.value = [];
        try {
            const { datas } = await queryMerchantGameCode();
            datas.forEach((item: any) => {
                gameVenueList.value.push({
                    venueCode: item.gameVenueCode,
                    totalBalance: null,
                    scheduleTimeStart: null,
                    scheduleTimeEnd: null,
                });
            });
        } catch (err) {
            console.error(err);
        }
    };

    onMounted(() => {
        getGameVenueCodeList();
    });
</script>
<template>
    <n-drawer v-model:show="showModal" width="1000" placement="right" :mask-closable="false">
        <n-drawer-content :title="t('Total_balance_of_three_party_platform_users')" closable>
            <CustomdataTable :loading="tableLoading" :columns="columns" :data="gameVenueList" class="h-[calc(100%-30px)]" />
        </n-drawer-content>
    </n-drawer>
</template>
