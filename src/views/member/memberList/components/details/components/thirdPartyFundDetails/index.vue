<script setup lang="tsx">
    import { getfindAllGameVenue, queryThirdFundDetails } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';

    const { t, locale } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberId: props.curItemdetail.memberId,
        venueCode: '', //场馆code(AG,JDB)
        dateStart: '',
        dateEnd: '',
    });

    const { dataList, tableLoading, pagination, handleQuery, handleReset, searchLoading, resetLoading, range, handleupdateRange } = useList({
        params,
        queryMethod: queryThirdFundDetails,
        rangeOptions: ['dateStart', 'dateEnd'],
    });

    const venueOptions = ref<any[]>([]);

    const BETORDERSTATUS = ref({
        0: t('all'),
        1: t('settled'),
        2: t('unsettled'),
        3: t('cancelled'),
    });
    const columns: DataTableColumns = [
        {
            title: t('third-party_member_account'),
            key: 'memberNameThird',
            align: 'center',
        },
        {
            title: t('bet_number'),
            key: 'betNo',
            align: 'center',
        },
        {
            title: t('game_name'),
            key: 'gameName',
            align: 'center',
        },
        {
            title: t('betting_content'),
            key: 'betContent',
            align: 'center',
        },
        {
            title: t('betting_amount'),
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('valid_betting'),
            key: 'effectiveBetAmount',
            align: 'center',
        },
        {
            title: t('member_win/loss'),
            key: 'lossWinAmount',
            align: 'center',
        },
        {
            title: t('bet_status'),
            key: 'betOrderStatus',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type="primary">
                        {{ default: () => BETORDERSTATUS[row.betOrderStatus] }}
                    </NButton>
                );
            },
        },
        {
            title: t('betting_time_'),
            key: 'betDate',
            align: 'center',
        },
        {
            title: t('settlement_time'),
            key: 'settleDate',
            align: 'center',
        },
    ];

    const getVenueList = async () => {
        try {
            const { datas } = await getfindAllGameVenue();
            venueOptions.value = datas;
            venueOptions.value.unshift({
                gameVenueNameCn: t('all'),
                gameVenueNameEn: t('all__'),
                gameVenueCode: '',
            });
        } catch (err) {
            console.error(err);
        }
    };

    onMounted(() => {
        getVenueList();
    });
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space vertical class="mb-15">
            <n-space inline>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('game_venue')">
                    <n-select
                        v-model:value="params.venueCode"
                        :options="venueOptions"
                        class="w-160!"
                        :label-field="locale === 'zh-CN' ? 'gameVenueNameCn' : 'gameVenueNameEn'"
                        value-field="gameVenueCode" />
                </n-form-item>
                <n-form-item :label="$t('time')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('start_date')"
                        :end-placeholder="$t('end_date')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-button class="mr-2" type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('query') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" class="h-90%" :data="dataList" :pagination="pagination" />
    </CommonPage>
</template>
