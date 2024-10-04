<script lang="tsx" setup>
    import { queryRenrendai } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, DataTableCreateSummary } from 'naive-ui';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberName: '',
    });

    const { tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading, dataList, total } = useList({
        params,
        queryMethod: queryRenrendai,
        totalKey: 'agencyBetTotalVo',
        isInit: false,
    });

    const createColumns = (): DataTableColumns<any> => {
        return [
            {
                title: t('member_account'),
                key: 'memberAccountNumber',
                align: 'center',
                fixed: 'left',
            },
            {
                title: t('level_'),
                key: 'level',
                align: 'center',
            },
            {
                title: t('superior_agent_account'),
                key: 'recommender',
                align: 'center',
            },
            {
                title: t('number_of_subordinate'),
                key: 'subCount',
                align: 'center',
            },
            {
                title: t('Direct_player_number'),
                key: 'directCount',
                align: 'center',
            },
            {
                title: t('Number_of_Affiliated_Players'),
                key: 'affiliatedCount',
                align: 'center',
            },
            {
                title: t('personal_valid'),
                key: 'personValidAmount',
                align: 'center',
            },
            {
                title: t('team_valid'),
                key: 'teamValidAmount',
                align: 'center',
            },
            {
                title: t('commission_contribution'),
                key: 'commissionAmount',
                align: 'center',
                fixed: 'right',
            },
        ];
    };

    const columns = createColumns();

    //总计
    const createSummary: DataTableCreateSummary = () => {
        return {
            memberAccountNumber: { value: h('span', { style: { fontWeight: 'bold', color: '#ed1324' } }, t('total_')) },
            personValidAmount: {
                value: h(
                    'span',
                    { style: { fontWeight: 'bold', color: Number(total.value?.totalBetAmount) > 0 ? '#ed1324' : '#008000' } },
                    total.value?.totalBetAmount ?? '-',
                ),
            },
            teamValidAmount: {
                value: h(
                    'span',
                    { style: { fontWeight: 'bold', color: Number(total.value?.totalTeamAmount) > 0 ? '#ed1324' : '#008000' } },
                    total.value?.totalTeamAmount ?? '-',
                ),
            },
            commissionAmount: {
                value: h(
                    'span',
                    { style: { fontWeight: 'bold', color: Number(total.value?.totalRebate) > 0 ? '#ed1324' : '#008000' } },
                    total.value?.totalRebate ?? '-',
                ),
            },
        };
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('member_account')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberName" :placeholder="$t('please_enter_the_member')" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable
            :pagination="pagination"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :summary="createSummary"
            summary-placement="bottom" />
    </CommonPage>
</template>
