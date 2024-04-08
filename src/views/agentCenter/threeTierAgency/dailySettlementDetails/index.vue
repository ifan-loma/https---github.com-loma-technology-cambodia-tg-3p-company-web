<!--
 * @Author: your name
 * @Date: 2024-03-16 17:23:41
 * @LastEditors: your name
 * @LastEditTime: 2024-04-05 18:35:45
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\threeTierAgency\dailySettlementDetails\index.vue
-->
<script lang="tsx" setup>
    import { queryDailySettlementDetails } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace } from 'naive-ui';
    import { useRoute } from 'vue-router';

    const { t } = useI18n();
    const { query } = useRoute();

    interface paramType {
        agentId: string;
        startDate: string;
        endDate: string;
    }

    interface resDataType {
        id: number;
        agentId: number;
        reportDate: string;
        agentAccName: string;
        agentLevel: number;
        parentAgentId: number;
        parentAgentAccName: string;
        childAgentCount: number;
        memberCount: number;
        validBetAmount: number;
        winLossAmount: number;
        newMemberCount: number;
        activeMemberCount: number;
        depositAmount: number;
        withdrawAmount: number;
        betAmount: number;
    }

    const params = ref<paramType>({
        agentId: query.agentId as string,
        startDate: '',
        endDate: '',
    });

    const { range, tableLoading, handleupdateRange, dataList, searchLoading, resetLoading, handleQuery, handleReset } = useList<
        paramType,
        resDataType
    >({
        params,
        queryMethod: queryDailySettlementDetails,
        rangeOptions: ['startDate', 'endDate'],
    });

    const createColumns = (): DataTableColumns<resDataType> => {
        return [
            {
                title: t('统计时段'),
                key: 'reportDate',
                align: 'center',
                fixed: 'left',
            },
            {
                title: t('团队新增玩家数'),
                key: 'newMemberCount',
                align: 'center',
            },
            {
                title: t('活跃玩家数'),
                key: 'activeMemberCount',
                align: 'center',
            },
            {
                title: t('团队充值'),
                key: 'depositAmount',
                align: 'center',
            },
            {
                title: t('团队提款'),
                key: 'withdrawAmount',
                align: 'center',
            },
            {
                title: t('团队业绩（流水）'),
                key: 'betAmount',
                align: 'center',
                fixed: 'right',
            },
        ];
    };
    const columns = createColumns();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('统计时段')" label-placement="left" :show-feedback="false">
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
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
