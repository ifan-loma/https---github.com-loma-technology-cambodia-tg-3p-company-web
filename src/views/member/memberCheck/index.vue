<script lang="tsx" setup>
    import { memberCheckByIp } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';
    import { Details } from '../../member/memberList/components';

    defineOptions({
        name: 'memberCheck',
    });

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        checkValue: '', //IP地址 - IP Address
        startDateTime: getToday().startDate,
        endDateTime: getToday().endDate,
    });

    const {
        curItemdetail,
        tableLoading,
        range,
        pagination,
        getData,
        handleupdateRange,
        searchLoading,
        handleQuery,
        dataList,
        handleReset,
        resetLoading,
    } = useList({
        params,
        queryMethod: memberCheckByIp,
        rangeOptions: ['startDateTime', 'endDateTime'],
    });

    const detailsShow = ref(false);

    const viewdetail = (row: any) => {
        curItemdetail.value = row;
        detailsShow.value = true;
    };

    const columns: DataTableColumns = [
        {
            title: t('user_id'),
            key: 'userId',
            align: 'center',
            width: 100,
        },
        {
            title: t('username'),
            key: 'memberAccount',
            align: 'center',
            width: 160,
            render(row) {
                return (
                    <n-button text type="info" ghost size="small" class={row.memberAccount ? 'underline' : ''} onClick={() => viewdetail(row)}>
                        {row.memberAccount}
                    </n-button>
                );
            },
        },
        {
            title: t('ip_address'),
            key: 'ipAddress',
            align: 'center',
            width: 160,
        },
        {
            title: t('ip_location'),
            key: 'ipLocation',
            align: 'center',
            width: 240,
            ellipsis: { tooltip: true },
        },
        {
            title: t('usage_behavior'),
            key: 'operationDescription',
            align: 'center',
            minWidth: 200,
            ellipsis: { tooltip: true },
        },
        {
            title: t('operation_time'),
            key: 'registrationTime',
            align: 'center',
            width: 170,
        },
    ];

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.startDateTime = getToday().startDate;
        params.value.endDateTime = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.startDateTime = timeData[0];
        params.value.endDateTime = timeData[1];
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
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('ip_address')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.checkValue" :placeholder="$t('ip_address')" />
            </n-form-item>
            <n-form-item :label="$t('operation_time')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>

        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
        </n-space>
        <Details v-model:show="detailsShow" :curItemdetail="curItemdetail" @getData="getData" />
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
