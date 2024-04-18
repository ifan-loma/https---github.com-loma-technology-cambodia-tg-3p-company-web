<script lang="tsx" setup>
    import { gameBetAbnormalRecordQueryListPage } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, NTag, type DataTableColumns } from 'naive-ui';
    import { checkOrderModal, reviewModal } from './components';

    const { t } = useI18n();
    const showDetails = ref(false);
    const AUDITSTATUS = [
        { value: 0, label: t('全部') },
        { value: 1, label: t('待确认') },
        { value: 2, label: t('审核通过') },
        { value: 3, label: t('取消成功') },
        { value: 4, label: t('审核通过上分') },
        { value: 5, label: t('自动补单成功') },
    ];
    const STATUSCOLOR = {
        0: 'warning',
        1: 'info',
        2: 'success',
        3: 'warning',
        4: 'success',
        5: 'success',
    };

    const params = ref<Request_API.exceptionOrdersParams>({
        pageNum: 1,
        pageSize: 20,
        memberName: '',
        memberPhone: '',
        betNo: '',
        auditStatus: 0,
        dateStart: '',
        dateEnd: '',
    });

    const {
        range,
        handleupdateRange,
        tableLoading,
        curItemdetail,
        dataList,
        searchLoading,
        resetLoading,
        showModel,
        pagination,
        handleShowModal,
        handleQuery,
        handleReset,
        getData,
    } = useList<Request_API.exceptionOrdersParams, Request_API.exceptionOrdersRes>({
        params,
        queryMethod: gameBetAbnormalRecordQueryListPage,
        rangeOptions: ['dateStart', 'dateEnd'],
    });
    const handleShowDetails = (row: any) => {
        showDetails.value = true;
        curItemdetail.value = row as any;
    };

    const getAuditStatus = (row: any) => {
        const label = ref('');
        AUDITSTATUS.forEach(item => {
            if (item.value.toString() === row.toString()) {
                label.value = item.label;
            }
        });
        return label.value;
    };

    const columns: DataTableColumns<Request_API.exceptionOrdersRes> = [
        {
            title: t('订单号'),
            key: 'betNo',
            width: 180,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('会员账号'),
            key: 'memberName',
            width: 150,
            align: 'center',
        },
        {
            title: t('手机号'),
            key: 'memberPhone',
            width: 150,
            align: 'center',
        },
        {
            title: t('游戏平台'),
            key: 'gameName',
            width: 150,
            align: 'center',
        },
        {
            title: t('转账钱包'),
            key: 'fromWalletName',
            width: 150,
            align: 'center',
        },

        {
            title: t('目标钱包'),
            key: 'toWalletName',
            width: 150,
            align: 'center',
        },
        {
            title: t('账变前金额'),
            key: 'changeBeforeAmount',
            width: 150,
            align: 'center',
        },
        {
            title: t('账变金额'),
            key: 'changeAmount',
            width: 150,
            align: 'center',
        },
        {
            title: t('账变后金额'),
            key: 'changeAfterAmount  ',
            width: 150,
            align: 'center',
        },
        {
            title: t('账变时间'),
            key: 'changeDate',
            width: 200,
            align: 'center',
        },
        {
            title: t('审核时间'),
            key: 'auditDate',
            width: 200,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'auditStatus',
            width: 150,
            align: 'center',
            render(row) {
                return (
                    <NTag round type={STATUSCOLOR[row.auditStatus]}>
                        {getAuditStatus(row.auditStatus)}
                    </NTag>
                );
            },
        },
        {
            title: t('审核人'),
            key: 'auditName',
            width: 150,
            align: 'center',
        },
        {
            title: t('备注'),
            key: 'recordRemark',
            align: 'center',
            width: 150,
            ellipsis: { tooltip: true },
        },
        {
            title: t('操作'),
            fixed: 'right',
            key: 'operate',
            align: 'center',
            width: 100,
            render(row: any) {
                return (
                    <NSpace justify="center">
                        {row.auditStatus === 1 || row.auditStatus === 4 ? (
                            <IconButton
                                text={t('审核')}
                                icon="ant-design:verified-outlined"
                                type="info"
                                onClick={() => handleShowModal(row)}
                                auth="audit"
                            />
                        ) : (
                            <IconButton
                                text={t('查看')}
                                icon="ant-design:file-text-twotone"
                                type="success"
                                onClick={() => handleShowDetails(row)}
                                auth="detail"
                            />
                        )}
                    </NSpace>
                );
            },
        },
    ];
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员账号')">
                <CustomInput type="text" v-model:value="params.memberName" :placeholder="$t('请输入会员账号')" />
            </n-form-item>
            <n-form-item :label="$t('手机号')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.memberPhone" :placeholder="$t('请输入手机号')" />
            </n-form-item>
            <n-form-item :label="$t('订单号')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.betNo" :placeholder="$t('请输入订单号')" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.auditStatus" :placeholder="$t('请输入')" :options="AUDITSTATUS" />
            </n-form-item>
            <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button v-auth="'query'" type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button v-auth="'query'" type="warning" @click="handleReset" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <reviewModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
        <checkOrderModal v-model:show="showDetails" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
