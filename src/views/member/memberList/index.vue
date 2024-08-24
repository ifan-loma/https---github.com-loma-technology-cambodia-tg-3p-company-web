<script lang="tsx" setup>
    import {
        memberListExport,
        memberResetLoginPassword,
        memberUnbundleRealName,
        queryCountryList,
        queryDirecteMberList,
        updateMemberStatus,
    } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableCreateSummary, DialogReactive, NButton, NDropdown, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { renderIcon } from '~/src/utils';
    import { Details, codeClear, coding, createMember, resetLoginPassword, resetWithdrawalPassword, transferMember } from './components';

    const { t } = useI18n();

    const ACCOUNTSTATUS = [
        { value: '', label: t('全部') },
        { value: '1', label: t('正常') },
        { value: '0', label: t('冻结') },
    ];

    const params = ref<Request_API.memberListParams>({
        pageNum: 1,
        pageSize: 20,
        memberAccount: '', //会员账号
        memberStatus: '', //会员状态 0-冻结 1-正常
        vipLevel: '', //VIP等级 - vip level of the member
        recommender: '', //上级邀请人who recommed this member - member account
        registrationDateStart: '', //注册时间-开始， yyyy-mm-dd hh:mm:ss
        registrationDateEnd: '', //注册时间-结束， yyyy-mm-dd hh:mm:ss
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
        queryMethod: queryDirecteMberList,
        exportMethod: memberListExport,
        rangeOptions: ['registrationDateStart', 'registrationDateEnd'],
        totalKey: 'total',
    });

    const columns: DataTableColumns<Request_API.memberListRes> = [
        {
            title: t('会员账号'),
            key: 'memberAccount',
            align: 'center',
            width: 180,
            fixed: 'left',
        },
        {
            title: t('推荐人账号'),
            key: 'referrer',
            align: 'center',
            width: 140,
        },
        {
            title: t('状态'),
            key: 'status',
            align: 'center',
            width: 140,
            render(row: any) {
                return (
                    <NSwitch checked-value={1} unchecked-value={0} value={row.status} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('正常'), unchecked: () => t('冻结') }}
                    </NSwitch>
                );
            },
        },
        {
            title: t('VIP等级'),
            key: 'vipLevel',
            align: 'center',
            width: 140,
        },
        {
            title: t('手机号'),
            key: 'phoneNumber',
            align: 'center',
            width: 170,
            render(row: any) {
                return '+(' + row.phoneCode + ')' + row.phoneNumber;
            },
        },

        {
            title: t('邀请码'),
            key: 'inviteCode',
            align: 'center',
            width: 140,
        },
        {
            title: t('会员余额'),
            key: 'centerBalance',
            align: 'center',
            width: 140,
        },
        {
            title: t('可提款金额'),
            key: 'withdrawalAmount',
            align: 'center',
            width: 140,
        },
        {
            title: t('待领取洗码'),
            key: 'pendingCashbackAmount',
            align: 'center',
            width: 140,
        },
        {
            title: t('剩余打码量'),
            key: 'remainingTurnover',
            align: 'center',
            width: 140,
        },
        {
            title: t('操作'),
            key: 'operate',
            align: 'center',
            width: 140,
            fixed: 'right',
            render(row) {
                return (
                    <NDropdown size="small" trigger="click" options={options} onSelect={(key: number | string) => handleSelect(key, row)}>
                        <NButton size="small" type="primary">
                            {{ default: () => t('操作'), icon: () => <TheIcon icon="icon-park-solid:down-one" /> }}
                        </NButton>
                    </NDropdown>
                );
            },
        },
    ];

    const options = [
        {
            label: '编辑',
            key: 'editOrAdd',
            icon: renderIcon('ep:edit'),
        },
        {
            label: '查看详情',
            key: 'details',
            icon: renderIcon('clarity:details-line'),
        },
        {
            label: '打码详情',
            key: 'coding',
            icon: renderIcon('ant-design:clear-outlined'),
        },
        {
            label: '洗码详情',
            key: 'codeClear',
            icon: renderIcon('ant-design:clear-outlined'),
        },
        {
            label: '转移会员',
            key: 'transfer',
            icon: renderIcon('solar:square-transfer-horizontal-linear'),
        },
        {
            label: '重置登录密码',
            key: 'loginPassword',
            icon: renderIcon('ic:outline-lock-reset'),
        },
        {
            label: '重置提现密码',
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

    const handleSelect = (key: string | number, item?: any) => {
        curItemdetail.value = item ?? {};
        if (key === 'editOrAdd') {
            editOrAddShow.value = true;
        } else if (key === 'transfer') {
            transferMemberShow.value = true;
        } else if (key === 'details') {
            detailsShow.value = true;
        } else if (key === 'coding') {
            codingShow.value = true;
        } else if (key === 'codeClear') {
            codeClearShow.value = true;
        } else {
            memberId.value = item.memberId;
            handleDialog(key as string);
        }
    };

    //总计
    const createSummary: DataTableCreateSummary = () => {
        return {
            memberAccount: { value: h('span', { style: { fontWeight: 'bold' } }, '总计') },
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
                title: t('提示'),
                content: t('是否冻结该会员账号') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateMemberStatus({ params: { memberId: row.memberId, status: 0 } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('提示'),
                content: t('是否启用该会员账号') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateMemberStatus({ params: { memberId: row.memberId, status: 1 } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const content = {
        loginPassword: t('确定重置该账号登录密码') + ' ?',
        withdrawPassword: t('确定重置此用户提现密码吗') + ' ?',
        unbindBankCard: t('确定解除该用户银行卡实名') + ' ?',
    };

    const loginPasswordShow = ref(false);
    const loginPassword = ref('');
    const resetWithdrawalPasswordShow = ref(false);

    const handleDialog = (type: string) => {
        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: content[type],
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                return new Promise(async resolve => {
                    if (type === 'loginPassword') {
                        const res = await memberResetLoginPassword(memberId.value);
                        loginPassword.value = res.datas.password;
                        loginPasswordShow.value = true;
                        dialog.destroy();
                    } else if (type === 'withdrawPassword') {
                        resetWithdrawalPasswordShow.value = true;
                        dialog.destroy();
                    } else {
                        const res = await memberUnbundleRealName(memberId.value);
                        window.$notification?.success({ title: res.message, duration: 1000 });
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

    onMounted(() => {
        getCountryList();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space vertical class="mb-10">
            <n-space inline>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员账号')">
                    <CustomInput v-model:value="params.memberAccount" :placeholder="$t('会员账号')" class="w-160!" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('状态')">
                    <n-select v-model:value="params.memberStatus" :options="ACCOUNTSTATUS" class="w-160!" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('VIP等级')">
                    <CustomInput v-model:value="params.vipLevel" :placeholder="$t('VIP等级')" class="w-160!" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('推荐人账号')">
                    <CustomInput v-model:value="params.recommender" :placeholder="$t('推荐人账号')" class="w-160!" />
                </n-form-item>
                <n-form-item :label="$t('注册时间')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
            </n-space>
        </n-space>
        <n-space justify="space-between" class="mb-10">
            <n-space>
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
            <n-space>
                <n-button @click="handleSelect('editOrAdd')" type="info">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('新增会员') }}
                </n-button>
                <n-button @click="handleExporttable($t('会员列表'))" type="info" :loading="exportLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:export-outlined" />
                    </template>
                    {{ $t('导出') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            :loading="tableLoading"
            :columns="columns"
            :pagination="pagination"
            :data="dataList"
            :summary="createSummary"
            summary-placement="bottom" />
        <createMember v-model:show="editOrAddShow" @getData="getData" :countryList="countryList" :curItemdetail="curItemdetail" />
        <resetLoginPassword :loginPassword="loginPassword" v-model:show="loginPasswordShow" />
        <resetWithdrawalPassword :memberId="memberId" v-model:show="resetWithdrawalPasswordShow" @getData="getData" />
        <transferMember :curItemdetail="curItemdetail" v-model:show="transferMemberShow" @getData="getData" />
        <Details v-model:show="detailsShow" :curItemdetail="curItemdetail" @getData="getData" />
        <coding v-model:show="codingShow" :curItemdetail="curItemdetail" @getData="getData" />
        <codeClear v-model:show="codeClearShow" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
