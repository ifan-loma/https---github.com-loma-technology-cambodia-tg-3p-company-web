<script lang="tsx" setup>
    import {
        memberResetLoginPassword,
        memberUnbundleRealName,
        queryCountryList,
        queryMerchantAgentList,
        queryTeamMemberList,
        teamMemberListExport,
        updateMemberStatus,
    } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { getLocal, renderIcon } from '@/utils';
    import { DataTableCreateSummary, DialogReactive, NButton, NDropdown, NSpace, NSwitch, SelectRenderLabel, type DataTableColumns } from 'naive-ui';
    import {
        Details,
        codeClear,
        coding,
        createMember,
        resetLoginPassword,
        resetWithdrawalPassword,
        thirdPlatformUserBalance,
        transferMember,
        upDownPoints,
    } from './components';
    const route = useRoute();

    defineOptions({
        name: 'memberList',
    });

    const { t } = useI18n();

    const ACCOUNTSTATUS = [
        { value: '', label: t('all') },
        { value: '1', label: t('normal') },
        { value: '0', label: t('frozen') },
    ];

    const AUTHSTATUS = {
        0: t('Unjudiced'),
        1: t('Certified'),
    };

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        memberAccount: '', //会员账号
        memberStatus: '', //会员状态 0-冻结 1-正常
        vipLevel: '', //VIP等级 - vip level of the member
        agentId: null,
        recommender: '', //上级邀请人who recommed this member - member account
        registrationDateStart: '', //注册时间-开始， yyyy-mm-dd hh:mm:ss
        registrationDateEnd: '', //注册时间-结束， yyyy-mm-dd hh:mm:ss
        orderField: undefined,
        orderType: undefined,
        includeSubordinates: undefined, //是否包含下级
        phoneCode: null,
        phoneNumber: null,
    });

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleReset,
        total,
        getData,
        handleupdateRange,
        curItemdetail,
        handleExporttable,
        exportLoading,
    } = useList({
        params,
        queryMethod: queryTeamMemberList,
        exportMethod: teamMemberListExport,
        rangeOptions: ['registrationDateStart', 'registrationDateEnd'],
        isInit: false,
        totalKey: 'total',
    });

    const columns: DataTableColumns<Request_API.memberListRes> = [
        {
            title: t('member_account'),
            key: 'memberAccount',
            align: 'center',
            width: 180,
        },
        {
            title: t('Real_name'),
            key: 'memberName',
            align: 'center',
            render(row: any) {
                return row.memberName ? row.memberName : '-';
            },
        },
        {
            title: t('Agent_Name'),
            key: 'agentAccName',
            align: 'center',
            width: 180,
        },
        {
            title: t('referrer_account'),
            key: 'recommender',
            align: 'center',
            width: 140,
            render(row: any) {
                return row.recommender ? row.recommender : '-';
            },
        },
        {
            title: t('status'),
            key: 'status',
            align: 'center',
            width: 140,
            render(row: any) {
                return (
                    <NSwitch checked-value={1} unchecked-value={0} value={row.status} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('normal'), unchecked: () => t('frozen') }}
                    </NSwitch>
                );
            },
        },
        {
            title: t('Certification_status'),
            key: 'realNameStatus',
            align: 'center',
            width: 140,
            render(row: any) {
                return (
                    <NButton size="tiny" dashed type={row.realNameStatus?.toString() === '1' ? 'success' : 'default'}>
                        {{ default: () => AUTHSTATUS[row.realNameStatus] }}
                    </NButton>
                );
            },
        },
        {
            title: t('vip_level'),
            key: 'vipLevel',
            align: 'center',
            width: 140,
        },
        {
            title: t('phone_number'),
            key: 'phoneNumber',
            align: 'center',
            width: 170,
            render(row: any) {
                return row.phoneCode && row.phoneNumber ? '+(' + row.phoneCode + ')' + row.phoneNumber : '-';
            },
        },
        {
            title: t('member_balance'),
            key: 'centerBalance',
            align: 'center',
            width: 140,
            sorter(a: any, b: any) {
                return a.centerBalance - b.centerBalance;
            },
        },
        {
            title: t('withdrawable_amount'),
            key: 'withdrawalAmount',
            align: 'center',
            width: 140,
        },
        {
            title: t('pending_wash'),
            key: 'pendingCashbackAmount',
            align: 'center',
            width: 140,
        },
        {
            title: t('remaining_betting'),
            key: 'remainingTurnover',
            align: 'center',
            width: 140,
        },
        {
            title: t('operation'),
            key: 'operate',
            align: 'center',
            fixed: 'right',
            width: '200',
            render(row) {
                return (
                    <NSpace items-center justify="center">
                        <NButton size="small" text type="primary" onClick={() => handleSelect('editOrAdd', row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit" /> }}
                        </NButton>
                        <NButton size="small" text type="primary" onClick={() => handleSelect('details', row)}>
                            {{ default: () => t('view_details'), icon: () => <TheIcon icon="clarity:details-line" /> }}
                        </NButton>
                        <NDropdown size="small" trigger="click" options={options} onSelect={(key: number | string) => handleSelect(key, row)}>
                            <NButton size="small" text type="primary" class="ml-3 mt-[2px]">
                                {{ default: () => '', icon: () => <TheIcon icon="ep:more-filled" /> }}
                            </NButton>
                        </NDropdown>
                    </NSpace>
                );
            },
        },
    ];

    const handleUpdateSorter = (sorter: any) => {
        if (sorter.order === 'descend') {
            params.value.orderField = 'centerBalance';
            params.value.orderType = 1;
            getData();
        } else if (sorter.order === 'ascend') {
            params.value.orderField = 'centerBalance';
            params.value.orderType = 2;
            getData();
        } else {
            params.value.orderField = undefined;
            params.value.orderType = undefined;
            getData();
        }
    };

    const options = [
        {
            label: t('Up_and_down'),
            key: 'UpDownPoints',
            icon: renderIcon('fa6-solid:up-down'),
        },
        {
            label: t('betting_details'),
            key: 'coding',
            icon: renderIcon('ant-design:clear-outlined'),
        },
        {
            label: t('turnover_details'),
            key: 'codeClear',
            icon: renderIcon('ant-design:clear-outlined'),
        },
        {
            label: t('transfer_member'),
            key: 'transfer',
            icon: renderIcon('solar:square-transfer-horizontal-linear'),
        },
        {
            label: t('Unbind_real_name'),
            key: 'unbindRealName',
            icon: renderIcon('solar:square-transfer-horizontal-linear'),
        },
        {
            label: t('reset_login'),
            key: 'loginPassword',
            icon: renderIcon('ic:outline-lock-reset'),
        },
        {
            label: t('reset_withdrawal_password'),
            key: 'withdrawPassword',
            icon: renderIcon('material-symbols:lock-reset-sharp'),
        },
    ];

    const editOrAddShow = ref(false);
    const transferMemberShow = ref(false);
    const detailsShow = ref(false);
    const memberId = ref(0);
    const codingShow = ref(false);
    const codeClearShow = ref(false);
    const upDownPointsShow = ref(false);
    const balanceShow = ref(false);

    const handleSelect = (key: string | number, item?: any) => {
        curItemdetail.value = item ?? {};
        if (key === 'editOrAdd') {
            editOrAddShow.value = true;
        } else if (key === 'transfer') {
            transferMemberShow.value = true;
        } else if (key === 'details') {
            detailsShow.value = true;
        } else if (key === 'UpDownPoints') {
            upDownPointsShow.value = true;
        } else if (key === 'coding') {
            codingShow.value = true;
        } else if (key === 'codeClear') {
            codeClearShow.value = true;
        } else if (key === 'balance') {
            balanceShow.value = true;
        } else {
            memberId.value = item.memberId;
            handleDialog(key as string, item as any);
        }
    };

    //总计
    const createSummary: DataTableCreateSummary = () => {
        return {
            memberAccount: { value: h('span', { style: { fontWeight: 'bold' } }, t('total_')) },
            centerBalance: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.centerBalance) },
            withdrawalAmount: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.withdrawalAmount) },
            pendingCashbackAmount: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.pendingCashbackAmount) },
            remainingTurnover: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.remainingTurnover) },
        };
    };

    //修改会员状态
    const handleStatus = (row: Request_API.memberListRes) => {
        if (row.status) {
            const dialog = window.$dialog?.error({
                title: t('tip'),
                content: t('is_this_member') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateMemberStatus({ params: { memberId: row.memberId, status: 0 } });
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('tip'),
                content: t('is_this_member_account') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateMemberStatus({ params: { memberId: row.memberId, status: 1 } });
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const content = {
        loginPassword: t('are_you_sure_you_want_to_reset') + ' ?',
        withdrawPassword: t('are_you_sure_you_want_to_reset_this') + ' ?',
        unbindRealName: t('are_you_sure_you_want_to_unbind') + ' ?',
    };

    const loginPasswordShow = ref(false);
    const loginPassword = ref('');
    const resetWithdrawalPasswordShow = ref(false);

    const handleDialog = (type: string, item: any) => {
        const dialog = window.$dialog?.error({
            title: t('tip'),
            content: content[type],
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                // eslint-disable-next-line no-async-promise-executor
                return new Promise(async () => {
                    if (type === 'loginPassword') {
                        const res = await memberResetLoginPassword(memberId.value);
                        loginPassword.value = res.datas.password;
                        loginPasswordShow.value = true;
                        dialog.destroy();
                    } else if (type === 'withdrawPassword') {
                        resetWithdrawalPasswordShow.value = true;
                        dialog.destroy();
                    } else {
                        if (item.realNameStatus) {
                            try {
                                const res = await memberUnbundleRealName(memberId.value);
                                getData();
                                window.$notification?.success({ title: res.message, duration: 1000 });
                                dialog.destroy();
                            } catch (error) {
                                dialog.loading = false;
                            }
                        } else {
                            window.$notification?.error({ title: t('The_member_has_not_completed_the_real_name_authentication'), duration: 3000 });
                            dialog.destroy();
                        }
                    }
                });
            },
        }) as DialogReactive;
    };

    const countryList = ref<any[]>([]);
    const getCountryList = async () => {
        try {
            const { datas } = await queryCountryList();
            countryList.value = datas;
        } catch (err) {
            console.error(err);
        }
    };

    const newAgentOptions = ref<any[]>([]);
    const getAgentList = async () => {
        newAgentOptions.value = [];
        try {
            const { datas } = await queryMerchantAgentList();
            datas &&
                datas.forEach((item: any) => {
                    newAgentOptions.value.push({
                        label: item.agentAccName,
                        value: item.id,
                    });
                });
        } catch (err) {
            console.error(err);
        }
    };

    //自定义区号标签
    const renderLabel: SelectRenderLabel = (option: any) => {
        return (
            <div class="flex items-center">
                <div class="mr-4">{{ default: () => '(+' + option.phoneCode + ')' }}</div>
                <div class="w-100 truncate">
                    {{ default: () => (getLocal('language') === 'zh-CN' ? option.countryCnName : option.countryEnName) }}
                </div>
            </div>
        );
    };

    onActivated(() => {
        getCountryList();
        getAgentList();
        params.value.agentId = route.query.id ? Number(route.query.id) : null;
        params.value.includeSubordinates = route.query.includeSubordinates
            ? route.query.includeSubordinates.toString() === 'true'
                ? true
                : false
            : undefined;
        getData();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space vertical class="mb-10">
            <n-space inline>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('member_account')">
                    <CustomInput v-model:value="params.memberAccount" :placeholder="$t('member_account')" class="w-160!" />
                </n-form-item>

                <n-form-item label-placement="left" :show-feedback="false" :label="$t('vip_level')">
                    <CustomInput v-model:value="params.vipLevel" :placeholder="$t('vip_level')" class="w-160!" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('referrer_account')">
                    <CustomInput v-model:value="params.recommender" :placeholder="$t('referrer_account')" class="w-160!" />
                </n-form-item>
                <n-form-item :label="$t('registration_time')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('start_date')"
                        :end-placeholder="$t('end_date')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('Agent_Name')">
                    <n-select
                        v-model:value="params.agentId"
                        filterable
                        :options="newAgentOptions"
                        clearable
                        class="w-160!"
                        :placeholder="$t('Agent_Name')" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false">
                    <n-checkbox v-model:checked="params.includeSubordinates">{{ $t('include_sub_level') }}</n-checkbox>
                </n-form-item>
                <n-form-item label-placement="left" :label="$t('phone_number_')" :show-feedback="false">
                    <n-input-group>
                        <n-select
                            class="w-120"
                            v-model:value="params.phoneCode"
                            :options="countryList"
                            filterable
                            :consistent-menu-width="false"
                            :render-label="renderLabel"
                            value-field="phoneCode"
                            clearable
                            :placeholder="$t('phone_area')"></n-select>
                        <n-input-number
                            v-model:value="params.phoneNumber"
                            :show-button="false"
                            :placeholder="$t('phone_number')"
                            :min="0"
                            clearable
                            class="w-180" />
                    </n-input-group>
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('status')">
                    <n-select v-model:value="params.memberStatus" :options="ACCOUNTSTATUS" class="w-140!" />
                </n-form-item>
            </n-space>
        </n-space>
        <n-space justify="space-between" class="mb-10">
            <n-space>
                <n-button class="mr-2" type="success" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('query') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
                <n-button @click="handleSelect('editOrAdd')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('new_members') }}
                </n-button>
            </n-space>
            <n-space>
                <n-button type="success" @click="handleSelect('balance')">
                    <template #icon>
                        <TheIcon icon="material-symbols:account-balance-wallet-outline" />
                    </template>
                    {{ $t('Total_balance_of_three_party_platform_users') }}
                </n-button>
                <n-button @click="handleExporttable($t('member_list'))" type="primary" :loading="exportLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:export-outlined" />
                    </template>
                    {{ $t('export') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            :loading="tableLoading"
            :columns="columns"
            :pagination="pagination"
            :data="dataList"
            :summary="createSummary"
            summary-placement="bottom"
            @update:sorter="handleUpdateSorter" />
        <createMember v-model:show="editOrAddShow" @getData="getData" :countryList="countryList" :curItemdetail="curItemdetail" />
        <resetLoginPassword :loginPassword="loginPassword" v-model:show="loginPasswordShow" />
        <resetWithdrawalPassword :memberId="memberId" v-model:show="resetWithdrawalPasswordShow" @getData="getData" />
        <transferMember :curItemdetail="curItemdetail" v-model:show="transferMemberShow" @getData="getData" />
        <Details v-model:show="detailsShow" :curItemdetail="curItemdetail" @getData="getData" />
        <coding v-model:show="codingShow" :curItemdetail="curItemdetail" @getData="getData" />
        <codeClear v-model:show="codeClearShow" :curItemdetail="curItemdetail" @getData="getData" />
        <upDownPoints v-model:show="upDownPointsShow" :curItemdetail="curItemdetail" @getData="getData" />
        <thirdPlatformUserBalance v-model:show="balanceShow" />
    </CommonPage>
</template>
