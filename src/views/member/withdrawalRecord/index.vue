<script setup lang="tsx">
    import { findMemberWithdrawalByCo, queryProxyMode } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';
    import audit from './audit.vue';

    defineOptions({
        name: 'withdrawalRecord',
    });

    // const { currencyOptions } = useCurrencyList();
    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        currencyId: '',
        memberAccountNumber: '',
        orderStatus: '',
        orderNo: '',
        startTime: '',
        endTime: '',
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
    } = useList({
        params,
        queryMethod: findMemberWithdrawalByCo,
        rangeOptions: ['startTime', 'endTime'],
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
    ];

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
            title: t('Serial_number'),
            key: 'serialNo',
            align: 'center',
            width: 200,
        },
        // {
        //     title: t('currency'),
        //     key: 'currencyId',
        //     align: 'center',
        //     width: 140,
        //     render(row: any) {
        //         const item = currencyOptions.value.filter((item: any) => item.value == row.currencyId)[0];
        //         return item ? (
        //             <NButton text>{{ default: () => item.label, icon: () => <NAvatar src={item.icon} size={16} round></NAvatar> }}</NButton>
        //         ) : (
        //             '--'
        //         );
        //     },
        // },
        {
            title: t('bank_card_number'),
            key: 'bankCardnumber',
            align: 'center',
            width: 180,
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
                        type={row.orderStatus?.toString() === '3' ? 'error' : row.orderStatus?.toString() === '2' ? 'success' : 'default'}>
                        {{
                            default: () => ORDERSTATUS.filter((v: any) => row.orderStatus == v.value)[0]?.label,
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
            title: t('Remittant'),
            key: 'remitterName',
            align: 'center',
        },
        {
            title: t('bank_name'),
            key: 'bankName',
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
        },
        {
            title: t('updater'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('Supervisor_Notes'),
            key: 'supervisorRemark',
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
            width: '140',
            render(row: any) {
                return row.orderStatus !== null && row.orderStatus.toString() === '1' ? (
                    <NSpace items-center justify="center">
                        <NButton size="small" text type="primary" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('review'), icon: () => <TheIcon icon="icon-park-outline:audit" /> }}
                        </NButton>
                    </NSpace>
                ) : (
                    ''
                );
            },
        },
    ];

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

    // //初始化默认今日
    onMounted(() => {
        getAgentProxyMode();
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
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('order_status')">
                <n-select v-model:value="params.orderStatus" :options="ORDERSTATUS" class="w-140!" />
            </n-form-item>
            <!-- <n-form-item label-placement="left" :show-feedback="false" :label="$t('currency')">
                <n-select v-model:value="params.currencyId" :options="currencyOptions" class="w-140!" />
            </n-form-item> -->
            <n-form-item :label="$t('login_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" />
        <audit v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>
