<script lang="tsx" setup>
    import { memberCheckByIp } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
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
        startDateTime: '',
        endDateTime: '',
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
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('ip_address')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.checkValue" :placeholder="$t('ip_address')" />
            </n-form-item>
            <n-form-item :label="$t('date')" path="date" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <Details v-model:show="detailsShow" :curItemdetail="curItemdetail" @getData="getData" />
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
