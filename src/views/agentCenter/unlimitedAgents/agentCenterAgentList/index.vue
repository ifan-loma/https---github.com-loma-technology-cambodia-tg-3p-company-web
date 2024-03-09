<!--
 * @Author: your name
 * @Date: 2024-03-06 10:32:52
 * @LastEditors: your name
 * @LastEditTime: 2024-03-09 14:44:36
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\index.vue
-->
<script lang="tsx" setup>
    import { addAgent, adjustSuperiors, commissionRate, commissionRateCap, margin, resetPassword, treeTable } from './components';

    import { postOperationLogs } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';

    const { t } = useI18n();
    const params = ref<Request_API.operationLogParams>({
        pageNum: 1,
        pageSize: 20,
        userId: '',
        operationStartDate: '',
        operationEndDate: '',
    });

    const {
        range,
        handleupdateRange,
        tableLoading,
        handleReset,
        pagination,
        searchLoading,
        handleQuery,
        resetLoading,
        exportLoading,
        handleExporttable,
    } = useList<Request_API.operationLogParams, Request_API.operationLogResult>({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const dataList = ref([
        {
            operationPageName: '34324',
            operationType: '23423',
            status: true,
        },
    ]);

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('代理账号'),
                key: 'key',
                align: 'center',
            },
            {
                title: t('上级 '),
                key: 'operationType',
                align: 'center',
            },
            {
                title: t('代理层级'),
                key: 'operationDescription',
                align: 'center',
            },
            {
                title: t('已交保证金'),
                key: 'operated',
                align: 'center',
                sortOrder: false,
                sorter: 'default',
            },
            {
                title: t('佣金比例'),
                key: 'operationTime',
                align: 'center',
            },
            {
                title: t('额度'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('团队人数'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('直属会员'),
                key: 'status',
                align: 'center',
            },
            {
                title: t('直属代理'),
                key: 'status',
                align: 'center',
            },
            {
                title: t('注册时间'),
                key: 'status',
                align: 'center',
            },
            {
                title: t('创建人'),
                key: 'status',
                align: 'center',
            },
            {
                title: t('创建时间'),
                key: 'status',
                align: 'center',
            },
            {
                title: t('操作'),
                fixed: 'right',
                key: 'status',
                align: 'center',
                width: '200px',
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('调整上级')}
                                icon="ant-design:setting-outlined"
                                type="success"
                                onClick={() => adjustSuperiorsHandle(rowData)}
                            />
                            <IconButton text={t('调整保证金')} icon="ant-design:setting-outlined" type="info" onClick={() => adjustMargin(rowData)} />
                            <IconButton
                                text={t('调整佣金比例')}
                                icon="ant-design:setting-outlined"
                                type="warning"
                                onClick={() => adjustCommissionRatio(rowData)}
                            />
                            <IconButton
                                text={t('重置密码')}
                                icon="ant-design:reload-outlined"
                                type="warning"
                                onClick={() => resetPasswordHandle(rowData)}
                            />
                        </NSpace>
                    );
                },
            },
        ];
    };

    const columns = createColumns();

    const adjustSuperiorsShow = ref(false);
    const username = ref('123');
    /**
     * @description: 调整上级
     * @return {*}
     */
    const adjustSuperiorsHandle = (rowData: any): any => {
        console.log(rowData);
        adjustSuperiorsShow.value = true;
    };

    const marginShow = ref(false);
    /**
     * @description: 调整保证金
     * @return {*}
     */
    const adjustMargin = (rowData: any) => {
        marginShow.value = true;
        console.log(rowData);
    };

    const commissionRateShow = ref(false);

    /**
     * @description: 调整佣金比例
     * @return {*}
     */
    const adjustCommissionRatio = (rowData: any) => {
        commissionRateShow.value = true;
        console.log(rowData);
    };

    const resetPasswordShow = ref(false);

    /**
     * @description: 重置密码
     * @return {*}
     */
    const resetPasswordHandle = (rowData: any) => {
        resetPasswordShow.value = true;
        console.log(rowData);
    };

    /**
     * @description: 新增总代
     * @return {*}
     */
    const AddAgentShow = ref(false);
    const addAgentHandle = () => {
        AddAgentShow.value = true;
    };

    /**
     * @description: 默认佣金比例上限设置
     * @return {*}
     */
    const commissionRateCapShow = ref(false);
    const commissionRateCapHandle = () => {
        commissionRateCapShow.value = true;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-layout has-sider>
            <n-split direction="horizontal" :default-size="0.2">
                <template #1>
                    <treeTable />
                </template>
                <template #2>
                    <div class="cus-scroll-y wh-full pl-15 flex-col">
                        <n-space inline class="mb-10">
                            <n-form-item :label="$t('注册时间')" label-placement="left" :show-feedback="false">
                                <n-date-picker
                                    v-model:value="range"
                                    type="daterange"
                                    :start-placeholder="$t('开始日期')"
                                    :end-placeholder="$t('结束日期')"
                                    @update:formatted-value="handleupdateRange" />
                            </n-form-item>

                            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                                <n-input v-model:value="params.userId" :placeholder="$t('请输入代理账号')" />
                            </n-form-item>
                            <n-form-item :label="$t('创建人')" label-placement="left" :show-feedback="false">
                                <n-input v-model:value="params.userId" :placeholder="$t('请输入订单号')" />
                            </n-form-item>
                            <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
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
                            <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('线上提款账号.xlsx'))">
                                <template #icon>
                                    <TheIcon icon="ant-design:export-outlined" />
                                </template>
                                {{ $t('导出') }}
                            </n-button>
                        </n-space>
                        <n-space class="mb-10" inline>
                            <n-button type="info" @click="addAgentHandle">
                                <template #icon>
                                    <TheIcon icon="ant-design:plus-outlined" />
                                </template>
                                {{ $t('新增总代') }}
                            </n-button>
                            <n-button type="info" @click="commissionRateCapHandle">
                                <template #icon>
                                    <TheIcon icon="ant-design:setting-outlined" />
                                </template>
                                {{ $t('默认佣金比例上限设置') }}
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
                    </div>
                </template>
            </n-split>
        </n-layout>

        <adjustSuperiors v-model:show="adjustSuperiorsShow" :username="username" />
        <margin v-model:show="marginShow" />
        <commissionRate v-model:show="commissionRateShow" />
        <resetPassword v-model:show="resetPasswordShow" />
        <addAgent v-model:show="AddAgentShow" />
        <commissionRateCap v-model:show="commissionRateCapShow" />
    </CommonPage>
</template>
