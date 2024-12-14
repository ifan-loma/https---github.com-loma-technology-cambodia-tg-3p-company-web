<script lang="ts" setup>
    import { loginLogList, loginLogListExport } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { NButton, type DataTableColumns } from 'naive-ui';
    defineOptions({
        name: 'loginLog',
    });
    const { t } = useI18n();

    const params = ref({
        pageNum: 1, //Current page | 当前页
        pageSize: 20, //Quantity per page | 每页条数
        userId: '', //User id. 用户id
        userName: '', //User account, 用户账号
        ipAddress: '', //	ipAddress. ip
        userType: 2, //	User type (1: Company, 2: Merchant, 6: Agent, 7: Member). 用户类型 (1: 总控、2: 商户、 6: 代理、 7: 会员)
        loginStartDate: getToday().startDate,
        loginEndDate: getToday().endDate,
    });

    const {
        range,
        dataList,
        exportLoading,
        tableLoading,
        searchLoading,
        resetLoading,
        handleQuery,
        handleupdateRange,
        handleReset,
        handleExporttable,
        getData,
        pagination,
    } = useList({
        params,
        queryMethod: loginLogList,
        rangeOptions: ['loginStartDate', 'loginEndDate'],
        exportMethod: loginLogListExport,
    });

    const USERTYPE = [
        {
            label: t('merchant'),
            value: 2,
        },
        {
            label: t('agent'),
            value: 6,
        },
        {
            label: t('member'),
            value: 7,
        },
    ];

    const columns: DataTableColumns = [
        {
            title: t('user_id'),
            key: 'userId',
            align: 'center',
            width: 140,
        },
        {
            title: t('user_account'),
            key: 'userName',
            align: 'center',
            width: 160,
        },
        {
            title: t('User_type'),
            key: 'userType',
            align: 'center',
            width: 160,
            render(row: any) {
                return USERTYPE.filter((v: any) => v.value === row.userType)[0].label;
            },
        },
        {
            title: t('status'),
            key: 'status',
            align: 'center',
            width: 160,
        },
        {
            title: t('login_time'),
            key: 'loginTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('login_ip'),
            key: 'ipAddress',
            align: 'center',
            width: 170,
        },

        {
            title: t('device_terminal'),
            key: 'deviceNumber',
            align: 'center',
            width: 300,
        },

        {
            title: t('login_area'),
            key: 'ipLocation',
            align: 'center',
            minWidth: 170,
        },
    ];

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.loginStartDate = getToday().startDate;
        params.value.loginEndDate = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.loginStartDate = timeData[0];
        params.value.loginEndDate = timeData[1];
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
            <n-form-item :label="$t('user_id')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.userId" :placeholder="$t('user_id')" />
            </n-form-item>
            <n-form-item :label="$t('user_account')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.userName" :placeholder="$t('user_account')" />
            </n-form-item>
            <n-form-item :label="$t('login_ip')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.ipAddress" :placeholder="$t('login_ip')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('usertype')">
                <n-select v-model:value="params.userType" :options="USERTYPE" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('login_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>

            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset" color="#ef9f1d" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            <n-button type="primary" :loading="exportLoading" @click="handleExporttable($t('login_log'))">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('export') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
