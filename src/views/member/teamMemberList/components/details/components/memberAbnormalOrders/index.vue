<script setup lang="tsx">
    import { findMemebrErrorOrder, queryMerchantGameCode } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton } from 'naive-ui';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberId: props.curItemdetail.memberId,
        userId: props.curItemdetail.userId,
        orderNo: '',
        platformCode: '',
        status: '',
        type: '', //ABNORMAL_GAME_IN=上分,2=ABNORMAL_GAME_OUT
        startTime: '',
        endTime: '',
    });

    const { dataList, tableLoading, pagination, range, getData, handleupdateRange, handleQuery, handleReset, resetLoading, searchLoading } = useList({
        params,
        queryMethod: findMemebrErrorOrder,
        rangeOptions: ['startTime', 'endTime'],
        isInit: false,
    });
    const statusOptions = [
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('Unapproved'),
            value: '0',
        },
        {
            label: t('Rejected'),
            value: '1',
        },
        {
            label: t('Passed'),
            value: '2',
        },
    ];

    const typeOptions = [
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('recharge'),
            value: 'ABNORMAL_GAME_IN',
        },
        {
            label: t('Withdrawal'),
            value: 'ABNORMAL_GAME_OUT',
        },
    ];

    const columns: DataTableColumns = [
        {
            title: t('order_number'),
            key: 'orderNo',
            align: 'center',
        },
        {
            title: t('amount'),
            key: 'money',
            align: 'center',
        },
        {
            title: t('Venues_Code'),
            key: 'platformCode',
            align: 'center',
        },
        {
            title: t('status'),
            key: 'status',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.status.toString() === '1' ? 'error' : row.status.toString() === '2' ? 'success' : 'default'}>
                        {{ default: () => statusOptions.filter((v: any) => v.status.toString() === v.value)[0].label }}
                    </NButton>
                );
            },
        },
        {
            title: t('type'),
            key: 'type',
            align: 'center',
        },
        {
            title: t('KK_system_channel_review'),
            key: 'channel',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.channel.toString() === '1' ? 'success' : 'error'}>
                        {{ default: () => (row.channel.toString() === '1' ? t('yes') : t('no')) }}
                    </NButton>
                );
            },
        },
        {
            title: t('Abnormal_log'),
            key: 'errorInfo',
            align: 'center',
        },
        {
            title: t('remark'),
            key: 'remark',
            align: 'center',
        },
    ];

    const gameVenueOptions = ref<any[]>([]);

    const getGameList = async () => {
        gameVenueOptions.value = [];
        try {
            const { datas } = await queryMerchantGameCode();
            datas.forEach((item: any) => {
                gameVenueOptions.value.push({
                    label: item.gameVenueCode,
                    value: item.gameVenueCode,
                });
            });
            params.value.platformCode = gameVenueOptions.value.length && gameVenueOptions.value[0].value;
            getData();
        } catch (err) {
            console.error(err);
        }
    };

    //初始化默认今日
    onMounted(() => {
        getGameList();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('order_number')">
                <n-input v-model:value="params.orderNo" :placeholder="$t('order_number')" clearable class="!w-160"></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('game_venue')">
                <n-select v-model:value="params.platformCode" :options="gameVenueOptions" class="w-160!" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('status')">
                <n-select v-model:value="params.status" :options="statusOptions" class="w-160!" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('type')">
                <n-select v-model:value="params.type" :options="typeOptions" class="w-160!" />
            </n-form-item>
            <n-form-item :label="$t('login_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" />
    </CommonPage>
</template>
