<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-07 18:20:28
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentAudit\index.vue
-->
<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace } from 'naive-ui';
    import { audit } from './components';

    const { t } = useI18n();

    const params = ref<Request_API.operationLogParams>({
        pageNum: 1,
        pageSize: 20,
        userId: '',
        operationStartDate: '',
        operationEndDate: '',
    });

    const { range, tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading, handleupdateRange } = useList<
        Request_API.operationLogParams,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const dataList = ref([
        {
            operationPageName: '34324',
            operationType: '23423',
        },
    ]);

    const createColumns = ({ review }: { review: (rowData: any) => void }): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('订单号'),
                key: 'operationPageName',
                align: 'center',
            },
            {
                title: t('代理账号 '),
                key: 'operationType',
                align: 'center',
            },
            {
                title: t('层级'),
                key: 'operationDescription',
                align: 'center',
            },
            {
                title: t('已交押金'),
                key: 'operated',
                align: 'center',
            },
            {
                title: t('社交账号类型'),
                key: 'operationTime',
                align: 'center',
            },
            {
                title: t('社交账号'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('申请时间'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('状态'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('审核人'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('审核时间'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('备注'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('操作'),
                fixed: 'right',
                key: 'operationBefore',
                align: 'center',
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <IconButton text={t('审核')} icon="ant-design:profile" type="warning" onClick={() => review(rowData)} />
                        </NSpace>
                    );
                },
            },
        ];
    };
    const columns = createColumns({
        review(rowData: any) {
            auditShow.value = true;
            console.log(rowData);
        },
    });

    const status = ref(0);
    const statusList = [
        {
            label: t('全部'),
            value: 0,
        },
        {
            label: t('待审核'),
            value: 1,
        },
        {
            label: t('审核通过'),
            value: 2,
        },
        {
            label: t('审核拒绝'),
            value: 3,
        },
    ];

    const auditShow = ref(false);
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.userId" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="status" :options="statusList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('申请时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />

        <audit v-model:show="auditShow" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
