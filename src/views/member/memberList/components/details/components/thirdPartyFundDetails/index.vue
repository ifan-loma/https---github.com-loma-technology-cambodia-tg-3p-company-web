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
        0: t('全部'),
        1: t('已结算'),
        2: t('未结算'),
        3: t('已取消'),
    });
    const columns: DataTableColumns = [
        {
            title: t('三方会员账号名称'),
            key: 'memberNameThird',
            align: 'center',
        },
        {
            title: t('注单号'),
            key: 'betNo',
            align: 'center',
        },
        {
            title: t('游戏名称'),
            key: 'gameName',
            align: 'center',
        },
        {
            title: t('下注内容'),
            key: 'betContent',
            align: 'center',
        },
        {
            title: t('投注金额'),
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('有效投注金额'),
            key: 'effectiveBetAmount',
            align: 'center',
        },
        {
            title: t('会员输赢金额'),
            key: 'lossWinAmount',
            align: 'center',
        },
        {
            title: t('注单状态'),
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
            title: t('投注时间'),
            key: 'betDate',
            align: 'center',
        },
        {
            title: t('结算时间'),
            key: 'settleDate',
            align: 'center',
        },
    ];

    const getVenueList = async () => {
        try {
            const { datas } = await getfindAllGameVenue();
            venueOptions.value = datas;
            venueOptions.value.unshift({
                gameVenueNameCn: t('全部'),
                gameVenueNameEn: t('All'),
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
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('游戏场馆')">
                    <n-select
                        v-model:value="params.venueCode"
                        :options="venueOptions"
                        class="w-160!"
                        :label-field="locale === 'zh-CN' ? 'gameVenueNameCn' : 'gameVenueNameEn'"
                        value-field="gameVenueCode" />
                </n-form-item>
                <n-form-item :label="$t('时间')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-button class="mr-2" type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" class="h-90%" :data="dataList" :pagination="pagination" />
    </CommonPage>
</template>
