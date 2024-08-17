<script setup lang="tsx">
    import { queryMemberFundAccountDetails, queryAmountChangeTypeList } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberId: props.curItemdetail.memberId,
        type: '', //账变类型 Change Type
        orderNo: '', //订单号 Order Number
        startTime: '', //开始时间
        endTime: '', //	结束时间
    });

    const { dataList, tableLoading, pagination, handleQuery, handleReset, searchLoading, resetLoading, rang, handleupdateRange } = useList({
        params,
        queryMethod: queryMemberFundAccountDetails,
        rangeOptions: ['startTime', 'endTime'],
    });

    const TYPE = {
        1: t('充值'),
        2: t('提现'),
    };

    const typeOptions = ref([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('充值'),
            value: 1,
        },
        {
            label: t('提现'),
            value: 2,
        },
    ]);

    const columns: DataTableColumns = [
        {
            title: t('会员账号'),
            key: 'memberAccount',
            align: 'center',
        },
        {
            title: t('订单号'),
            key: 'orderNo',
            align: 'center',
        },
        {
            title: t('交易类型'),
            key: 'type',
            align: 'center',
            render(row) {
                return TYPE[row.type as string];
            },
        },
        {
            title: t('变动金额'),
            key: 'amount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.amount > 0 ? 'success' : 'error'}>
                        {{
                            default: () => row.amount,
                            icon: () => <TheIcon icon={row.amount > 0 ? 'ant-design:arrow-up-outlined' : 'ant-design:arrow-down-outlined'} />,
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('变动前金额'),
            key: 'amountBefore',
            align: 'center',
        },
        {
            title: t('变动后金额'),
            key: 'amountAfter',
            align: 'center',
        },
        {
            title: t('更新时间'),
            key: 'updateTime',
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
                label: t('全部'),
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
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('订单号')">
                    <CustomInput v-model:value="params.orderNo" :placeholder="$t('订单号')" class="w-160!" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('账变类型')">
                    <n-select v-model:value="params.type" filterable :options="typeList" class="w-160!" />
                </n-form-item>
                <n-form-item :label="$t('账变时间')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-button class="mr-2" type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" class="h-90%" :data="dataList" :pagination="pagination" />
    </CommonPage>
</template>
