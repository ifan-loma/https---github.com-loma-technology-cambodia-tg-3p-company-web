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
        0: t('register'),
        1: t('regular_login'),
    });

    const columns: DataTableColumns = [
        {
            title: t('username_'),
            key: 'userName',
            align: 'center',
        },
        {
            title: t('device_number'),
            key: 'deviceNumber',
            align: 'center',
        },
        {
            title: t('ip_address'),
            key: 'ipAddress',
            align: 'center',
        },
        {
            title: t('ip_region'),
            key: 'ipLocation',
            align: 'center',
        },
        {
            title: t('first_ip'),
            key: 'firstByIp',
            align: 'center',
        },
        {
            title: t('login_type'),
            key: 'loginType',
            align: 'center',
            render(row: any) {
                return LOGINTYPE.value[row.loginType];
            },
        },
        {
            title: t('login_time'),
            key: 'loginTime',
            align: 'center',
        },
        {
            title: t('registration_time'),
            key: 'registrationTime',
            align: 'center',
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('ip_address')">
                <n-input v-model:value="params.ipAddress" :placeholder="$t('ip_address')" clearable class="!w-160"></n-input>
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
