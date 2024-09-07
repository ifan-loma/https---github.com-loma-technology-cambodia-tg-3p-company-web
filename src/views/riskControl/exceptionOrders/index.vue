<script lang="tsx" setup>
    import { gameBetAbnormalRecordQueryListPage } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, NTag, type DataTableColumns } from 'naive-ui';
    import { checkOrderModal, reviewModal } from './components';

    const { t } = useI18n();
    const showDetails = ref(false);
    const AUDITSTATUS = [
        { value: 0, label: t('all') },
        { value: 1, label: t('pending_confirmation') },
        { value: 2, label: t('audit_approved') },
        { value: 3, label: t('cancellation_successful') },
        { value: 4, label: t('audit_approved_for') },
        { value: 5, label: t('automatic_order') },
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
            title: t('order_number'),
            key: 'betNo',
            width: 180,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('member_account_'),
            key: 'memberName',
            width: 150,
            align: 'center',
        },
        {
            title: t('phone_number'),
            key: 'memberPhone',
            width: 150,
            align: 'center',
        },
        {
            title: t('gaming_platform'),
            key: 'gameName',
            width: 150,
            align: 'center',
        },
        {
            title: t('transfer_wallet'),
            key: 'fromWalletName',
            width: 150,
            align: 'center',
        },

        {
            title: t('target_wallet'),
            key: 'toWalletName',
            width: 150,
            align: 'center',
        },
        {
            title: t('amount_before'),
            key: 'changeBeforeAmount',
            width: 150,
            align: 'center',
        },
        {
            title: t('amount_changed'),
            key: 'changeAmount',
            width: 150,
            align: 'center',
        },
        {
            title: t('amount_after'),
            key: 'changeAfterAmount  ',
            width: 150,
            align: 'center',
        },
        {
            title: t('change_time'),
            key: 'changeDate',
            width: 200,
            align: 'center',
        },
        {
            title: t('audit_time'),
            key: 'auditDate',
            width: 200,
            align: 'center',
        },
        {
            title: t('status'),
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
            title: t('auditor'),
            key: 'auditName',
            width: 150,
            align: 'center',
        },
        {
            title: t('remarks_'),
            key: 'recordRemark',
            align: 'center',
            width: 150,
            ellipsis: { tooltip: true },
        },
        {
            title: t('operation'),
            fixed: 'right',
            key: 'operate',
            align: 'center',
            width: 100,
            render(row: any) {
                return (
                    <NSpace justify="center">
                        {row.auditStatus === 1 || row.auditStatus === 4 ? (
                            <IconButton
                                text={t('review')}
                                icon="ant-design:verified-outlined"
                                type="info"
                                onClick={() => handleShowModal(row)}
                                auth="audit"
                            />
                        ) : (
                            <IconButton
                                text={t('view')}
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
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('member_account_')">
                <CustomInput type="text" v-model:value="params.memberName" :placeholder="$t('please_enter_the_member')" />
            </n-form-item>
            <n-form-item :label="$t('phone_number')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.memberPhone" :placeholder="$t('please_enter_the_phone')" />
            </n-form-item>
            <n-form-item :label="$t('order_number')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.betNo" :placeholder="$t('please_enter_the_order')" />
            </n-form-item>
            <n-form-item :label="$t('status')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.auditStatus" :placeholder="$t('please_enter')" :options="AUDITSTATUS" />
            </n-form-item>
            <n-form-item :label="$t('creation_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button v-auth="'query'" type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button v-auth="'query'" type="warning" @click="handleReset" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <reviewModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
        <checkOrderModal v-model:show="showDetails" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
