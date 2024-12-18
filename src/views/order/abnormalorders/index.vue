<script setup lang="tsx">
    import { findMemebrErrorOrder, queryMerchantGameCode } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useList } from '@/hooks';
    import { useUserStore } from '@/store';
    import { getToday } from '@/utils';
    import { DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import audit from './audit.vue';
    const userStore = useUserStore();

    defineOptions({
        name: 'abnormalorders',
    });

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberId: '',
        orderNo: '',
        platformCode: '',
        memberAccountNumber: '',
        status: '',
        type: '', //ABNORMAL_GAME_IN=上分,2=ABNORMAL_GAME_OUT
        startTime: getToday().startDate,
        endTime: getToday().endDate,
    });

    const {
        dataList,
        tableLoading,
        pagination,
        curItemdetail,
        range,
        getData,
        handleupdateRange,
        handleQuery,
        handleReset,
        resetLoading,
        searchLoading,
        showModel,
        handleShowModal,
    } = useList({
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
            title: t('member_account'),
            key: 'memberAccountNumber',
            align: 'center',
            width: 140,
        },
        {
            title: t('order_number'),
            key: 'orderNo',
            align: 'center',
            width: 200,
        },
        {
            title: t('amount'),
            key: 'money',
            align: 'center',
            width: 120,
        },
        {
            title: t('Venues_Code'),
            key: 'platformCode',
            align: 'center',
            width: 120,
        },
        {
            title: t('status'),
            key: 'status',
            align: 'center',
            width: 120,
            render(row: any) {
                return (
                    <NTag size="small" dashed type={row.status.toString() === '1' ? 'error' : row.status.toString() === '2' ? 'success' : 'default'}>
                        {{
                            default: () => statusOptions.filter((v: any) => row.status.toString() === v.value)[0].label,
                        }}
                    </NTag>
                );
            },
        },
        {
            title: t('type'),
            key: 'type',
            width: 120,
            align: 'center',
            render(row: any) {
                return (
                    <NButton size="tiny" dashed type={row.type === 'ABNORMAL_GAME_IN' ? 'success' : 'primary'}>
                        {{
                            default: () => typeOptions.filter((v: any) => row.type.toString() === v.value)[0].label,
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('KK_system_channel_review'),
            key: 'channel',
            align: 'center',
            width: 160,
            render(row: any) {
                return (
                    <NButton text type={row.channel ? 'success' : 'error'}>
                        {{ default: () => (row.channel ? t('yes') : t('no')) }}
                    </NButton>
                );
            },
        },
        {
            title: t('Abnormal_log'),
            key: 'errorInfo',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('remark'),
            key: 'remark',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('creator'),
            key: 'createdBy',
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('updater'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'operate',
            align: 'center',
            fixed: 'right',
            width: '140',
            render(row: any) {
                return row.status.toString() === '0' ? (
                    <NSpace items-center justify="center">
                        <NButton size="small" text type="primary" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('review'), icon: () => <TheIcon icon="icon-park-outline:audit" /> }}
                        </NButton>
                    </NSpace>
                ) : (
                    ''
                );
            },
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
            gameVenueOptions.value.unshift({
                value: '',
                label: t('all'),
            });
            // params.value.platformCode = gameVenueOptions.value.length && gameVenueOptions.value[0].value;
            getData();
        } catch (err) {
            console.error(err);
        }
    };

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.startTime = getToday().startDate;
        params.value.endTime = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.startTime = timeData[0];
        params.value.endTime = timeData[1];
        range.value = [];
        range.value[0] = timestampData[0];
        range.value[1] = timestampData[1];
        getData();
    };

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };

    //初始化默认今日
    onMounted(() => {
        range.value = [getToday().startTime, getToday().endTime];
        getGameList();
    });

    watch(
        () => userStore.getWsData,
        (res: any) => {
            if (res.data.orderType.toString() === '3') getData();
        },
    );
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('member_account')">
                <n-input v-model:value="params.memberAccountNumber" :placeholder="$t('member_account')" clearable class="!w-120"></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('order_number')">
                <n-input v-model:value="params.orderNo" :placeholder="$t('order_number')" clearable class="!w-160"></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('game_venue')">
                <n-select v-model:value="params.platformCode" :options="gameVenueOptions" class="w-140!" @update:value="getData()" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('order_status')">
                <n-select v-model:value="params.status" :options="statusOptions" class="w-140!" @update:value="getData()" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('type')">
                <n-select v-model:value="params.type" :options="typeOptions" class="w-120!" @update:value="getData()" />
            </n-form-item>
            <n-form-item :label="$t('time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" />
        <audit v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>
