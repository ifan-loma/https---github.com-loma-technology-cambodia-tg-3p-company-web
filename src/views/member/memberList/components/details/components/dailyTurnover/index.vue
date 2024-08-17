<!--
 * @Author: your name
 * @Date: 2024-03-29 17:10:54
 * @LastEditors: your name
 * @LastEditTime: 2024-04-13 15:23:31
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberListDetails\components\coinAddressList\index.vue
-->
<script setup lang="tsx">
    import { queryMemberDailyTurnovers } from '@/api';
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
        searchStartTime: '', //	统计时间-开始 yyyy-MM-dd HH:mm:ss
        searchEndTime: '', //统计时间-结束 yyyy-MM-dd HH:mm:ss
        dateType: '', //1 daily 今日, 2 yesterday 昨日, 3 this week 本周, 4 last week 上周, 5 this month 本月, 6 last month 上月
        timeZoneType: '', //1 CST 北京时间, 2 UTC 美东时间
        reportDateType: '', //Report Date Type By default is 0 if 1 for Yesterday, This week 2, Last week 3, This Month 4, Last Month 5
    });

    const { dataList, tableLoading, pagination, handleQuery, handleReset, searchLoading, resetLoading } = useList({
        params,
        queryMethod: queryMemberDailyTurnovers,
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
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space vertical class="mb-15">
            <n-space inline>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('订单号')">
                    <CustomInput v-model:value="params.orderNo" :placeholder="$t('订单号')" class="w-160!" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('账变类型')">
                    <n-select v-model:value="params.type" :options="typeOptions" class="w-160!" />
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
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
    </CommonPage>
</template>
