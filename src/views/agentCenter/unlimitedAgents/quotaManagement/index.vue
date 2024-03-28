<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-07 18:51:44
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\quotaManagement\index.vue
-->
<script lang="tsx" setup>
    import { postgetAllQuota } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace } from 'naive-ui';
    import editReset from './components/editReset.vue';
    const { t } = useI18n();

    const params = ref<Request_API.GetAllQuotaParams>({
        pageSize: 20,
        pageNum: 1,
        agentAccountName: '',
        applicationPeriodFrom: '',
        applicationPeriodTo: '',
    });
    const type = ref('');
    const {
        curItemdetail,
        getData,
        dataList,
        showModel,
        handleShowModal,
        range,
        tableLoading,
        handleReset,
        pagination,
        searchLoading,
        handleQuery,
        resetLoading,
        handleupdateRange,
    } = useList<Request_API.GetAllQuotaParams, Request_API.GetAllQuotaRes>({
        params,
        queryMethod: postgetAllQuota,
        rangeOptions: ['applicationPeriodFrom', 'applicationPeriodTo'],
    });

    const columns: DataTableColumns<Request_API.GetAllQuotaRes> = [
        {
            title: t('代理账号'),
            key: 'agentAccName',
            align: 'center',
        },
        {
            title: t('层级 '),
            key: 'agentLevel',
            align: 'center',
            render(row: Request_API.GetAllQuotaRes) {
                switch (row.agentLevel) {
                    case 0:
                        return t('genearal agent');
                    case 1:
                        return t('regional agent');
                    case 2:
                        return t('basic agenty');
                    case 3:
                        return t('agent');

                    default:
                        return '-';
                }
            },
        },
        {
            title: t('代理上级账号'),
            key: 'parentAgentId',
            align: 'center',
        },
        {
            title: t('押金本金'),
            key: 'depositAmount',
            align: 'center',
        },
        {
            title: t('佣金比例'),
            key: 'commissionRatio',
            align: 'center',
            render(rowData: any) {
                return rowData.commissionRatio + '%';
            },
        },
        {
            title: t('剩余押金额度'),
            key: 'remainingAmount',
            align: 'center',
        },
        {
            title: t('押金额度预警比例'),
            key: 'depositAmountWarningRatio',
            align: 'center',
            render(rowData: any) {
                return rowData.depositAmountWarningRatio + '%';
            },
        },
        {
            title: t('状态'),
            key: 'state',
            align: 'center',
            render(rowData: any) {
                return rowData.state;
            },
        },
        {
            title: t('操作人'),
            key: 'createdBy',
            align: 'center',
        },
        {
            title: t('最近操作时间'),
            key: 'updatedTime',
            align: 'center',
        },
        {
            title: t('备注'),
            key: 'remarks',
            align: 'center',
        },
        {
            title: t('操作'),
            fixed: 'right',
            key: 'id',
            align: 'center',
            render(rowData: any) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('编辑押金额度预警比例')}
                            icon="ant-design:percentage-outlined"
                            type="info"
                            onClick={() => {
                                handleShowModal(rowData);
                                type.value = 'editWarningAmount';
                            }}
                        />
                        <IconButton
                            text={t('编辑押金本金')}
                            icon="ant-design:money-collect-outlined"
                            type="success"
                            onClick={() => {
                                handleShowModal(rowData);
                                type.value = 'editDepositAmount';
                            }}
                        />
                        <IconButton
                            text={t('重置押金额度')}
                            icon="ant-design:reload-outlined"
                            type="warning"
                            onClick={() => {
                                handleShowModal(rowData);
                                type.value = 'reset';
                            }}
                        />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentAccountName" :placeholder="$t('请输入代理账号')" />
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
    </CommonPage>
    <editReset v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" :type="type" />
</template>

<style lang="scss" scoped></style>
