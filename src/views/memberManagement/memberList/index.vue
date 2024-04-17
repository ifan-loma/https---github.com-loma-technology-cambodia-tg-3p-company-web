<script lang="tsx" setup>
    import {
        memberClearTurnover,
        memberResetLoginPassword,
        memberUnbundleRealName,
        queryMemberGameWallet,
        queryMemberList,
        updateMemberStatus,
    } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList, usePhoneList } from '@/hooks';
    import { DialogReactive, NBadge, NButton, NFlex, NSpace, NSwitch, type DataTableColumns, type DataTableCreateSummary } from 'naive-ui';
    import { createMember, editMember, memberGameBalance, resetLoginPassword, resetWithdrawalPassword, transferMember } from './components';
    import usePermission from '@/hooks/usePermission';

    const { t } = useI18n();
    const router = useRouter();
    const { phoneList } = usePhoneList();
    const { hasPermission } = usePermission();

    const ACCOUNTSTATUS = [
        { value: '', label: t('全部') },
        { value: '1', label: t('正常') },
        { value: '0', label: t('冻结') },
    ];

    const params = ref<Request_API.memberListParams>({
        pageNum: 1,
        pageSize: 20,
        memberAccount: '', //会员账号
        basicAgent: '', //基础代理
        registrationDateStart: '', //注册时间-开始， yyyy-mm-dd hh:mm:ss
        registrationDateEnd: '', //注册时间-结束， yyyy-mm-dd hh:mm:ss
        memberStatus: '', //会员状态 0-冻结 1-正常
    });

    interface totalKey {
        pendingCashbackAmount: number;
        centerBalance: number;
        withdrawAmount: number;
        remainingTurnovers: number;
    }

    const {
        range,
        dataList,
        total,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleReset,
        getData,
        handleupdateRange,
        curItemdetail,
    } = useList<Request_API.memberListParams, Request_API.memberListRes[], totalKey>({
        params,
        queryMethod: queryMemberList,
        rangeOptions: ['registrationDateStart', 'registrationDateEnd'],
        totalKey: 'total',
    });

    const handleShowDetails = (row: Request_API.memberListRes) => {
        router.push('/memberManagement/memberListDetails/' + row.memberAccount);
    };

    const activeMemberId = ref('');
    const columns: DataTableColumns<Request_API.memberListRes> = [
        {
            type: 'selection',
            multiple: false,
            align: 'center',
            fixed: 'left',
            width: 50,
        },
        {
            title: t('会员账号'),
            key: 'memberAccount',
            align: 'center',
            fixed: 'left',
            width: 200,
            render(row) {
                return (
                    <NFlex justify="center" align="center">
                        <NBadge dot type={!row.status ? 'error' : 'success'} processing></NBadge>
                        <span class="leading-1">{row.memberAccount}</span>
                    </NFlex>
                );
            },
        },
        {
            title: t('基础代理'),
            key: 'basicAgent',
            align: 'center',
            width: 200,
            render(row) {
                return <span class="text-green-600">{{ default: () => row.basicAgent ?? '-' }}</span>;
            },
        },
        {
            title: t('推荐人'),
            key: 'referrer',
            align: 'center',
            width: 200,
        },
        {
            title: t('VIP等级'),
            key: 'vipLevel',
            align: 'center',
            width: 150,
        },
        {
            title: t('手机号'),
            key: 'phoneNumber',
            align: 'center',
            width: 200,
            render(row: any) {
                return row.phoneCode + row.phoneNumber;
            },
        },
        {
            title: t('中心余额'),
            key: 'centerBalance',
            align: 'center',
            width: 150,
        },
        {
            title: t('可提款金额'),
            key: 'withdrawAmount',
            align: 'center',
            width: 150,
        },
        {
            title: t('待领取洗码'),
            key: 'pendingCashbackAmount',
            align: 'center',
            width: 150,
            render(row) {
                return <span class="text-green-600">{{ default: () => row.pendingCashbackAmount ?? '-' }}</span>;
            },
        },
        {
            title: t('剩余打码量'),
            key: 'remainingTurnovers',
            align: 'center',
            width: 150,
        },
        {
            title: t('游戏余额'),
            key: '',
            align: 'center',
            width: 150,
            render(row: any) {
                return (
                    <NButton
                        text
                        type="success"
                        loading={activeMemberId.value === row.memberId.toString()}
                        onClick={() => queryGameBalance(row)}
                        v-auth={'search'}>
                        {{ default: () => t('查询'), icon: () => <TheIcon icon="ant-design:search-outlined" /> }}
                    </NButton>
                );
            },
        },
        {
            title: t('注册时间'),
            key: 'registerDate',
            align: 'center',
            width: 200,
        },

        {
            title: t('会员状态'),
            key: 'status',
            align: 'center',
            width: 150,
            render(row: Request_API.memberListRes) {
                return (
                    <NSwitch checked-value={1} unchecked-value={0} value={row.status} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('正常'), unchecked: () => t('冻结') }}
                    </NSwitch>
                );
            },
        },

        {
            title: t('操作'),
            key: 'operate',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => editMemberHandle(row)}
                            auth="edit"
                        />
                        <IconButton text={t('详情')} icon="ant-design:profile" type="warning" onClick={() => handleShowDetails(row)} auth="detail" />
                    </NSpace>
                );
            },
        },
    ];

    //编辑用户
    const editMemberShow = ref(false);
    const editMemberHandle = async (item: Request_API.memberListRes) => {
        editMemberShow.value = true;
        curItemdetail.value = item as any;
    };

    //游戏钱包
    const walletList = ref<Request_API.memberGameWalletRes[]>([]);
    const memberGameBalanceShow = ref(false);
    const memberId = ref(0);
    const queryGameBalance = async (row: Request_API.memberListRes) => {
        activeMemberId.value = row.memberId.toString();
        try {
            const { datas } = await queryMemberGameWallet({
                params: {
                    memberId: row.memberId,
                },
            });
            if (datas.length > 0) {
                datas.forEach((item: any) => {
                    item.balance = '';
                    item.loading = false;
                });
                walletList.value = datas;
                memberGameBalanceShow.value = true;
                memberId.value = row.memberId;
            } else {
                window.$notification?.success({ title: t('暂无数据'), duration: 1000 });
            }
        } finally {
            activeMemberId.value = '';
        }
    };

    //修改会员状态
    const handleStatus = (row: Request_API.memberListRes) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限变更状态。'), duration: 1000 });
            return;
        }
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

    //新增会员
    const createMemberShow = ref(false);
    const addMember = () => {
        createMemberShow.value = true;
    };

    //公共提示弹窗
    const checkedRowKeys = ref([]);
    const rowKey = (row: any) => row.memberId;
    const content = {
        clearTurnover: t('确定将此用户打码量清零吗') + ' ?',
        resetLoginPassword: t('确定重置该账号登录密码') + ' ?',
        resetWithdrawalPassword: t('确定重置此用户提现密码吗') + ' ?',
        unbindBankCard: t('确定解除该用户银行卡实名') + ' ?',
    };

    const handleDialog = (type: string) => {
        if (!checkedRowKeys.value.length) {
            window.$message?.error(t('请选择要操作的数据'), { duration: 1000 });
            return;
        }
        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: content[type],
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                return new Promise(resolve => {
                    if (type === 'resetLoginPassword') {
                        queryLoginPassword()
                            .then(() => {
                                dialog.loading = false;
                            })
                            .then(resolve)
                            .catch(() => {
                                dialog.destroy();
                            });
                    } else if (type === 'resetWithdrawalPassword') {
                        resetWithdrawalPasswordHandle()
                            .then(resolve)
                            .catch(() => {
                                dialog.destroy();
                            });
                    } else if (type === 'clearTurnover') {
                        clearTurnover()
                            .then(resolve)
                            .catch(() => {
                                dialog.destroy();
                            });
                    } else {
                        unbindBankCard()
                            .then(resolve)
                            .catch(() => {
                                dialog.destroy();
                            });
                    }
                });
            },
        }) as DialogReactive;
    };

    //获取系统生成的登录密码
    const loginPasswordShow = ref(false);
    const loginPassword = ref('');
    const queryLoginPassword = async () => {
        const res = await memberResetLoginPassword(checkedRowKeys.value[0]);
        loginPassword.value = res.datas.password;
        loginPasswordShow.value = true;
    };

    //打码清零
    const clearTurnover = async () => {
        const res = await memberClearTurnover(checkedRowKeys.value[0]);
        window.$notification?.success({ title: res.message, duration: 1000 });
    };

    //解绑银行卡认证
    const unbindBankCard = async () => {
        const res = await memberUnbundleRealName(checkedRowKeys.value[0]);
        window.$notification?.success({ title: res.message, duration: 1000 });
    };
    //重置提现密码
    const resetWithdrawalPasswordShow = ref(false);
    const resetWithdrawalPasswordHandle = async () => {
        memberId.value = checkedRowKeys.value[0];
        resetWithdrawalPasswordShow.value = true;
    };

    //总计
    const createSummary: DataTableCreateSummary = () => {
        return {
            basicAgent: { value: h('span', '-') },
            referrer: { value: h('span', '-') },
            vipLevel: { value: h('span', '-') },
            phoneNumber: { value: h('span', '-') },
            memberAccount: { value: h('span', { style: { fontWeight: 'bold' } }, '总计') },
            pendingCashbackAmount: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.pendingCashbackAmount) },
            centerBalance: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.centerBalance) },
            withdrawAmount: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.withdrawAmount) },
            remainingTurnovers: { value: h('span', { style: { fontWeight: 'bold' } }, total.value?.remainingTurnovers) },
            '': { value: h('span', '-') },
            registerDate: { value: h('span', '-') },
            status: { value: h('span', '-') },
            operate: { value: h('span', '-') },
        };
    };

    //转移会员
    const transferMemberShow = ref(false);
    const transferMemberhandle = () => {
        if (!checkedRowKeys.value.length) {
            window.$message?.error(t('请选择要操作的数据'), { duration: 1000 });
            return;
        }
        dataList.value.forEach((item: any) => {
            if (item.memberId === checkedRowKeys.value[0]) {
                curItemdetail.value = item;
            }
        });
        transferMemberShow.value = true;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space vertical class="mb-10">
            <n-space inline>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员账号')">
                    <CustomInput v-model:value="params.memberAccount" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('代理线')">
                    <CustomInput v-model:value="params.basicAgent" />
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
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员状态')">
                    <n-select class="w-180" v-model:value="params.memberStatus" :options="ACCOUNTSTATUS" />
                </n-form-item>
            </n-space>
            <n-space>
                <n-button @click="handleDialog('clearTurnover')" type="info" v-auth="'clearTurnover'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('打码清零') }}
                </n-button>
                <n-button @click="handleDialog('resetLoginPassword')" type="info" v-auth="'resetLoginPassword'">
                    <template #icon><TheIcon icon="ant-design:reload-outlined" /></template>
                    {{ $t('重置登录密码') }}
                </n-button>
                <n-button @click="handleDialog('resetWithdrawalPassword')" type="info" v-auth="'resetWithdrawalPassword'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置提现密码') }}
                </n-button>
                <n-button @click="handleDialog('unbindBankCard')" type="info" v-auth="'unbindBankCard'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('解绑银行卡认证') }}
                </n-button>
                <n-button @click="addMember" type="info" v-auth="'add'">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('新增用户') }}
                </n-button>
                <n-button @click="transferMemberhandle" type="info" v-auth="'transferMember'">
                    <template #icon>
                        <TheIcon icon="ant-design:arrows-alt-outlined" />
                    </template>
                    {{ $t('转移会员') }}
                </n-button>
                <n-button class="mr-2" type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            v-model:checked-row-keys="checkedRowKeys"
            :row-key="rowKey"
            :loading="tableLoading"
            :columns="columns"
            :pagination="pagination"
            :data="dataList"
            :summary="createSummary"
            summary-placement="bottom" />
        <memberGameBalance v-model:show="memberGameBalanceShow" :walletList="walletList" :memberId="memberId" />
        <createMember v-model:show="createMemberShow" @getData="getData" :phoneList="phoneList" />
        <editMember v-model:show="editMemberShow" :curItemdetail="curItemdetail" @getData="getData" :phoneList="phoneList" />
        <resetLoginPassword :loginPassword="loginPassword" v-model:show="loginPasswordShow" @getData="getData" />
        <resetWithdrawalPassword :memberId="memberId" v-model:show="resetWithdrawalPasswordShow" @getData="getData" />
        <transferMember :curItemdetail="curItemdetail" v-model:show="transferMemberShow" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
