<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-30 18:13:46
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\agentList\index.vue
-->
<script lang="tsx" setup>
    import { TheIcon } from '@/components/custom/index';
    import { useList, useLoading } from '@/hooks';
    import { getToday, getYesterday } from '@/utils';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';

    const { t } = useI18n();

    interface paramsType {
        memberAccount: string;
        rangTime: number | string;
        operationStartDate: string;
        operationEndDate: string;
    }

    const params = ref<paramsType>({
        memberAccount: '',
        rangTime: 1,
        operationStartDate: '',
        operationEndDate: '',
    });

    const { loading: todayLoading, setLoading: setTodayLoading } = useLoading();
    const { loading: yesterdayLoading, setLoading: setYesterdayLoading } = useLoading();

    const { handleupdateRange, tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading, range, dataList, getData } = useList<
        Request_API.operationLogParams,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: () => {},
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('会员账号'),
                key: 'memberAccount',
                align: 'center',
            },
            {
                title: t('层级'),
                key: 'level',
                align: 'center',
            },
            {
                title: t('上级人人代账号'),
                key: 'superiorAgentAccount',
                align: 'center',
            },
            {
                title: t('下级玩家数'),
                key: 'numberOfSubordinateplayers',
                align: 'center',
            },
            {
                title: t('个人有效投注'),
                key: 'individualValidBets',
                align: 'center',
            },
            { title: t('贡献佣金'), key: 'contributionCommission', align: 'center' },
        ];
    };
    const dataType = ref('today');
    const columns = createColumns();

    const getDataList = (type: string) => {
        switch (type) {
            case 'today':
                getTodayDate();
                break;
            case 'yesterday':
                getYesterdayDate();
                break;
        }
    };

    const getTodayDate = async () => {
        params.value.operationStartDate = getToday().startDate;
        params.value.operationEndDate = getToday().endDate;
        range.value = [];
        range.value[0] = getToday().startTime;
        range.value[1] = getToday().endTime;
        setTodayLoading(true);
        try {
            await getData();
            dataType.value = 'today';
        } finally {
            setTodayLoading(false);
        }
    };

    const getYesterdayDate = async () => {
        params.value.operationStartDate = getYesterday().startDate;
        params.value.operationEndDate = getYesterday().endDate;
        range.value = [];
        range.value[0] = getYesterday().startTime;
        range.value[1] = getYesterday().endTime;
        setYesterdayLoading(true);
        try {
            await getData();
            dataType.value = 'yesterday';
        } finally {
            setYesterdayLoading(false);
        }
    };

    const _handleReset = () => {
        handleReset;
        initRange();
    };

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    initRange();

    //反查类型
    const RANGTIMETYPE = [
        {
            label: t('美东时间查询'),
            value: 1,
        },
        {
            label: t('北京时间查询'),
            value: 2,
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('会员账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberAccount" :placeholder="$t('请输入会员账号')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-input-group>
                    <n-select :placeholder="$t('请选择反查类型')" v-model:value="params.rangTime" :options="RANGTIMETYPE" class="w-160" />
                    <n-date-picker
                        v-model:value="range"
                        type="daterange"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
                </n-input-group>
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
        </n-space>
        <n-space inline class="mb-10">
            <n-button type="info" :secondary="dataType !== 'today'" @click="getDataList('today')" :loading="todayLoading">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('今日') }}
            </n-button>
            <n-button type="info" :secondary="dataType !== 'yesterday'" @click="getDataList('yesterday')" :loading="yesterdayLoading">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ $t('昨日') }}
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
</template>

<style lang="scss" scoped></style>
