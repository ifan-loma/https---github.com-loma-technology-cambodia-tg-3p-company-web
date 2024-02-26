<script lang="tsx">
    export default {
        name: 'merchantList',
    };
</script>
<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NButton, NSpace, NTag, NSwitch } from 'naive-ui';
    import { useList, useCurrencyList, useAcitvityList, usekeepAlive } from '@/hooks';
    import { addModal, editModal } from './components';
    import { getfindAllMerchant, putMerchantupdateStatus, getcountMerchantMember, getfindMerchantCompleteData } from '@/api';
    import { TheIcon, IconButton } from '@/components/custom/index';

    const { t } = useI18n();
    const router = useRouter();

    const memberStatus = [
        { value: '', label: t('全部') },
        { value: 1, label: t('正常') },
        { value: 0, label: t('冻结') },
    ];
    const onlineStatus = [
        { value: '', label: t('全部') },
        { value: 1, label: t('在线') },
        { value: 2, label: t('离线') },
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
        resetLoading,
        pagination,

        handleQuery,
        handleReset,
        getData,
        handleupdateRange,
    } = useList<Request_API.merchantListParams, Request_API.merchantListRes | Request_API.MerchantCompleteDataRes>({
        params,
        queryMethod: getfindAllMerchant,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
    });

    const handleShowDetails = (row: Request_API.merchantListRes) => {
        router.push('/merchantManagement/merchantListDetails/' + row.id);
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
        },
        {
            title: t('所属商户'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('基础代理'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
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
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space vertical class="mb-10">
            <n-space inline>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员账号')">
                    <n-input v-model:value="params.searchInput" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('代理线')">
                    <n-input v-model:value="params.searchInput" />
                </n-form-item>
                <n-form-item :label="$t('注册时间')" label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :start-placeholder="$t('开始日期')"
                        :end-placeholder="$t('结束日期')"
                        @update:formatted-value="handleupdateRange" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('在线状态')">
                    <n-select class="w-180" v-model:value="params.onlineStatus" :options="onlineStatus" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('在线状态')">
                    <n-select class="w-180" v-model:value="params.onlineStatus" :options="memberStatus" />
                </n-form-item>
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
                <!-- <n-button type="info" @click="showadd = true">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('新增') }}
                </n-button> -->
            </n-space>
            <n-space class="mt-10">
                <label class="text-15">{{ $t('操作') }}:</label>
                <n-button @click="handleGoogleAuth('open')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('打码清零') }}
                </n-button>
                <n-button @click="handleGoogleAuth('close')" type="primary">
                    <template #icon><TheIcon icon="ant-design:reload-outlined" /></template>
                    {{ $t('重置登录密码') }}
                </n-button>
                <n-button @click="handleGoogleAuth('reset')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置提现密码') }}
                </n-button>
                <n-button @click="handleGoogleAuth('reset')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('解绑银行卡认证') }}
                </n-button>
                <n-button @click="handleGoogleAuth('reset')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('新增用户') }}
                </n-button>
                <n-button @click="handleGoogleAuth('reset')" type="primary">
                    <template #icon>
                        <TheIcon icon="ant-design:arrows-alt-outlined" />
                    </template>
                    {{ $t('转移会员') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"></CustomdataTable>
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
    </CommonPage>
</template>

<style lang="scss" scoped></style>
