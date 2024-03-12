<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NText } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { postfindBlackListIps } from '@/api';
    import { useList, useLoading } from '@/hooks';

    const { t } = useI18n();

    const router = useRouter();

    const params = ref<Request_API.FundSearchParams>({
        pageNum: 1,
        pageSize: 20,
        startTime: '',
        endTime: '',
        orderNumber: '',
        memberAccount: '',
        lockedStatus: '',
        orderStatus: '',
        auditInstance: 1,
    });

    const ORDER_STATUS = [
        { value: '', label: t('全部') },
        { value: 0, label: t('已出款') },
        { value: 1, label: t('一审拒绝') },
        { value: 2, label: t('二审拒绝') },
        { value: 3, label: t('出款拒绝') },
    ];

    const { loading: firstLoading, setLoading: setFirstLoading } = useLoading();

    const { loading: secondLoading, setLoading: setSecondLoading } = useLoading();

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleupdateRange, getData } = useList<
        Request_API.FundSearchParams,
        Request_API.Fund
    >({
        params,
        queryMethod: postfindBlackListIps,
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns<Request_API.Fund> = [
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('查看')}
                            auth="details"
                            icon="ant-design:folder-view-outlined"
                            type="warning"
                            onClick={() => router.push('/fundsManagement/FundingAuditRecord/RecordOfMembersManualIncreaseAudit/' + 1)}
                        />
                    </NSpace>
                );
            },
        },
        {
            title: t('订单号'),
            key: 'orderNumber',
            align: 'center',
            width: 150,
        },
        {
            title: t('会员账号'),
            key: 'account',
            align: 'center',
            width: 150,
        },
        {
            title: t('会员姓名'),
            key: 'name',
            align: 'center',
            width: 150,
        },
        {
            title: t('订单状态'),
            key: 'orderStatus',
            align: 'center',
            width: 150,
        },
        {
            title: t('是否为首提'),
            key: 'isFirstWithdrawal',
            align: 'center',
            width: 150,
        },
        {
            title: t('提款金额'),
            key: 'withdrawalAmount',
            align: 'center',
            width: 150,
            render(row) {
                return row.withdrawalAmount ? row.withdrawalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('提款金额'),
            key: 'withdrawalFee',
            align: 'center',
            width: 150,
            render(row) {
                return row.withdrawalAmount ? row.withdrawalAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') : '-';
            },
        },
        {
            title: t('出款渠道'),
            key: 'disbursementChannel',
            align: 'center',
            width: 150,
        },
        {
            title: t('申请时间'),
            key: 'createdAt',
            align: 'center',
            width: 150,
        },
        {
            title: t('审核人'),
            key: 'auditedBy',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NSpace vertical>
                        <NText>{t('一审')}:</NText>
                        <NText>{t('二审')}:</NText>
                    </NSpace>
                );
            },
        },
        {
            title: t('审核时间'),
            key: 'auditedTime',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NSpace vertical>
                        <NText>{t('一审')}:</NText>
                        <NText>{t('二审')}:</NText>
                    </NSpace>
                );
            },
        },
        {
            title: t('审核用时'),
            key: 'timeConsumption',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NSpace vertical>
                        <NText>{t('一审')}:</NText>
                        <NText>{t('二审')}:</NText>
                    </NSpace>
                );
            },
        },
        {
            title: t('备注'),
            key: 'remark',
            align: 'center',
            width: 150,
            render(row) {
                return (
                    <NSpace vertical>
                        <NText>{t('一审')}:</NText>
                        <NText>{t('二审')}:</NText>
                    </NSpace>
                );
            },
        },
    ];

    const getDataList = async (auditInstance: number) => {
        try {
            switch (auditInstance) {
                case 1:
                    params.value.auditInstance = 1;
                    setFirstLoading(false);
                    break;
                case 2:
                    params.value.auditInstance = 2;
                    setSecondLoading(false);
                    break;
            }
            await getData();
        } finally {
            switch (auditInstance) {
                case 1:
                    setFirstLoading(false);
                    break;
                case 2:
                    setSecondLoading(false);
                    break;
            }
        }
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('申请时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('订单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.orderNumber" />
            </n-form-item>
            <n-form-item :label="$t('会员账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberAccount" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.lockedStatus" :options="ORDER_STATUS" />
            </n-form-item>
            <n-button class="mr-2" color="#149f63" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" color="#ef9f1d" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <n-space class="mb-10">
            <n-space>
                <n-button type="info" :secondary="params.auditInstance !== 1" @click="getDataList(1)" :loading="firstLoading">
                    <!-- <template #icon>
                        <TheIcon icon="ant-design:appstore-outlined" :size="16" />
                    </template> -->
                    {{ $t('第一审') }}
                </n-button>
                <n-button type="info" :secondary="params.auditInstance !== 2" @click="getDataList(2)" :loading="secondLoading">
                    <!-- <template #icon>
                        <TheIcon icon="ant-design:clock-circle-outlined" :size="16" />
                    </template> -->
                    {{ $t('第二审') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
        <!-- <addEditModal v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" /> -->
    </CommonPage>
</template>

<style lang="scss" scoped></style>
