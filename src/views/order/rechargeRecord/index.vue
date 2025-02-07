<script setup lang="tsx">
    import { findMemberRechargeByCo, queryProxyMode } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useCurrencyList, useList } from '@/hooks';
    import { useUserStore } from '@/store';
    import { getToday } from '@/utils';
    import { DataTableColumns, NAvatar, NButton, NImage, NSpace, NTag } from 'naive-ui';
    import audit from './audit.vue';
    import remark from './remark.vue';

    const userStore = useUserStore();

    defineOptions({
        name: 'rechargeRecord',
    });

    const { currencyOptions } = useCurrencyList();
    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        currencyId: '',
        memberAccountNumber: '',
        orderStatus: '',
        orderNo: '',
        rechargeMethod: '',
        startTime: getToday().startDate,
        endTime: getToday().endDate,
    });

    const {
        dataList,
        tableLoading,
        pagination,
        range,
        showModel,
        handleupdateRange,
        handleQuery,
        handleReset,
        resetLoading,
        searchLoading,
        curItemdetail,
        handleShowModal,
        getData,
        total,
    } = useList({
        params,
        queryMethod: findMemberRechargeByCo,
        rangeOptions: ['startTime', 'endTime'],
        totalKey: 'total',
        isInit: false,
    });

    const ORDERSTATUS = [
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('Unapproved'),
            value: '1',
        },
        {
            label: t('Recharge_successful'),
            value: '2',
        },
        {
            label: t('Deposit_Rejected'),
            value: '3',
        },
        {
            label: t('Artificial_score_up'),
            value: '4',
        },
    ];

    const RECHARGEMETHOD = {
        1: t('online'),
        2: t('Offline'),
        3: t('Artificial'),
    };

    const RECHARGEMETHODSOPTIONS = [
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('online'),
            value: 1,
        },
        {
            label: t('Offline'),
            value: 2,
        },
        {
            label: t('Artificial'),
            value: 3,
        },
    ];

    const RECHARGETYPE = {
        0: t('bank_card'),
        1: t('Cryptocurrency'),
    };

    const columns: DataTableColumns = [
        {
            title: t('member_account'),
            key: 'memberAccountNumber',
            align: 'center',
            width: 140,
            fixed: 'left',
        },
        {
            title: t('order_number'),
            key: 'orderNo',
            align: 'center',
            width: 220,
            fixed: 'left',
        },
        {
            title: t('agent_account'),
            key: 'agentAccName',
            align: 'center',
            width: 140,
        },
        {
            title: t('referrer_account'),
            key: 'recommender',
            align: 'center',
            width: 140,
        },
        {
            title: t('currency'),
            key: 'currencyId',
            align: 'center',
            width: 140,
            render(row: any) {
                const item = currencyOptions.value.filter((item: any) => item.value == row.currencyId)[0];
                return item ? (
                    <NButton text>{{ default: () => item.label, icon: () => <NAvatar src={item.icon} size={16} round></NAvatar> }}</NButton>
                ) : (
                    '--'
                );
            },
        },
        {
            title: t('Deposit_address'),
            key: 'bankCardnumber',
            align: 'center',
            width: 180,
        },
        {
            title: t('Recharge_voucher'),
            key: 'voucher',
            align: 'center',
            width: 180,
            render(row: any) {
                return row.voucher ? <NImage src={row.voucher} width={80}></NImage> : '-';
            },
        },
        {
            title: t('Remittant'),
            key: 'remitterName',
            align: 'center',
        },
        {
            title: t('Deposit_bankName'),
            key: 'bankName',
            align: 'center',
        },
        {
            title: t('Recharge_Method'),
            key: 'rechargeMethod',
            align: 'center',
            render(row: any) {
                return RECHARGEMETHOD[row.rechargeMethod];
            },
        },
        {
            title: t('recharge_type'),
            key: 'rechargeType',
            align: 'center',
            render(row: any) {
                return RECHARGETYPE[row.rechargeType];
            },
        },
        {
            title: t('status'),
            key: 'orderStatus',
            align: 'center',
            render(row: any) {
                return row.orderStatus !== null ? (
                    <NTag
                        size="small"
                        dashed
                        type={row.orderStatus.toString() === '3' ? 'error' : row.orderStatus.toString() === '2' ? 'success' : 'default'}>
                        {{
                            default: () => ORDERSTATUS.filter((v: any) => row.orderStatus == v.value)[0].label,
                        }}
                    </NTag>
                ) : (
                    '-'
                );
            },
        },
        {
            title: t('Before_changing_amount'),
            key: 'beforeAmount',
            align: 'center',
        },
        {
            title: t('Change_amount'),
            key: 'amount',
            align: 'center',
        },
        {
            title: t('After_the_amount'),
            key: 'afterAmount',
            align: 'center',
        },

        {
            title: t('Change_type'),
            key: 'changeTypeName',
            align: 'center',
            width: 160,
        },
        {
            title: t('turnover_multiplier_') + '（%）',
            key: 'codingRatio',
            align: 'center',
        },

        {
            title: t('Whether_to_deposit_first'),
            key: 'isFirst',
            align: 'center',
            render(row: any) {
                return row.isFirst !== null ? (
                    <NButton text type={row.isFirst?.toString() === '1' ? 'success' : 'error'}>
                        {{ default: () => (row.isFirst?.toString() === '1' ? t('yes') : t('no')) }}
                    </NButton>
                ) : (
                    '-'
                );
            },
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('creator'),
            key: 'createdBy',
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('updater'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('remark'),
            key: 'remark',
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'operate',
            align: 'center',
            fixed: 'right',
            width: 180,
            render(row: any) {
                return (
                    <NSpace items-center justify="center">
                        {row.orderStatus !== null && row.orderStatus.toString() === '1' ? (
                            <NButton size="small" text type="primary" onClick={() => handleShowModal(row)}>
                                {{ default: () => t('review'), icon: () => <TheIcon icon="icon-park-outline:audit" /> }}
                            </NButton>
                        ) : (
                            ''
                        )}
                        <NButton size="small" text type="primary" onClick={() => handleRemark(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    const remarkShow = ref(false);

    const handleRemark = (row: any) => {
        curItemdetail.value = row as any;
        remarkShow.value = true;
    };

    const summary = () => {
        return [
            {
                memberAccountNumber: { value: [h('span', { style: { color: 'red', fontWeight: '700' } }, t('total_'))] },
                beforeAmount: {
                    value: h(
                        'span',
                        { style: { color: total.value.totalBeforeAmount < 0 ? 'red' : '', fontWeight: '700' } },
                        total.value.totalBeforeAmount,
                    ),
                },
                amount: {
                    value: h('span', { style: { color: total.value.totalAmount < 0 ? 'red' : '', fontWeight: '700' } }, total.value.totalAmount),
                },
                afterAmount: {
                    value: h(
                        'span',
                        { style: { color: total.value.totalAfterAmount < 0 ? 'red' : '', fontWeight: '700' } },
                        total.value.totalAfterAmount,
                    ),
                },
            },
        ];
    };

    //获取代理模型
    const proxymodeList = ref<any[]>([]);
    const getAgentProxyMode = async () => {
        try {
            const { datas } = await queryProxyMode();
            Object.keys(datas).forEach(key => {
                proxymodeList.value.push({
                    label: datas[key],
                    value: Number(key),
                });
            });
        } catch (err) {
            console.error(err);
        }
    };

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

    onActivated(() => {
        getAgentProxyMode();
        getData();
    });

    watch(
        () => userStore.getWsData,
        (res: any) => {
            if (res.data.orderType.toString() === '1') getData();
        },
    );

    onMounted(() => {
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('member_account')">
                <n-input v-model:value="params.memberAccountNumber" :placeholder="$t('member_account')" clearable class="!w-120"></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('order_number')">
                <n-input v-model:value="params.orderNo" :placeholder="$t('order_number')" clearable class="!w-160"></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('Recharge_Method')">
                <n-select v-model:value="params.rechargeMethod" :options="RECHARGEMETHODSOPTIONS" class="w-140!" @update:value="getData()" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('order_status')">
                <n-select v-model:value="params.orderStatus" :options="ORDERSTATUS" class="w-140!" @update:value="getData()" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('currency')">
                <n-select v-model:value="params.currencyId" :options="currencyOptions" class="w-140!" @update:value="getData()" />
            </n-form-item>
            <n-form-item :label="$t('creation_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="_handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>

        <n-space justify="space-between" class="mb-2">
            <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
        </n-space>

        <CustomdataTable
            :loading="tableLoading"
            :columns="columns"
            :pagination="pagination"
            :data="dataList"
            summary-placement="bottom"
            :summary="summary" />
        <audit v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
        <remark v-model:show="remarkShow" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>
