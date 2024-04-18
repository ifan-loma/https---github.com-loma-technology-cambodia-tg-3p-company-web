<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-08 13:06:28
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\OnlineWithdrawalAccountManagement\index.vue
-->
<script lang="tsx" setup>
    import { postonlineWithdrawalAccountManagement, postupdateFinanciaOfflineDisbursement } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace, NSwitch, NButton } from 'naive-ui';
    import { unbind } from './components';
    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const statusList = [
        { value: '', label: t('全部') },
        { value: '1', label: t('启用中') },
        { value: '0', label: t('禁用中') },
    ];

    const protocolList = [
        { label: '全部', value: '' },
        { label: 'TRC20', value: 'TRC20' },
        { label: 'OMNI', value: 'OMNI' },
        { label: 'ERC20', value: 'ERC20' },
    ];
    const accountTypeList = [
        { label: '全部', value: '' },
        { label: 'Cash withdraw from bank', value: '1' },
        { label: 'Virtual coin', value: '2' },
        { label: 'Huione pay', value: '3 ' },
        { label: ' Principle deposit withdrawal', value: '4' },
    ];

    const params = ref<Request_API.OnlineWithdrawalAccountManagementParams>({
        pageNum: 1,
        pageSize: 20,
        address: '',
        protocol: '',
        latestOperator: '',
        agentName: '',
        accountType: '',
        status: '',
    });

    const {
        tableLoading,
        handleReset,
        pagination,
        searchLoading,
        handleQuery,
        resetLoading,
        dataList,
        showModel,
        handleShowModal,
        curItemdetail,
        getData,
    } = useList<Request_API.OnlineWithdrawalAccountManagementParams, Request_API.OnlineWithdrawalAccountManagementRes>({
        params,
        queryMethod: postonlineWithdrawalAccountManagement,
    });
    const columns: DataTableColumns<Request_API.OnlineWithdrawalAccountManagementRes> = [
        {
            title: t('代理账号'),
            key: 'userName',
            align: 'center',
            fixed: 'left',
            width: 150,
        },
        {
            title: t('账号类型 '),
            key: 'accountType',
            align: 'center',
            width: 200,
            render(row: Request_API.OnlineWithdrawalAccountManagementRes) {
                switch (row.accountType) {
                    case '1':
                        return t('Cash withdraw from bank');
                    case '2':
                        return t('Virtual coin');
                    case '3':
                        return t('Huione pay');
                    case '4':
                        return t(' Principle deposit withdrawal');
                    default:
                        return '';
                }
            },
        },
        {
            title: t('别名'),
            key: 'bankAliasName',
            align: 'center',
            width: 150,
        },
        {
            title: t('虚拟币账号地址'),
            key: 'huionePayId',
            align: 'center',
            width: 300,
        },
        {
            title: t('协议'),
            key: 'protocol',
            align: 'center',
            width: 150,
        },
        {
            title: t('账号新增时间'),
            key: 'createdTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('最近操作人'),
            key: 'updatedBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('最近操作时间'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('账号状态'),
            key: 'status',
            align: 'center',
            width: 150,
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.status} loading={row.loading} onUpdateValue={async () => handleStatus(row)}>
                            {{ checked: () => t('启用中'), unchecked: () => t('禁用中') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('操作'),
            fixed: 'right',
            key: 'bindingStatus',
            align: 'center',
            width: 100,
            render(row) {
                return row.bindingStatus ? (
                    <NSpace justify="center">
                        <IconButton
                            text={t('解绑')}
                            icon="ant-design:disconnect-outlined"
                            type="info"
                            onClick={() => {
                                handleShowModal(row);
                            }}
                            auth={'unbind'}
                        />
                    </NSpace>
                ) : null;
            },
        },
    ];
    const handleStatus = async (rowData: Request_API.OnlineWithdrawalAccountManagementRes) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }

        rowData.loading = true;
        try {
            await postupdateFinanciaOfflineDisbursement({ params: { id: Number(rowData.id), status: Number(!rowData.status) } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.status = Number(!rowData.status);
        } finally {
            rowData.loading = false;
        }
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('地址')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.address" :placeholder="$t('请输入地址')" />
            </n-form-item>
            <n-form-item :label="$t('协议')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择协议')" v-model:value="params.protocol" :options="protocolList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('最近操作人')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.latestOperator" :placeholder="$t('请输入最近操作人')" />
            </n-form-item>
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentName" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
        </n-space>
        <n-space inline class="mb-10">
            <n-form-item :label="$t('账号类型')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择账号类型')" v-model:value="params.accountType" :options="accountTypeList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('账号状态')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择账号类型')" v-model:value="params.status" :options="statusList" class="w-160" />
            </n-form-item>

            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <unbind v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
