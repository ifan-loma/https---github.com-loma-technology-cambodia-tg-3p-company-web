<script setup lang="ts">
    import { queryLoginLog } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        userId: props.curItemdetail.userId,
        ipAddress: '', //ip
        loginStartDate: '', //Login start time, 登录时间-开始
        loginEndDate: '', //Login end time. 登录时间-结束
    });

    const { dataList, tableLoading, pagination, range, handleupdateRange, handleQuery, handleReset, resetLoading, searchLoading } = useList({
        params,
        queryMethod: queryLoginLog,
        rangeOptions: ['loginStartDate', 'loginEndDate'],
    });

    const LOGINTYPE = ref<any>({
        0: t('注册'),
        1: t('常规登录'),
    });

    const columns: DataTableColumns = [
        {
            title: t('用户名称'),
            key: 'userName',
            align: 'center',
        },
        {
            title: t('设备号'),
            key: 'deviceNumber',
            align: 'center',
        },
        {
            title: t('IP地址'),
            key: 'ipAddress',
            align: 'center',
        },
        {
            title: t('IP地区'),
            key: 'ipLocation',
            align: 'center',
        },
        {
            title: t('首次IP登录'),
            key: 'firstByIp',
            align: 'center',
        },
        {
            title: t('登录类型'),
            key: 'loginType',
            align: 'center',
            render(row: any) {
                return LOGINTYPE.value[row.loginType];
            },
        },
        {
            title: t('登录时间'),
            key: 'loginTime',
            align: 'center',
        },
        {
            title: t('注册时间'),
            key: 'registrationTime',
            align: 'center',
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('IP地址')">
                <n-input v-model:value="params.ipAddress" :placeholder="$t('IP地址')" clearable class="!w-160"></n-input>
            </n-form-item>
            <n-form-item :label="$t('登录时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" />
    </CommonPage>
</template>
