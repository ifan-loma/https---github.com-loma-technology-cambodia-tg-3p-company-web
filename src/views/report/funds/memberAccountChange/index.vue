<script setup lang="tsx">
    import { memberRechargeRecordsExcel, queryMemberAccountChangeReport, queryMemberAccountChangeType } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { DataTableColumns, NButton } from 'naive-ui';
    const { t } = useI18n();

    const params = ref({
        pageNum: 1, //Current page | 当前页
        pageSize: 20, //Quantity per page | 每页条数
        memberAccountNumber: '', //会员账号
        startTime: getToday().startDate, //开始时间
        endTime: getToday().endDate, //结束时间
        changeTypeCode: '', //账变类型
    });

    const {
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleReset,
        handleExporttable,
        dataList,
        exportLoading,
        range,
        getData,
        handleupdateRange,
    } = useList<any, any>({
        params,
        queryMethod: queryMemberAccountChangeReport,
        exportMethod: memberRechargeRecordsExcel,
        rangeOptions: ['startTime', 'endTime'],
    });

    const createColumns = (): DataTableColumns<any> => {
        return [
            {
                title: t('member_account'),
                key: 'memberAccountNumber',
                align: 'center',
                width: 160,
            },
            {
                title: t('order_number'),
                key: 'orderNo',
                align: 'center',
                width: 240,
            },
            {
                title: t('account_change'),
                key: 'changeTypeName',
                align: 'center',
                width: 160,
            },
            {
                title: t('transaction_amount'),
                key: 'amount',
                align: 'center',
                width: 160,
                render(row: any) {
                    return (
                        <NButton text type={row.amount > 0 ? 'success' : row.amount < 0 ? 'error' : ''}>
                            {{
                                default: () => row.amount,
                                icon: () => (
                                    <TheIcon
                                        icon={
                                            row.amount > 0 ? 'ant-design:arrow-up-outlined' : row.amount < 0 ? 'ant-design:arrow-down-outlined' : ''
                                        }
                                    />
                                ),
                            }}
                        </NButton>
                    );
                },
            },
            {
                title: t('amount_before_account'),
                key: 'beforeAmount',
                align: 'center',
                width: 160,
            },
            {
                title: t('amount_after_account'),
                key: 'afterAmount',
                align: 'center',
                width: 160,
            },
            {
                title: t('account_change_time'),
                key: 'updatedTime',
                align: 'center',
                width: 170,
            },
            {
                title: t('remarks'),
                key: 'remark',
                align: 'center',
                minWidth: 160,
            },
        ];
    };

    const columns = createColumns();

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.startTime = getToday().startDate;
        params.value.endTime = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.startTime = timeData[0];
        params.value.endTime = timeData[1];
        range.value = [];
        range.value[0] = timestampData[0];
        range.value[1] = timestampData[1];
        getData();
    };

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };

    //代理账变类型列表
    const amountChangeTypelist = ref<any[]>([]);
    const getAmountChangeType = async () => {
        const { datas } = await queryMemberAccountChangeType();
        Object.keys(datas).forEach(key => {
            amountChangeTypelist.value.push({
                label: datas[key],
                value: key,
            });
        });
        amountChangeTypelist.value.unshift({
            label: t('all'),
            value: '',
        });
    };

    //初始化默认今日
    onMounted(() => {
        getAmountChangeType();
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-form :model="params" class="mb-15">
            <n-space>
                <n-form-item :label="$t('member_account')" label-placement="left" :show-feedback="false">
                    <n-input v-model:value="params.memberAccountNumber" class="w-160!" />
                </n-form-item>
                <n-form-item :label="$t('account_change')" label-placement="left" :show-feedback="false">
                    <n-select v-model:value="params.changeTypeCode" :options="amountChangeTypelist" class="w-160" />
                </n-form-item>
                <n-form-item :label="$t('date')" path="date" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('start_date')"
                        :end-placeholder="$t('end_date')"
                        @update:formatted-value="_handleupdateRange" />
                </n-form-item>
                <n-button type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" :size="16" />
                    </template>
                    {{ $t('query') }}
                </n-button>
                <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" :size="16" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
            </n-space>
        </n-form>
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            <n-button type="primary" :loading="exportLoading" @click="handleExporttable($t('account_change_report'))">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('export') }}
            </n-button>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true"
            summary-placement="bottom" />
    </CommonPage>
</template>
