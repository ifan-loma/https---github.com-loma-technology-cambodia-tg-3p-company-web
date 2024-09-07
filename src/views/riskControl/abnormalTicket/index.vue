<script lang="tsx" setup>
    import { postqueryAbnormalRecords } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, NTag, type DataTableColumns } from 'naive-ui';
    import { checkOrderModal, reviewModal } from './components';

    const { t } = useI18n();

    const showDetails = ref(false);

    const status = [
        { value: '', label: t('all') },
        { value: 1, label: t('pending_confirmation') },
        { value: 2, label: t('audit_approved') },
        { value: 3, label: t('cancellation_successful') },
        { value: 4, label: t('audit_approved_for_credit') },
        { value: 5, label: t('automatic_order') },
    ];

    const params = ref<Request_API.AbonormalOrderParams>({
        pageNum: 1,
        pageSize: 20,
        memberName: '',
        memberPhone: '',
        auditStatus: '',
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
    } = useList<Request_API.AbonormalOrderParams, Request_API.AbonormalOrderRes>({
        params,
        queryMethod: postqueryAbnormalRecords,
        rangeOptions: ['dateStart', 'dateEnd'],
    });

    const handleShowDetails = (row: Request_API.AbonormalOrderRes) => {
        showDetails.value = true;
        curItemdetail.value = row;
    };

    const columns: DataTableColumns<Request_API.AbonormalOrderRes> = [
        {
            title: t('order_number'),
            key: 'betNo',
            width: 200,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('member_account_'),
            key: 'memberName',
            width: 200,
            align: 'center',
        },
        {
            title: t('phone_number'),
            key: 'memberPhone',
            width: 200,
            align: 'center',
        },
        {
            title: t('gaming_platform'),
            key: 'venueName',
            width: 200,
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
            key: 'changeAfterAmount',
            width: 150,
            align: 'center',
        },
        {
            title: t('amount_after'),
            key: 'changeAmount  ',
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
            width: 200,
            align: 'center',
            render(row) {
                let tagType = 'default';
                let tagText = '';

                switch (row.auditStatus) {
                    case 1:
                        tagType = 'warning';
                        tagText = t('pending_confirmation');
                        break;
                    case 2:
                        tagType = 'success';
                        tagText = t('audit_approved');
                        break;
                    case 3:
                        tagType = 'error';
                        tagText = t('cancellation_successful');
                        break;
                    case 4:
                        tagType = 'success';
                        tagText = t('audit_approved_for');
                        break;
                    case 5:
                        tagType = 'success';
                        tagText = t('automatic_order');
                        break;
                }

                return (
                    <NTag round type={tagType}>
                        {tagText}
                    </NTag>
                );
            },
        },
        {
            title: t('auditor'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('remarks_'),
            key: 'recordRemark',
            align: 'center',
            width: 200,
            ellipsis: { tooltip: true },
        },
        {
            title: t('operation'),
            fixed: 'right',
            key: 'status',
            align: 'center',
            width: 100,
            render(row: any) {
                return (
                    <NSpace justify="center">
                        {row.auditStatus !== 1 ? (
                            <IconButton
                                text={t('view')}
                                icon="ant-design:folder-view-outlined"
                                type="warning"
                                onClick={() => handleShowDetails(row)}
                                auth="detail"
                            />
                        ) : (
                            <IconButton
                                text={t('review')}
                                icon="ant-design:edit-outlined"
                                type="primary"
                                onClick={() => handleShowModal(row)}
                                auth="audit"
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
                <CustomInput type="text" v-model:value="params.memberName" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('phone_number')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.memberPhone" :placeholder="$t('please_enter')" />
            </n-form-item>

            <n-form-item :label="$t('status')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.auditStatus" :placeholder="$t('please_enter')" :options="status" />
            </n-form-item>
            <n-form-item :label="$t('creation_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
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
