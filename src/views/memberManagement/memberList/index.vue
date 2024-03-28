<script lang="tsx" setup>
    import { queryMemberList, updateMemberStatus } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DialogReactive, NBadge, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { addModal, editModal, resetPasswordModal } from './components';

    const { t } = useI18n();
    const router = useRouter();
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
    const showadd = ref(false);

    const showReset = ref(false);

    const checkedrowkeys = ref<Array<number>>([]);

    const currencyList = [];

    const {
        range,
        curItemdetail,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        rowKey,
        handleQuery,
        handleReset,
        getData,
        handleupdateRange,
    } = useList<Request_API.memberListParams, Request_API.memberListRes[]>({
        params,
        queryMethod: queryMemberList,
        rangeOptions: ['registrationDateStart', 'registrationDateEnd'],
    });

    const handleShowDetails = (row: Request_API.memberListRes) => {
        router.push('/memberManagement/memberListDetails/' + row.memberId);
    };

    const columns: DataTableColumns<Request_API.memberListRes> = [
        {
            type: 'selection',
            multiple: false,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('会员账号'),
            key: 'memberAccount',
            align: 'center',
            fixed: 'left',
            width: 180,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NBadge dot type={row.status.toString() === '0' ? 'error' : 'success'} processing />
                        <span>{row.memberAccount}</span>
                    </NSpace>
                );
            },
        },
        {
            title: t('基础代理'),
            key: 'basicAgent',
            align: 'center',
            width: 140,
            render(row) {
                return (
                    <NButton text type="success">
                        {{ default: () => row.basicAgent ?? '-' }}
                    </NButton>
                );
            },
        },
        {
            title: t('推荐人'),
            key: 'referrer',
            align: 'center',
            width: 120,
        },
        {
            title: t('VIP等级'),
            key: 'vipLevel',
            align: 'center',
            width: 120,
        },
        {
            title: t('手机号'),
            key: 'phoneNumber',
            align: 'center',
            width: 140,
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
            width: 160,
        },
        {
            title: t('待领取洗码'),
            key: 'pendingCashbackAmount',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NButton text type="success">
                        {{ default: () => row.pendingCashbackAmount ?? '-' }}
                    </NButton>
                );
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
            width: 100,
            render() {
                return (
                    <NButton text type="success">
                        {{ default: () => t('查询') }}
                    </NButton>
                );
            },
        },
        {
            title: t('注册时间'),
            key: 'registerDate',
            align: 'center',
            width: 170,
        },

        {
            title: t('会员状态'),
            key: 'status',
            align: 'center',
            width: 120,
            render(row: any) {
                return (
                    <NSwitch checked-value={1} unchecked-value={0} value={row.status} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('正常'), unchecked: () => t('冻结') }}
                    </NSwitch>
                );
            },
        },

        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton text={t('编辑')} icon="ant-design:edit-outlined" type="primary" onClick={() => handleShowModal(row)} />
                        <IconButton text={t('详情')} icon="ant-design:profile" type="warning" onClick={() => handleShowDetails(row)} />
                    </NSpace>
                );
            },
        },
    ];

    const handleShowModal = async (item: Request_API.memberListRes) => {
        console.log(item);
    };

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

    const handleDialog = (type: string) => {
        if (!checkedrowkeys.value.length) {
            window.$message?.error(t('请选择要操作的数据'), { duration: 1000 });
            return;
        }
        const content = (() => {
            switch (type) {
                case 'adjust':
                    return t('确定将此用户打码量清零吗？');
                case 'reset':
                    return t('确定重置该账号登录密码？');
                case 'withdraw':
                    return t('确定重置此用户提现密码吗？');
                case 'unbind':
                    return t('确定解除该用户银行卡实名？');
            }
        })();
        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: content,
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    type === 'reset' || type === 'withdraw' ? (showReset.value = true) : type === 'adjust' ? adjust() : unwind();
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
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
                <n-form-item label-placement="left" :show-feedback="false">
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
                </n-form-item>
            </n-space>
            <n-space>
                <n-button @click="handleDialog('reset')" type="info">
                    <template #icon><TheIcon icon="ant-design:reload-outlined" /></template>
                    {{ $t('重置登录密码') }}
                </n-button>
                <n-button @click="handleDialog('withdraw')" type="info">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置提现密码') }}
                </n-button>
                <n-button @click="handleDialog('unbind')" type="info">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('解绑银行卡认证') }}
                </n-button>
                <n-button @click="handleDialog('add')" type="info">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('新增用户') }}
                </n-button>
                <n-button @click="handleDialog('transfer')" type="info">
                    <template #icon>
                        <TheIcon icon="ant-design:arrows-alt-outlined" />
                    </template>
                    {{ $t('转移会员') }}
                </n-button>
                <n-button @click="handleDialog('adjust')" type="info">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('打码清零') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            v-model:checked-row-keys="checkedrowkeys"
            fixedWidth
            :single-line="false"
            :rowKey="rowKey"
            :loading="tableLoading"
            :columns="columns"
            :pagination="pagination"
            :data="dataList"
            :remote="true" />
        <editModal
            v-model:show="showModel"
            :curItemdetail="curItemdetail"
            @getData="getData"
            :currencyList="currencyList"
            :acitvitiesList="acitvitiesList" />
        <addModal
            v-model:show="showadd"
            @getData="getData"
            :_getfindMerchantCompleteData="_getfindMerchantCompleteData"
            :currencyList="currencyList"
            :acitvitiesList="acitvitiesList" />
        <resetPasswordModal :curItemdetail="curItemdetail" v-model:show="showReset" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
