<script lang="tsx">
    export default {
        name: 'merchantList',
    };
</script>
<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NButton, NSpace, NTag, NSwitch } from 'naive-ui';
    import { useList, useCurrencyList, useAcitvityList, usekeepAlive, useClipboard } from '@/hooks';
    import { addModal, editModal, resetPasswordModal } from './components';
    import {
        getfindAllMerchant,
        putMerchantupdateStatus,
        getcountMerchantMember,
        getfindMerchantCompleteData,
        postbatchturnoff2FA,
        postbatchReset2FA,
    } from '@/api';
    import { TheIcon, IconButton } from '@/components/custom/index';

    const { t } = useI18n();
    const { copy } = useClipboard();
    const router = useRouter();

    const terminalList = [
        { value: '', label: t('全部') },
        { value: 1, label: t('后台') },
        { value: 2, label: t('IOS_APP') },
        { value: 2, label: t('IOS_H5') },
        { value: 2, label: t('IOS') },
        { value: 2, label: t('Android_APP') },
        { value: 2, label: t('Android_H5') },
        { value: 2, label: t('PC_H5') },
    ];
    const accountStatus = [
        { value: '', label: t('全部') },
        { value: 1, label: t('正常') },
        { value: 2, label: t('登录锁定') },
        { value: 3, label: t('游戏锁定') },
        { value: 4, label: t('充提锁定') },
    ];

    const params = ref<Request_API.merchantListParams>({
        creationTimeFrom: '',
        creationTimeTo: '',
        status: '',
        searchInput: '',
        searchType: 1,
        page: 1,
        limit: 20,
    });
    const showadd = ref(false);

    const showReset = ref(false);

    const checkedrowkeys = ref<Array<number>>([]);

    const countMerchantMember = ref<Request_API.countMerchantMemberRes>({
        totalMember: 0,
        totalMerchant: 0,
    });
    const { currencyList } = useCurrencyList();
    const { acitvitiesList } = useAcitvityList();

    const {
        range,
        curItemdetail,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        exportLoading,
        resetLoading,
        pagination,
        rowKey,
        handleQuery,
        handleReset,
        handleExporttable,
        getData,
        handleupdateRange,
    } = useList<Request_API.merchantListParams, Request_API.merchantListRes | Request_API.MerchantCompleteDataRes>({
        params,
        queryMethod: getfindAllMerchant,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
    });

    const handleShowDetails = (row: Request_API.merchantListRes) => {
        router.push('/memberManagement/memberListDetails/' + row.id);
    };

    const columns: DataTableColumns<Request_API.merchantListRes> = [
        {
            type: 'selection',
            multiple: false,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('会员账号'),
            key: 'merchantName',
            align: 'center',
            width: 200,
            fixed: 'left',
            render(row) {
                return (
                    <div class="flex relative">
                        <div class="ml-10 f-c-c">
                            <n-badge dot color="green" processing />
                        </div>
                        <div class="flex-1 f-c-c">{row.merchantName}</div>
                        {/* <div class="flex-1 f-c-c">
                            <n-badge dot color="green">
                                {row.merchantName}
                            </n-badge>
                        </div> */}
                        <n-button quaternary circle type="info" onClick={() => copy(row.merchantName)}>
                            {{
                                icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                            }}
                        </n-button>
                    </div>
                );
            },
        },
        {
            title: t('会员姓名'),
            key: 'merchantCode',
            align: 'center',
            width: 200,
            render(row) {
                return (
                    <div class="flex">
                        <div class="flex-1 f-c-c">{row.merchantName}</div>
                        <n-button quaternary circle type="info" onClick={() => copy(row.merchantName)}>
                            {{
                                icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                            }}
                        </n-button>
                    </div>
                );
            },
        },
        {
            title: t('基础代理'),
            key: 'merchantCode',
            align: 'center',
            width: 200,
            render(row) {
                return (
                    <div class="flex">
                        <div class="flex-1 f-c-c">{row.merchantName}</div>
                        <n-button quaternary circle type="info" onClick={() => copy(row.merchantName)}>
                            {{
                                icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                            }}
                        </n-button>
                    </div>
                );
            },
        },
        {
            title: t('账号状态'),
            key: 'status',
            align: 'center',
            width: 150,
            render(row) {
                return row.status ? <NTag type="success">{t('启用')}</NTag> : <NTag type="error">{t('下架')}</NTag>;
            },
        },
        {
            title: t('推荐人'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('VIP等级'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('手机号'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('中心余额'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('可提款金额'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('待领取洗码'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('剩余打码量'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('游戏余额'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('注册时间'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },

        {
            title: t('商户状态'),
            key: 'status',
            align: 'center',
            width: 100,
            render(row) {
                return <NSwitch value={row.status} onUpdateValue={() => handleStatus(row)} />;
                // return row.status ? <NTag type="success">{t('开启')}</NTag> : <NTag type="error"> {t('停用')}</NTag>;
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
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            loading={row.loading}
                            onClick={() => handleShowModal(row)}
                        />
                        <IconButton text={t('详情')} icon="ant-design:profile" type="warning" onClick={() => handleShowDetails(row)} />
                    </NSpace>
                );
            },
        },
    ];

    const handleShowModal = async (row: Request_API.merchantListRes) => {
        curItemdetail.value = row;
        row.loading = true;
        try {
            await _getfindMerchantCompleteData(row.id);
        } finally {
            row.loading = false;
        }
    };

    const handleStatus = (row: Request_API.merchantListRes) => {
        if (row.status) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('禁用后，该商户后台无法登录，客户端不可使用(维护状态)'),
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        row.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('提示'),
                content: t('确定要启用该商户吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await putMerchantupdateStatus({ params: { merchantId: row.id, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                        row.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const _getfindMerchantCompleteData = async (id: number) => {
        const { datas } = await getfindMerchantCompleteData(id);
        curItemdetail.value = datas;
        curItemdetail.value.id = id;
        showModel.value = true;
    };

    const _getcountMerchantMember = async () => {
        const {
            datas: { data },
        } = await getcountMerchantMember();
        countMerchantMember.value = data || {
            totalMember: 0,
            totalMerchant: 0,
        };
    };

    _getcountMerchantMember();

    usekeepAlive('merchantList', 'merchantListDetails');

    const adjust = async () => {
        await postbatchturnoff2FA({ params: checkedrowkeys.value });
        getData();
        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
    };
    const unwind = async () => {
        await postbatchturnoff2FA({ params: checkedrowkeys.value });
        getData();
        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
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
    const onlyAllowNumber = (value: string) => {
        return !value || /^\d*$/.test(value);
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space vertical class="mb-10">
            <n-space inline>
                <n-form-item :label="$t('注册时间')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员账号')">
                    <n-input v-model:value="params.searchInput" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员姓名')">
                    <n-input v-model:value="params.searchInput" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('账号状态')">
                    <n-select class="w-180" v-model:value="params.onlineStatus" :options="accountStatus" />
                </n-form-item>
                <n-form-item :label="$t('最后登录时间')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-form-item :label="$t('VIP等级')" label-placement="left" :show-feedback="false">
                    <n-input class="!w-100" :placeholder="t('最小数值')" v-model:value="params.minAmount" :allow-input="onlyAllowNumber" />
                    <span class="ml-4 mr-4">--</span>
                    <n-input class="!w-100" :placeholder="t('最大数值')" v-model:value="params.maxAmount" :allow-input="onlyAllowNumber" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('基层代理')">
                    <n-input v-model:value="params.searchInput" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('注册终端')">
                    <n-select class="w-180" v-model:value="params.onlineStatus" :options="terminalList" />
                </n-form-item>
                <n-form-item :label="$t('离线天数')" label-placement="left" :show-feedback="false">
                    <n-input class="!w-100" :placeholder="t('最小数值')" v-model:value="params.minAmount" :allow-input="onlyAllowNumber" />
                    <span class="ml-4 mr-4">--</span>
                    <n-input class="!w-100" :placeholder="t('最大数值')" v-model:value="params.maxAmount" :allow-input="onlyAllowNumber" />
                </n-form-item>
            </n-space>
            <n-space>
                <n-button @click="handleDialog('reset')" type="primary">
                    <template #icon><TheIcon icon="ant-design:reload-outlined" /></template>
                    {{ $t('重置登录密码') }}
                </n-button>
                <n-button @click="handleDialog('withdraw')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置提现密码') }}
                </n-button>
                <n-button @click="handleDialog('unbind')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('解绑银行卡认证') }}
                </n-button>
                <n-button @click="handleDialog('add')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('新增用户') }}
                </n-button>
                <n-button @click="handleDialog('transfer')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:arrows-alt-outlined" />
                    </template>
                    {{ $t('转移会员') }}
                </n-button>
                <n-button @click="handleDialog('adjust')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('打码清零') }}
                </n-button>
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
                <n-button type="default" :loading="exportLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('导出') }}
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
