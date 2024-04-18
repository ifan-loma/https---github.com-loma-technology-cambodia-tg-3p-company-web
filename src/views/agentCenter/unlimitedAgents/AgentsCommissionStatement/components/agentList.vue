<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NTag } from 'naive-ui';

    import { IconButton } from '@/components/custom/index';
    interface Props {
        checkedrowkeys: number[];
        tableLoading: any;
        data: any;
        pagination: any;
        rowKey: any;
    }
    const { t } = useI18n();
    interface Emits {
        (e: 'handleSubordinateList', val: Request_API.AgentCommissionsRes): void;
        (e: 'handleOperation', id: number, operationCode: number, content: string): void;
        (e: 'handleReleaseOperation', rowData: Request_API.AgentCommissionsRes, operationCode: number): void;
        (e: 'handleClearOperation', rowData: Request_API.AgentCommissionsRes, operationCode: number): void;
        (e: 'handleCheck', val: number[]): void;
    }

    const handleCheckedrowkeys = (values: number[]) => {
        emit('handleCheck', values);
    };

    withDefaults(defineProps<Props>(), {
        tableLoading: false,
        data: [],
        pagination: 0,
    });

    const emit = defineEmits<Emits>();

    const columns: DataTableColumns<Request_API.AgentCommissionsRes> = [
        {
            type: 'selection',
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('订单号'),
            key: 'orderNo',
            width: 200,
            align: 'center',
        },
        {
            title: t('代理账号'),
            key: 'agentAccount',
            width: 200,
            align: 'center',
            render(rowData: any) {
                const handleClick = (): void => {
                    if (rowData.directAgent) {
                        emit('handleSubordinateList', rowData);
                    }
                };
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
            width: 200,
            align: 'center',
        },
        {
            title: t('活跃会员数'),
            key: 'activeMember',
            align: 'center',
            width: 200,
            sorter: (row1, row2) => row1.activeMember - row2.activeMember,
        },
        {
            title: t('会员输赢'),
            key: 'memberWinning',
            align: 'center',
            width: 200,
            sorter: (row1, row2) => row1.memberWinning - row2.memberWinning,
        },
        {
            title: t('发放福利'),
            key: 'providingBenefit',
            align: 'center',
            width: 200,
            sorter: (row1, row2) => row1.providingBenefit - row2.providingBenefit,
        },
        {
            title: t('充值成功金额'),
            key: 'topUpSucAmount',
            align: 'center',
            width: 200,
            sorter: (row1, row2) => row1.topUpSucAmount - row2.topUpSucAmount,
        },
        {
            title: t('提现成功金额'),
            key: 'withdrawalSucAmount',
            align: 'center',
            width: 200,
            sorter: (row1, row2) => row1.withdrawalSucAmount - row2.withdrawalSucAmount,
        },
        {
            title: t('代理实际盈亏'),
            key: 'actualProfit',
            align: 'center',
            width: 200,
            sorter: (row1, row2) => row1.actualProfit - row2.actualProfit,
            render(row: Request_API.AgentCommissionsRes) {
                return <span style={{ color: row.actualProfit > 0 ? 'green' : '#ef2c2c' }}>{row.actualProfit}</span>;
            },
        },
        {
            title: t('佣金比例'),
            key: 'commissionRate',
            width: 200,
            align: 'center',
        },
        {
            title: t('佣金'),
            key: 'commissionAmount',
            width: 200,
            align: 'center',
        },
        {
            title: t('押金本金'),
            key: 'depositAmount',
            align: 'center',
            width: 200,
            sorter: (row1, row2) => row1.depositAmount - row2.depositAmount,
        },
        {
            title: t('状态'),
            key: 'status',
            width: 200,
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
                return (
                    <NTag round type={type}>
                        {text}
                    </NTag>
                );
            },
        },
        {
            title: t('发放时间'),
            key: 'approvalTime',
            width: 200,
            align: 'center',
        },

        {
            title: t('操作'),
            key: 'id',
            align: 'center',
            fixed: 'right',
            width: 150,
            render(rowData) {
                return (
                    <NSpace justify="center">
                        {rowData.operation.map((item, index) => {
                            let icon, text, type, fn, auth;
                            switch (item) {
                                case 1: {
                                    icon = 'ant-design:minus-circle-outlined';
                                    text = '已扣回';
                                    type = 'error';
                                    auth = 'decrease';
                                    fn = () => emit('handleOperation', rowData.id, 1, '确认扣回佣金？');
                                    break;
                                }
                                case 2: {
                                    icon = 'ant-design:close-circle-outlined';
                                    text = '已取消';
                                    type = 'warning';
                                    auth = 'cancel';
                                    fn = () => emit('handleOperation', rowData.id, 2, '确认取消佣金发放?');
                                    break;
                                }
                                case 3: {
                                    icon = 'ant-design:carry-out-outlined';
                                    text = '已发放';
                                    type = 'info';
                                    auth = 'release';
                                    fn = () => emit('handleReleaseOperation', rowData, 3);
                                    break;
                                }
                                case 4: {
                                    icon = 'ant-design:clear-outlined';
                                    text = '已欠款清零';
                                    type = 'success';
                                    auth = 'clear';
                                    fn = () => emit('handleClearOperation', rowData, 4);
                                    break;
                                }
                            }
                            return <IconButton key={index} text={t(text)} icon={icon} type={type} auth={auth} onClick={fn} />;
                        })}
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CustomdataTable
        :pagination="pagination"
        :loading="tableLoading"
        :columns="columns"
        :data="data"
        :checked-row-keys="checkedrowkeys"
        @update:checked-row-keys="handleCheckedrowkeys"
        :rowKey="rowKey" />
</template>

<style lang="scss" scoped></style>
