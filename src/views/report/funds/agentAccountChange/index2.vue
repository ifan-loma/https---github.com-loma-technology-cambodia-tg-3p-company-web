<!-- <script lang="tsx" setup>
    import { exportProxyReconciliationExport, postProxyReconciliationPage, queryNextAgentList } from '@/api';
    import { useList } from '@/hooks';
    import { useUserStore } from '@/store';
    import { getToday } from '@/utils';
    import { NButton, NSpace, TreeOption, type DataTableColumns } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';

    defineOptions({
        name: 'agentAccountChange',
    });
    const userStore = useUserStore();

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        agentId: 0,
        agentAccount: '',
        dateType: 0,
        parentAgentUserName: '',
        betDateStart: getToday().startDate,
        betDateEnd: getToday().endDate,
    });

    const timeList = [t('eastern_query'), t('beijing_time')].map(v => ({
        label: v,
        value: v,
    }));
    const timeIndex = ref(t('eastern_query'));

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        total,
        subtotal,
        exportLoading,
        handleQuery,
        handleupdateRange,
        handleReset,
        getData,
        handleExporttable,
    } = useList({
        params,
        queryMethod: postProxyReconciliationPage,
        rangeOptions: ['betDateStart', 'betDateEnd'],
        totalKey: 'proxyReconciliationAnyVo',
        subtotalKey: 'proxyReconciliationSummaryVo',
        exportMethod: exportProxyReconciliationExport,
    });

    const columns: DataTableColumns = [
        {
            title: t('agent_account'),
            key: 'agentAccount',
            align: 'center',
        },
        {
            title: t('number_of_bets'),
            key: 'betCount',
            align: 'center',
        },
        {
            title: t('bet_amount_'),
            key: 'betAmount',
            align: 'center',
        },
        {
            title: t('valid_bet_amount'),
            key: 'betEffectiveAmount',
            align: 'center',
        },
        {
            title: t('user_wins'),
            key: 'userWinLossAmount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={Number(row.userWinLossAmount) > 0 ? 'success' : Number(row.userWinLossAmount) < 0 ? 'error' : ''}>
                        {{
                            default: () => row.userWinLossAmount,
                            icon: () =>
                                Number(row.userWinLossAmount) !== 0 ? (
                                    <TheIcon
                                        icon={Number(row.userWinLossAmount) > 0 ? 'ant-design:arrow-up-outlined' : 'ant-design:arrow-down-outlined'}
                                    />
                                ) : undefined,
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('washing_amount'),
            key: 'washAmount',
            align: 'center',
        },
        {
            title: t('event'),
            key: 'bonusAmount',
            align: 'center',
        },
        {
            title: t('member_profit'),
            key: 'profitAmount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={Number(row.profitAmount) > 0 ? 'success' : Number(row.profitAmount) < 0 ? 'error' : ''}>
                        {{
                            default: () => row.profitAmount,
                            icon: () =>
                                Number(row.profitAmount) !== 0 ? (
                                    <TheIcon
                                        icon={Number(row.profitAmount) > 0 ? 'ant-design:arrow-up-outlined' : 'ant-design:arrow-down-outlined'}
                                    />
                                ) : undefined,
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('withdrawal_fee'),
            key: 'withdrawalHandlingFee',
            align: 'center',
        },

        {
            title: t('commission_for'),
            key: 'p2PCommissionAmount',
            align: 'center',
            sorter: true,
        },
        {
            title: t('daily_reward'),
            key: 'dailyRewardAmount',
            align: 'center',
        },
        {
            title: t('promotion_reward'),
            key: 'promotionRewardAmount',
            align: 'center',
        },

        {
            title: t('Sign_up_Bonus'),
            key: 'registerRewardAmount',
            align: 'center',
        },
        {
            title: t('Recharge_reward'),
            key: 'rechargeRewardAmount',
            align: 'center',
        },

        {
            title: t('First_Starting_Active_Reward'),
            key: 'firstRewardAmount',
            align: 'center',
        },
        {
            title: t('Competition_Rewards'),
            key: 'matchRewardAmount',
            align: 'center',
        },
        {
            title: t('Reward_of_Flowing_Activity'),
            key: 'waterRewardAmount',
            align: 'center',
        },

        {
            title: t('Red_envelope_rain_reward'),
            key: 'rainRewardAmount',
            align: 'center',
        },
        {
            title: t('Invitation_activity_reward'),
            key: 'invitedRewardAmount',
            align: 'center',
        },
        {
            title: t('Free_lucky_turntable'),
            key: 'freeRewardAmount',
            align: 'center',
        },
        {
            title: t('Super_lucky_turntable'),
            key: 'superRewardAmount',
            align: 'center',
        },
        {
            title: t('recharge_amount'),
            key: 'rechargeAmount',
            align: 'center',
            sorter: true,
        },
        {
            title: t('withdrawal_amount'),
            key: 'withdrawalAmount',
            align: 'center',
            sorter: true,
        },
    ];

    const summary = () => {
        return [
            {
                agentAccount: { value: [h('span', t('subtotal'))] },
                betCount: { value: h('span', subtotal.value.betCount) },
                betAmount: { value: h('span', subtotal.value.betAmount) },
                betEffectiveAmount: { value: h('span', subtotal.value.betEffectiveAmount) },
                userWinLossAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color:
                                    Number(subtotal.value.userWinLossAmount) > 0
                                        ? 'green'
                                        : Number(subtotal.value.userWinLossAmount) < 0
                                        ? 'red'
                                        : '',
                                fontWeight: 'bold',
                            },
                        },
                        subtotal.value.userWinLossAmount,
                    ),
                },
                washAmount: { value: h('span', subtotal.value.washAmount) },
                bonusAmount: { value: h('span', subtotal.value.bonusAmount) },
                profitAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(subtotal.value.profitAmount) > 0 ? 'green' : Number(subtotal.value.profitAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        subtotal.value.profitAmount,
                    ),
                },
                p2PCommissionAmount: { value: h('span', subtotal.value.p2PCommissionAmount) },
                withdrawalHandlingFee: { value: h('span', subtotal.value.withdrawalHandlingFee) },
                rechargeAmount: { value: h('span', subtotal.value.rechargeAmount) },
                withdrawalAmount: { value: h('span', subtotal.value.withdrawalAmount) },
                dailyRewardAmount: { value: h('span', subtotal.value.dailyRewardAmount) },
                promotionRewardAmount: { value: h('span', subtotal.value.promotionRewardAmount) },
                registerRewardAmount: { value: h('span', subtotal.value.registerRewardAmount) },
                rechargeRewardAmount: { value: h('span', subtotal.value.rechargeRewardAmount) },
                freeRewardAmount: { value: h('span', subtotal.value.freeRewardAmount) },
                firstRewardAmount: { value: h('span', subtotal.value.firstRewardAmount) },
                matchRewardAmount: { value: h('span', subtotal.value.matchRewardAmount) },
                waterRewardAmount: { value: h('span', subtotal.value.waterRewardAmount) },
                rainRewardAmount: { value: h('span', subtotal.value.rainRewardAmount) },
                invitedRewardAmount: { value: h('span', subtotal.value.invitedRewardAmount) },
                superRewardAmount: { value: h('span', subtotal.value.superRewardAmount) },
            },
            {
                agentAccount: { value: [h('span', t('total_'))] },
                betCount: { value: h('span', total.value.betCount) },
                betAmount: { value: h('span', total.value.betAmount) },
                betEffectiveAmount: { value: h('span', total.value.betEffectiveAmount) },
                userWinLossAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.userWinLossAmount) > 0 ? 'green' : Number(total.value.userWinLossAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.userWinLossAmount,
                    ),
                },
                washAmount: { value: h('span', total.value.washAmount) },
                bonusAmount: { value: h('span', total.value.bonusAmount) },
                profitAmount: {
                    value: h(
                        'span',
                        {
                            style: {
                                color: Number(total.value.profitAmount) > 0 ? 'green' : Number(total.value.profitAmount) < 0 ? 'red' : '',
                                fontWeight: 'bold',
                            },
                        },
                        total.value.profitAmount,
                    ),
                },
                p2PCommissionAmount: { value: h('span', subtotal.value.p2PCommissionAmount) },
                withdrawalHandlingFee: { value: h('span', subtotal.value.withdrawalHandlingFee) },
                rechargeAmount: { value: h('span', subtotal.value.rechargeAmount) },
                withdrawalAmount: { value: h('span', subtotal.value.withdrawalAmount) },
                dailyRewardAmount: { value: h('span', subtotal.value.dailyRewardAmount) },
                promotionRewardAmount: { value: h('span', subtotal.value.promotionRewardAmount) },
                registerRewardAmount: { value: h('span', subtotal.value.registerRewardAmount) },
                rechargeRewardAmount: { value: h('span', subtotal.value.rechargeRewardAmount) },
                freeRewardAmount: { value: h('span', subtotal.value.freeRewardAmount) },
                firstRewardAmount: { value: h('span', subtotal.value.firstRewardAmount) },
                matchRewardAmount: { value: h('span', subtotal.value.matchRewardAmount) },
                waterRewardAmount: { value: h('span', subtotal.value.waterRewardAmount) },
                rainRewardAmount: { value: h('span', subtotal.value.rainRewardAmount) },
                invitedRewardAmount: { value: h('span', subtotal.value.invitedRewardAmount) },
                superRewardAmount: { value: h('span', subtotal.value.superRewardAmount) },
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

    //获取tree数据
    const newAgentOptions = ref<any[]>([]);

    const treeParams = ref({
        pageNum: 1,
        pageSize: 20,
        parentAgentUserName: '',
        betDateStart: params.value.betDateStart, //开始时间 Date to withdraw money start time
        betDateEnd: params.value.betDateEnd, //结束时间 Ending time of withdrawal
    });
    const count = ref(0);
    const title = ref('');

    const queryTreeDatas = (node: any) => {
        title.value = treeParams.value.parentAgentUserName;
        params.value.parentAgentUserName = treeParams.value.parentAgentUserName;
        getAgentList();
        getData();
    };

    const arr = ref<any[]>([]);
    const treeLoading = ref(false);
    const getAgentList = async () => {
        arr.value = [];
        count.value = 0;
        treeLoading.value = true;
        try {
            const { datas } = await queryNextAgentList({
                params: treeParams.value,
            });
            if (datas.data) {
                count.value = datas.count;
                datas &&
                    datas.data.forEach((item: any) => {
                        if (item.subagentCount.toString() === '0') {
                            arr.value.push({
                                label: item.agentAccount,
                                key: item.id,
                                count: item.teamAgentCount,
                                isLeaf: true,
                            });
                        } else {
                            arr.value.push({
                                label: item.agentAccount,
                                key: item.id,
                                count: item.teamAgentCount,
                                isLeaf: false,
                            });
                        }
                    });
                newAgentOptions.value = arr.value;
            } else {
                newAgentOptions.value = [];
            }
        } catch (err) {
            console.error(err);
        } finally {
            treeLoading.value = false;
        }
    };

    const renderLabel = ({ option }: { option: TreeOption }) => {
        return (
            <NSpace>
                <span>{{ default: () => option.label }}</span>
            </NSpace>
        );
    };

    const renderPrefix = () => {
        return <TheIcon icon="material-symbols-light:real-estate-agent-outline-rounded" size={16} />;
    };

    const handleLoad = async (node: TreeOption) => {
        treeParams.value.pageNum = 1;
        treeParams.value.pageSize = 999999;
        treeParams.value.parentAgentUserName = node.label as string;
        params.value.agentAccount = '';
        params.value.parentAgentUserName = node.label as string;
        const { datas } = await queryNextAgentList({
            params: treeParams.value,
        });
        getData();
        if (!datas.data) {
            node.isLeaf = true;
            return [];
        } else {
            const arr = [] as any;
            datas.data.forEach(item => {
                if (item.subagentCount.toString() === '0') {
                    arr.push({
                        label: item.agentAccount,
                        key: item.id,
                        count: item.teamAgentCount,
                        isLeaf: true,
                    });
                } else {
                    arr.push({
                        label: item.agentAccount,
                        key: item.id,
                        count: item.teamAgentCount,
                        isLeaf: false,
                    });
                }
            });
            node.children = arr;
            return node.children;
        }
    };

    const nodeProps = ({ option }: { option: any }) => {
        return {
            onClick() {
                params.value.agentAccount = '';
                treeParams.value.parentAgentUserName = option.label as string;
                params.value.parentAgentUserName = option.label as string;
                getData();
            },
        };
    };
    const pageChange = (val: number) => {
        treeParams.value.pageNum = val;
        getAgentList();
    };

    const queryAgentHanlde = (title: any) => {
        params.value.agentAccount = '';
        treeParams.value.parentAgentUserName = title || (userStore.getUserName as string);
        params.value.parentAgentUserName = title || (userStore.getUserName as string);
        getData();
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-split max="1400px" min="260px" default-size="260px">
            <template #1 class="w-240">
                <div class="mr-10 h-85vh relative">
                    <n-form-item label-placement="left" :show-feedback="false" class="mb-15">
                        <n-button-group>
                            <n-input type="text" v-model:value="treeParams.parentAgentUserName" clearable :placeholder="$t('agent_account')" />
                            <n-button type="primary" @click="queryTreeDatas">
                                <template #icon>
                                    <TheIcon icon="ant-design:search-outlined" />
                                </template>
                                {{ $t('query') }}
                            </n-button>
                        </n-button-group>
                    </n-form-item>
                    <n-button text class="font-bold" @click="queryAgentHanlde(title || userStore.getUserName)">
                        <template #icon>
                            <TheIcon icon="material-symbols-light:real-estate-agent-outline-rounded" :size="20" />
                        </template>
                        {{ title || userStore.getUserName }}
                    </n-button>
                    <n-tree
                        v-if="!treeLoading"
                        class="h-70vh"
                        block-line
                        show-line
                        virtual-scroll
                        :data="newAgentOptions"
                        :on-load="handleLoad"
                        expand-on-click
                        :node-props="nodeProps"
                        :render-label="renderLabel"
                        :render-prefix="renderPrefix" />
                    <div v-else class="flex justify-center mt-60">
                        <n-spin size="medium" />
                    </div>
                    <div class="flex justify-center absolute bottom-0 left-0 right-0">
                        <n-pagination
                            v-model:page="treeParams.pageNum"
                            :page-size="treeParams.pageSize"
                            :item-count="count"
                            simple
                            :on-update:page="pageChange" />
                    </div>
                </div>
            </template>
            <template #2>
                <div class="cus-scroll-y wh-full flex-col px-15">
                    <n-space inline class="mb-10">
                        <n-form-item :label="$t('agent_account')" label-placement="left" :show-feedback="false">
                            <CustomInput v-model:value="params.agentAccount" :placeholder="$t('agent_account')" />
                        </n-form-item>
                        <n-form-item label-placement="left" :show-feedback="false">
                            <n-select v-model:value="timeIndex" :options="timeList" class="w-160" />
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
                        <n-button-group>
                            <n-button type="primary" :loading="exportLoading" @click="handleExporttable($t('agent_reconciliation'))">
                                <template #icon>
                                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                                </template>
                                {{ $t('export') }}
                            </n-button>
                        </n-button-group>
                    </n-space>
                    <CustomdataTable
                        :summary="summary"
                        :row-key="(row:any) => row.agentAccount"
                        :pagination="pagination"
                        :loading="tableLoading"
                        :columns="columns"
                        summary-placement="bottom"
                        :data="dataList" />
                </div>
            </template>
        </n-split>
    </CommonPage>
</template> -->
<template>
    <div>123</div>
</template>

<script>
    export default {};
</script>

<style lang="sass" scoped></style>
