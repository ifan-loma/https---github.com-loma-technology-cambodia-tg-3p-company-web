<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-04-06 10:13:24
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentAudit\index.vue
-->
<script lang="tsx" setup>
    import { postgetAllAgentOverflowAuditListing } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace, NTag } from 'naive-ui';
    import { audit } from './components';

    const { t } = useI18n();
    const stateList = [
        { value: '', label: t('全部') },
        { value: 0, label: t('待审核') },
        { value: 1, label: t('审核通过') },
        { value: 2, label: t('审核拒绝') },
    ];

    const params = ref<Request_API.GetAllAgentOverflowAuditListingParams>({
        pageNum: 1,
        pageSize: 20,
        agentAccountName: '',
        state: '',
        requestTimeFrom: '',
        requestTimeTo: '',
    });

    const {
        handleShowModal,
        getData,
        showModel,
        curItemdetail,
        range,
        tableLoading,
        handleReset,
        pagination,
        searchLoading,
        handleQuery,
        resetLoading,
        handleupdateRange,
        dataList,
    } = useList<Request_API.GetAllAgentOverflowAuditListingParams, Request_API.GetAllAgentOverflowAuditListingRes>({
        params,
        queryMethod: postgetAllAgentOverflowAuditListing,
        rangeOptions: ['requestTimeFrom', 'requestTimeTo'],
    });

    const createColumns = ({ review }: { review: (rowData: any) => void }): DataTableColumns<Request_API.GetAllAgentOverflowAuditListingRes> => {
        return [
            {
                title: t('订单号'),
                key: 'orderNumber',
                align: 'center',
                width: 200,
                fixed: 'left',
            },
            {
                title: t('代理账号'),
                key: 'agentAccName',
                align: 'center',
                width: 200,
            },
            {
                title: t('层级'),
                key: 'agentHierarchy',
                align: 'center',
                width: 150,
            },
            {
                title: t('已交押金'),
                key: 'depositAmount',
                align: 'center',
                width: 200,
            },
            {
                title: t('社交账号类型'),
                key: 'socialAccountType',
                align: 'center',
                width: 150,
            },
            {
                title: t('社交账号'),
                key: 'socialAccount',
                align: 'center',
                width: 200,
            },
            {
                title: t('申请时间'),
                key: 'registeredTime',
                align: 'center',
                width: 200,
            },
            {
                title: t('状态'),
                key: '',
                align: 'center',
                width: 150,
                render(row) {
                    switch (row.state) {
                        case 0:
                            return (
                                <NTag round type="warning">
                                    {t('待审核')}
                                </NTag>
                            );
                        case 1:
                            return (
                                <NTag round type="success">
                                    {t('审核通过')}
                                </NTag>
                            );
                        case 2:
                            return (
                                <NTag round type="error">
                                    {t('审核拒绝')}
                                </NTag>
                            );
                    }
                },
            },
            {
                title: t('审核人'),
                key: 'updatedBy',
                align: 'center',
                width: 150,
            },
            {
                title: t('审核时间'),
                key: 'reviewTime',
                align: 'center',
                width: 200,
            },
            {
                title: t('备注'),
                key: 'remarks',
                align: 'center',
                width: 150,
                ellipsis: {
                    tooltip: true,
                },
            },
            {
                title: t('操作'),
                fixed: 'right',
                key: 'state',
                align: 'center',
                width: 80,
                render(row: any) {
                    return row.state === 0 ? (
                        <NSpace justify="center">
                            <IconButton text={t('审核')} icon="ant-design:profile" type="warning" onClick={() => handleShowModal(row)} auth="audit" />
                        </NSpace>
                    ) : null;
                },
            },
        ];
    };
    const columns = createColumns({
        review(rowData: any) {
            auditShow.value = true;
        },
    });

    const auditShow = ref(false);
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentAccountName" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.state" :options="stateList" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('申请时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <audit v-model:show="showModel" @getData="getData" :dataList="dataList" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
