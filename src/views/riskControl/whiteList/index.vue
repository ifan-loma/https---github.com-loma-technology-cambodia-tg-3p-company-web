<script lang="tsx" setup>
    import { deleteWhiteList, queryWhiteList } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1, //Current page | 当前页
        pageSize: 20, //Quantity per page | 每页条数
        filterType: 1, //1 = ip address, 2 = last operator
        filterName: '', //ip address/last operator
        startTime: '', //start time = '2024-01-01'
        endTime: '', //end time = '2024-01-02'
        userType: 1,
    });

    const ipType = [
        {
            label: t('whitelist_ip'),
            value: 1,
        },
        {
            label: t('last_operator'),
            value: 2,
        },
    ];

    const usertypeoptions = [
        {
            label: t('master'),
            value: 1,
        },
        {
            label: t('merchant'),
            value: 2,
        },
    ];

    const {
        range,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        curItemdetail,
        handleMap,
        handleQuery,
        handleReset,
        handleShowModal,
        handleupdateRange,
        getData,
    } = useList({
        params,
        queryMethod: queryWhiteList,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteWhiteList,
                text: t('you_sure_want'),
                successText: t('operation_successful'),
            },
        ],
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns = [
        {
            title: t('whitelist_ip'),
            key: 'ip',
            align: 'center',
        },

        {
            title: t('usertype'),
            key: 'userType',
            align: 'center',
            render(row) {
                return row.userType ? (row.userType === 1 ? t('master') : row.userType === 2 ? t('merchant') : t('agent')) : '-';
            },
        },
        {
            title: t('remarks'),
            key: 'remark',
            align: 'center',
        },
        {
            title: t('updater'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton type="primary" text onClick={() => handleShowModal(row)} v-auth="ipWhitelisting:edit">
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit" /> }}
                        </NButton>
                        <NButton type="error" text onClick={() => handleMap.delete(row.id)} v-auth="ipWhitelisting:delete">
                            {{ default: () => t('delete'), icon: () => <TheIcon icon="ep:delete" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage>
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.filterType" :options="ipType" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.filterName" />
            </n-form-item>
            <n-form-item :label="$t('usertype')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.userType" :options="usertypeoptions" />
            </n-form-item>
            <n-form-item :label="$t('update_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'ipWhitelisting:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'ipWhitelisting:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="primary" @click="handleShowModal()" v-auth="'ipWhitelisting:add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('add_to') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>
