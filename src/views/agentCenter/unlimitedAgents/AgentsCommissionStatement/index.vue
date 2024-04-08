<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag, DialogReactive } from 'naive-ui';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { IconButton } from '@/components/custom/index';
    import { release, clear } from './components';
    import {
        postagentCommissionsStatement,
        putbatchReleaseCommission,
        putcommissionOperation,
        getexportExcelAgentComission,
        postagentSubordinateCommissions,
    } from '@/api';

    const { t } = useI18n();

    const params = ref<Request_API.AgentCommissionsParams>({
        agentAccount: '',
        startDate: getToday().startDate,
        endDate: getToday().endDate,
        pageNum: 1,
        pageSize: 20,
    });
    const dataType = ref('today');
    const showClearModel = ref(false);
    const {
        curItemdetail,
        showModel,
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        exportLoading,
        getData,
        handleQuery,
        handleupdateRange,
        handleReset,
        rowKey,
        Export,
    } = useList<Request_API.AgentCommissionsParams, Request_API.AgentCommissionsParams>({
        params,
        queryMethod: postagentCommissionsStatement,
        exportMethod: getexportExcelAgentComission,
        rangeOptions: ['startDate', 'endDate'],
    });

    const checkedrowkeys = ref<Array<number>>([]);
    const subordinateList = ref<Array<Request_API.AgentCommissionsRes>>([]);
    const showNextTitle = ref<Array<{ agentId: number; agentAccount: string }>>([]);

    const _postagentSubordinateCommissions = async (agentId: number) => {
        tableLoading.value = true;
        const { datas } = await postagentSubordinateCommissions({ params: { agentId: agentId } });
        subordinateList.value = datas.data;
        tableLoading.value = false;
    };

    const handleSubordinateList = (rowData: Request_API.AgentCommissionsRes) => {
        _postagentSubordinateCommissions(rowData.agentId);
        showNextTitle.value.push({ agentId: rowData.agentId, agentAccount: rowData.agentAccount });
    };
    const handlePrevious = async (rowData: any) => {
        console.log('showNextTitle', showNextTitle.value);
        console.log('rowData', rowData);
        showNextTitle.value.pop();
        if (showNextTitle.value.length) {
            _postagentSubordinateCommissions(rowData.agentId);
        }
    };

    const columns: DataTableColumns<Request_API.AgentCommissionsRes> = [
        {
            type: 'selection',
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('订单号'),
            key: 'orderNo',
            width: 100,
            align: 'center',
        },
        {
            title: t('代理账号'),
            key: 'agentAccount',
            width: 100,
            align: 'center',
            render(rowData: any) {
                const handleClick = rowData.directAgent ? handleSubordinateList.bind(null, rowData) : () => void 0;
                return (
                    <n-button quaternary type="info" onClick={handleClick} disabled={!rowData.directAgent} text>
                        {rowData.agentAccount}
                    </n-button>
                );
            },
        },
        {
            title: t('月份'),
            key: 'months',
            width: 100,
            align: 'center',
        },
        {
            title: t('应发放日期'),
            key: 'releaseDate',
            width: 100,
            align: 'center',
        },
        {
            title: t('活跃会员数'),
            key: 'activeMember',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.activeMember - row2.activeMember,
        },
        {
            title: t('会员输赢'),
            key: 'memberWinning',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.memberWinning - row2.memberWinning,
        },
        {
            title: t('发放福利'),
            key: 'providingBenefit',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.providingBenefit - row2.providingBenefit,
        },
        {
            title: t('充值成功金额'),
            key: 'topUpSucAmount',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.topUpSucAmount - row2.topUpSucAmount,
        },
        {
            title: t('提现成功金额'),
            key: 'withdrawalSucAmount',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.withdrawalSucAmount - row2.withdrawalSucAmount,
        },
        {
            title: t('代理实际盈亏'),
            key: 'actualProfit',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.actualProfit - row2.actualProfit,
            render(row: Request_API.AgentCommissionsRes) {
                return <span style={{ color: row.actualProfit > 0 ? 'green' : '#ef2c2c' }}>{row.actualProfit}</span>;
            },
        },
        {
            title: t('佣金比例'),
            key: 'commissionRate',
            width: 100,
            align: 'center',
        },
        {
            title: t('佣金'),
            key: 'commissionAmount',
            width: 100,
            align: 'center',
        },
        {
            title: t('押金本金'),
            key: 'depositAmount',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.depositAmount - row2.depositAmount,
        },
        {
            title: t('状态'),
            key: 'status',
            width: 100,
            align: 'center',
            render(rowData) {
                let type, text;
                switch (rowData.status) {
                    case '0': {
                        text = t('未发放');
                        type = 'error';
                        break;
                    }
                    case '1': {
                        text = t('已扣回');
                        type = 'error';
                        break;
                    }
                    case '2': {
                        text = t('已取消');
                        type = 'warning';
                        break;
                    }
                    case '3': {
                        text = t('已发放');
                        type = 'info';
                        break;
                    }
                    case '4': {
                        text = t('已欠款清零');
                        type = 'success';
                        break;
                    }
                }
                return <NTag type={type}>{text}</NTag>;
            },
        },
        {
            title: t('发放时间'),
            key: 'approvalTime',
            width: 100,
            align: 'center',
        },

        {
            title: t('操作'),
            key: 'id',
            align: 'center',
            fixed: 'right',
            width: 150,
            render(rowData) {
                // if (!rowData.directAgent || !rowData.operation) {
                //     return null;
                // }

                return (
                    <NSpace justify="center">
                        {rowData.operation.map((item, index) => {
                            let icon, text, type, fn;
                            switch (item) {
                                case 1: {
                                    icon = 'ant-design:minus-circle-outlined';
                                    text = '已扣回';
                                    type = 'error';
                                    fn = () => handleOperation(rowData.id, 1, '确认扣回佣金？');
                                    break;
                                }
                                case 2: {
                                    icon = 'ant-design:close-circle-outlined';
                                    text = '已取消';
                                    type = 'warning';
                                    fn = () => handleOperation(rowData.id, 2, '确认取消佣金发放?');
                                    break;
                                }
                                case 3: {
                                    icon = 'ant-design:carry-out-outlined';
                                    text = '已发放';
                                    type = 'info';
                                    fn = () => handleReleaseOperation(rowData, 3);
                                    break;
                                }
                                case 4: {
                                    icon = 'ant-design:clear-outlined';
                                    text = '已欠款清零';
                                    type = 'success';
                                    fn = () => handleClearOperation(rowData, 4);
                                    break;
                                }
                            }

                            return <IconButton key={index} text={t(text)} icon={icon} type={type} onClick={fn} />;
                        })}
                    </NSpace>
                );
            },
        },
    ];
    const columnsSubordinate: DataTableColumns<Request_API.AgentCommissionsRes> = [
        {
            type: 'selection',
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('订单号'),
            key: 'orderNo',
            width: 100,
            align: 'center',
        },
        {
            title: t('代理账号'),
            key: 'agentAccount',
            width: 100,
            align: 'center',
            render(rowData: any) {
                const handleClick = rowData.directAgent ? handleSubordinateList.bind(null, rowData) : () => void 0;
                return (
                    <n-button quaternary type="info" onClick={handleClick} disabled={!rowData.directAgent} text>
                        {rowData.agentAccount}
                    </n-button>
                );
            },
        },
        {
            title: t('上级代理'),
            key: 'superiors',
            width: 100,
            align: 'center',
        },
        {
            title: t('月份'),
            key: 'months',
            width: 100,
            align: 'center',
        },
        {
            title: t('应发放日期'),
            key: 'releaseDate',
            width: 100,
            align: 'center',
        },
        {
            title: t('活跃会员数'),
            key: 'activeMember',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.activeMember - row2.activeMember,
        },
        {
            title: t('会员输赢'),
            key: 'memberWinning',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.memberWinning - row2.memberWinning,
        },
        {
            title: t('发放福利'),
            key: 'providingBenefit',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.providingBenefit - row2.providingBenefit,
        },
        {
            title: t('充值成功金额'),
            key: 'topUpSucAmount',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.topUpSucAmount - row2.topUpSucAmount,
        },
        {
            title: t('提现成功金额'),
            key: 'withdrawalSucAmount',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.withdrawalSucAmount - row2.withdrawalSucAmount,
        },
        {
            title: t('代理实际盈亏'),
            key: 'actualProfit',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.actualProfit - row2.actualProfit,
            render(row: Request_API.AgentCommissionsRes) {
                return <span style={{ color: row.actualProfit > 0 ? 'green' : '#ef2c2c' }}>{row.actualProfit}</span>;
            },
        },
        {
            title: t('佣金比例'),
            key: 'commissionRate',
            width: 100,
            align: 'center',
        },
        {
            title: t('佣金'),
            key: 'commissionAmount',
            width: 100,
            align: 'center',
        },
        {
            title: t('押金本金'),
            key: 'depositAmount',
            align: 'center',
            width: 100,
            sorter: (row1, row2) => row1.depositAmount - row2.depositAmount,
        },
        {
            title: t('状态'),
            key: 'status',
            width: 100,
            align: 'center',
            render(rowData) {
                let type, text;
                switch (rowData.status) {
                    case '0': {
                        text = t('未发放');
                        type = 'error';
                        break;
                    }
                    case '1': {
                        text = t('已扣回');
                        type = 'error';
                        break;
                    }
                    case '2': {
                        text = t('已取消');
                        type = 'warning';
                        break;
                    }
                    case '3': {
                        text = t('已发放');
                        type = 'info';
                        break;
                    }
                    case '4': {
                        text = t('已欠款清零');
                        type = 'success';
                        break;
                    }
                }
                return <NTag type={type}>{text}</NTag>;
            },
        },
        {
            title: t('发放时间'),
            key: 'approvalTime',
            width: 100,
            align: 'center',
        },
    ];

    const handleReleaseOperation = (rowData: any, operationCode: number) => {
        const data = { commissionAmount: rowData.commissionAmount, operationCode: operationCode, id: rowData.id };

        curItemdetail.value = data as any;
        showModel.value = true;
    };
    const handleClearOperation = (rowData: any, operationCode: number) => {
        const data = { operationCode: operationCode, id: rowData.id, commissionAmount: rowData.commissionAmount, agentAccount: rowData.agentAccount };
        curItemdetail.value = data as any;
        showClearModel.value = true;
    };
    const handleOperation = (id: number, operationCode: number, content: string) => {
        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: t(content),
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await putcommissionOperation({ params: { id: id, operationCode: operationCode } });
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    getData();
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };
    const _handleReset = () => {
        handleReset;
        initRange();
        dataType.value = 'today';
    };

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    initRange();

    //批量发放
    const issueInBatchesHandle = async () => {
        if (!checkedrowkeys.value.length) {
            window.$message?.error(t('请选择要操作的数据'), { duration: 1000 });
            return;
        } else {
            const res = await putbatchReleaseCommission({ params: { ids: checkedrowkeys.value } });
            window.$message?.success(t(res.message), { duration: 1000 });
        }
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:vlaue="params.agentAccount" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('账变时间')" label-placement="left" :show-feedback="false">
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
            <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="issueInBatchesHandle">
                <template #icon>
                    <TheIcon icon="ant-design:delivered-procedure-outlined" :size="16" />
                </template>
                {{ $t('批量发放') }}
            </n-button>
            <n-button :loading="exportLoading" @click="Export">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('导出') }}
            </n-button>
        </n-space>
        <template v-if="showNextTitle.length">
            <n-space inline class="my-10">
                <n-breadcrumb separator=">">
                    <n-breadcrumb-item v-for="(item, index) in showNextTitle" :key="index" @click="handlePrevious">
                        {{ item.agentAccount }}
                    </n-breadcrumb-item>
                    <n-breadcrumb-item>{{ showNextTitle[showNextTitle.length - 1].agentAccount }}</n-breadcrumb-item>
                </n-breadcrumb>
            </n-space>
        </template>
        <template v-if="showNextTitle.length">
            <CustomdataTable
                fixedWidth
                v-model:checked-row-keys="checkedrowkeys"
                :rowKey="rowKey"
                :pagination="pagination"
                :single-line="false"
                :loading="tableLoading"
                :columns="columnsSubordinate"
                :remote="true"
                :data="subordinateList" />
        </template>
        <template v-else>
            <CustomdataTable
                fixedWidth
                v-model:checked-row-keys="checkedrowkeys"
                :rowKey="rowKey"
                :pagination="pagination"
                :single-line="false"
                :loading="tableLoading"
                :columns="columns"
                :remote="true"
                :data="dataList" />
        </template>
    </CommonPage>
    <release v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    <clear v-model:show="showClearModel" :curItemdetail="curItemdetail" @getData="getData" />
</template>

<style lang="scss" scoped></style>
