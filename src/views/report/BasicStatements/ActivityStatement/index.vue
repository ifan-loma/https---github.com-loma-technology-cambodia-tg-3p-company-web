<script lang="tsx" setup>
    import { exportActivityReportExport, postActivityReportPage } from '@/api';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { type DataTableColumns } from 'naive-ui';

    defineOptions({
        name: 'ActivityStatement',
    });

    const { t } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        betDateStart: getToday().startDate,
        betDateEnd: getToday().endDate,
    });

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        exportLoading,
        resetLoading,
        pagination,
        total,
        handleQuery,
        handleupdateRange,
        handleReset,
        getData,
        handleExporttable,
    } = useList<Request_API.operationLogParams, Request_API.operationLogResult>({
        params,
        queryMethod: postActivityReportPage,
        rangeOptions: ['betDateStart', 'betDateEnd'],
        totalKey: 'activityReportSummaryVo',
        exportMethod: exportActivityReportExport,
    });

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            title: t('time'),
            key: 'dateTimeDay',
            align: 'center',
        },
        {
            title: t('total_discounts'),
            key: 'totalDiscountAmount',
            align: 'center',
        },
        {
            title: t('vip_member'),
            key: 'vipBenefitsDiscountsAmount',
            align: 'center',
        },
        {
            title: t('number_of_vip'),
            key: 'vipPromotionDiscountsAmount',
            align: 'center',
        },
        {
            title: t('number_of_new_user'),
            key: 'registerDiscountsAmount',
            align: 'center',
        },
        {
            title: t('number_of_recharge'),
            key: 'rechargeDiscountsAmount',
            align: 'center',
        },
        {
            title: t('number_of_free_spin'),
            key: 'freeMemberCount',
            align: 'center',
        },
        {
            title: t('number_of_super_spin'),
            key: 'supperMemberCount',
            align: 'center',
        },
    ];

    const summary = () => {
        return [
            {
                updatedTime: { value: [h('span', t('total_'))] },
                totalDiscountAmount: { value: h('span', total.value.totalDiscountAmount) },
                vipBenefitsDiscountsAmount: { value: h('span', total.value.vipBenefitsDiscountsAmount) },
                vipPromotionDiscountsAmount: { value: h('span', total.value.vipPromotionDiscountsAmount) },
                registerDiscountsAmount: { value: h('span', total.value.registerDiscountsAmount) },
                rechargeDiscountsAmount: { value: h('span', total.value.rechargeDiscountsAmount) },
                freeMemberCount: { value: h('span', total.value.freeMemberCount) },
                supperMemberCount: { value: h('span', total.value.supperMemberCount) },
            },
        ];
    };

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.betDateStart = getToday().startDate;
        params.value.betDateEnd = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.betDateStart = timeData[0];
        params.value.betDateEnd = timeData[1];
        range.value = [];
        range.value[0] = timestampData[0];
        range.value[1] = timestampData[1];
        getData();
    };

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };

    //初始化默认今日
    onMounted(() => {
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('statistical_period')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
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
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            <n-button type="info" :loading="exportLoading" @click="handleExporttable($t('activity_report'))" v-auth="'export'">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('export') }}
            </n-button>
        </n-space>
        <CustomdataTable :summary="summary" :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
