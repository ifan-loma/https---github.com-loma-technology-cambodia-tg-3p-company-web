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

    const columns: DataTableColumns<any> = [
        {
            title: t('time'),
            key: 'dateTimeDay',
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('total_discounts'),
            key: 'totalDiscountAmount',
            align: 'center',
        },
        {
            title() {
                return (
                    <div>
                        {t('vip_member')}
                        <br />
                        {t('number_of_claimants')}
                    </div>
                );
            },
            key: 'benefitsMemberCount',
            align: 'center',
            width: 240,
            render(row) {
                return (
                    <div>
                        {row.vipBenefitsDiscountsAmount}
                        <br />
                        {row.benefitsMemberCount}
                    </div>
                );
            },
        },
        {
            title() {
                return (
                    <div>
                        {t('number_of_vip')}
                        <br />
                        {t('number_of_claimants')}
                    </div>
                );
            },
            key: 'promotionMemberCount',
            align: 'center',

            width: 240,
            render(row) {
                return (
                    <div>
                        {row.vipPromotionDiscountsAmount}
                        <br />
                        {row.promotionMemberCount}
                    </div>
                );
            },
        },
        {
            title() {
                return (
                    <div>
                        {t('number_of_new_user_bonus')}
                        <br />
                        {t('number_of_claimants')}
                    </div>
                );
            },
            key: 'registerMemberCount',
            align: 'center',
            width: 240,
            render(row) {
                return (
                    <div>
                        {row.registerDiscountsAmount}
                        <br />
                        {row.registerMemberCount}
                    </div>
                );
            },
        },
        {
            title() {
                return (
                    <div>
                        {t('number_of_recharge_bonus')}
                        <br />
                        {t('number_of_claimants')}
                    </div>
                );
            },
            key: 'rechargeMemberCount',
            align: 'center',
            width: 240,
            render(row) {
                return (
                    <div>
                        {row.rechargeDiscountsAmount}
                        <br />
                        {row.rechargeMemberCount}
                    </div>
                );
            },
        },
        {
            title() {
                return (
                    <div>
                        {t('number_of_free_spin')}
                        <br />
                        {t('number_of_claimants')}
                    </div>
                );
            },
            key: 'freeMemberCount',
            align: 'center',
            width: 240,
            render(row) {
                return (
                    <div>
                        {row.freeDiscountsAmount}
                        <br />
                        {row.freeMemberCount}
                    </div>
                );
            },
        },
        {
            title() {
                return (
                    <div>
                        {t('number_of_super_spin')}
                        <br />
                        {t('number_of_claimants')}
                    </div>
                );
            },
            key: 'supperMemberCount',
            align: 'center',
            width: 240,
            render(row) {
                return (
                    <div>
                        {row.supperDiscountsAmount}
                        <br />
                        {row.supperMemberCount}
                    </div>
                );
            },
        },
        {
            title() {
                return (
                    <div>
                        {t('First_deposit_activity_discount_amount')}
                        <br />
                        {t('Number_of_preferential_collections_for_the_first_deposit_activity')}
                    </div>
                );
            },
            key: 'firstDepositAmount',
            align: 'center',
            width: 240,
            render(row) {
                return (
                    <div>
                        {row.firstDepositAmount}
                        <br />
                        {row.firstDepositMemberCount}
                    </div>
                );
            },
        },
        {
            title() {
                return (
                    <div>
                        {t('Concession_amount_of_competition_activities')}
                        <br />
                        {t('Number_of_preferential_collection_of_competition_activities')}
                    </div>
                );
            },
            key: 'contestAmount',
            align: 'center',
            width: 240,
            render(row) {
                return (
                    <div>
                        {row.contestAmount}
                        <br />
                        {row.contestMemberCount}
                    </div>
                );
            },
        },
        {
            title() {
                return (
                    <div>
                        {t('Flowing_activity_discount_amount')}
                        <br />
                        {t('Flowing_activity_discounts_receive_number')}
                    </div>
                );
            },
            key: 'runningWaterAmount',
            align: 'center',
            width: 240,
            render(row) {
                return (
                    <div>
                        {row.runningWaterAmount}
                        <br />
                        {row.runningWaterMemberCount}
                    </div>
                );
            },
        },
        {
            title() {
                return (
                    <div>
                        {t('Red_envelope_rain_activity_discount_amount')}
                        <br />
                        {t('Red_envelope_rain_activities_discounts')}
                    </div>
                );
            },
            key: 'redEnvelopeAmount',
            align: 'center',
            width: 240,
            render(row) {
                return (
                    <div>
                        {row.redEnvelopeAmount}
                        <br />
                        {row.redEnvelopeMemberCount}
                    </div>
                );
            },
        },
        {
            title() {
                return (
                    <div>
                        {t('Invite_activity_discount_amount')}
                        <br />
                        {t('Invite_activities_to_receive_preferential_number')}
                    </div>
                );
            },
            key: 'inviteAmount',
            align: 'center',
            width: 240,
            render(row) {
                return (
                    <div>
                        {row.inviteAmount}
                        <br />
                        {row.inviteMemberCount}
                    </div>
                );
            },
        },
    ];

    const summary = () => {
        return [
            {
                dateTimeDay: { value: [h('span', t('total_'))] },
                totalDiscountAmount: { value: h('span', total.value.totalDiscountAmount) },
                benefitsMemberCount: { value: h('span', total.value.vipBenefitsDiscountsAmount) },
                promotionMemberCount: { value: h('span', total.value.vipPromotionDiscountsAmount) },
                registerMemberCount: { value: h('span', total.value.registerDiscountsAmount) },
                rechargeMemberCount: { value: h('span', total.value.rechargeDiscountsAmount) },
                freeMemberCount: { value: h('span', total.value.freeDiscountsAmount) },
                supperMemberCount: { value: h('span', total.value.supperDiscountsAmount) },
                firstDepositAmount: { value: h('span', total.value.firstDepositAmount) },
                contestAmount: { value: h('span', total.value.contestAmount) },
                runningWaterAmount: { value: h('span', total.value.runningWaterAmount) },
                redEnvelopeAmount: { value: h('span', total.value.redEnvelopeAmount) },
                inviteAmount: { value: h('span', total.value.inviteAmount) },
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
        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            <n-button type="primary" :loading="exportLoading" @click="handleExporttable($t('activity_report'))" v-auth="'export'">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('export') }}
            </n-button>
        </n-space>
        <CustomdataTable :summary="summary" :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
