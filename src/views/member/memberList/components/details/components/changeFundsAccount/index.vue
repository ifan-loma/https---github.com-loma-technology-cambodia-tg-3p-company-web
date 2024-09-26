<script setup lang="tsx">
    import { queryAmountChangeTypeList, queryMemberFundAccountDetails } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberId: props.curItemdetail.memberId,
        changeTypeCode: '', //账变类型 Change Type
        orderNo: '', //订单号 Order Number
        startTime: '', //开始时间
        endTime: '', //	结束时间
    });

    const { dataList, tableLoading, pagination, handleQuery, handleReset, searchLoading, resetLoading, range, handleupdateRange } = useList({
        params,
        queryMethod: queryMemberFundAccountDetails,
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns = [
        {
            title: t('order_number'),
            key: 'orderNo',
            align: 'center',
            width: 220,
        },
        {
            title: t('transaction_type'),
            key: 'changeTypeName',
            align: 'center',
        },
        {
            title: t('change_amount'),
            key: 'amount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.amount > 0 ? 'success' : row.amount < 0 ? 'error' : ''}>
                        {{
                            default: () => row.amount,
                            icon: () => (
                                <TheIcon
                                    icon={row.amount > 0 ? 'ant-design:arrow-up-outlined' : row.amount < 0 ? 'ant-design:arrow-down-outlined' : ''}
                                />
                            ),
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('amount_before_change'),
            key: 'beforeAmount',
            align: 'center',
        },
        {
            title: t('amount_after_change'),
            key: 'afterAmount',
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
        },
        {
            title: t('remark'),
            key: 'remark',
            align: 'center',
        },
    ];

    const typeList = ref<any[]>([]);
    const getAmountChangeTypeList = async () => {
        typeList.value = [];
        try {
            const { datas } = await queryAmountChangeTypeList();
            Object.keys(datas).forEach(key => {
                typeList.value.push({
                    label: t(datas[key]),
                    value: key,
                });
            });
            typeList.value.unshift({
                label: t('all'),
                value: '',
            });
        } catch (err) {
            console.error(err);
        }
    };
    onMounted(() => {
        getAmountChangeTypeList();
    });
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space vertical class="mb-15">
            <n-space inline>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('order_number')">
                    <CustomInput v-model:value="params.orderNo" :placeholder="$t('order_number')" class="w-160!" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('account_change')">
                    <n-select v-model:value="params.changeTypeCode" filterable :options="typeList" class="w-160!" />
                </n-form-item>
                <n-form-item :label="$t('change_time')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('start_date')"
                        :end-placeholder="$t('end_date')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-button class="mr-2" type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('query') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" class="h-90%" :data="dataList" :pagination="pagination" />
    </CommonPage>
</template>
