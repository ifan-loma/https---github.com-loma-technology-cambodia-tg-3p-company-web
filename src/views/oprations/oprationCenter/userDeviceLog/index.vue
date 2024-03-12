<script lang="tsx">
    export default {
        name: 'userDevice',
    };
</script>
<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import { addressBook } from './component';
    import { useList } from '@/hooks';
    import { getfindAllMerchant } from '@/api';
    import { TheIcon, IconButton } from '@/components/custom/index';

    const { t } = useI18n();

    const status = [
        { value: '', label: t('全部') },
        { value: 1, label: t('成功') },
        { value: 0, label: t('失败') },
    ];
    const terminalList = [
        { value: '', label: t('全部') },
        { value: 1, label: t('PC') },
        { value: 2, label: t('IOS_APP') },
        { value: 2, label: t('IOS_H5') },
        { value: 2, label: t('Android_APP') },
        { value: 2, label: t('Android_H5') },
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

    const {
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleReset,
        handleupdateRange,
        handleShowModal,
        curItemdetail,
        showModel,
    } = useList<Request_API.merchantListParams, Request_API.merchantListRes | Request_API.MerchantCompleteDataRes>({
        params,
        queryMethod: getfindAllMerchant,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
    });

    const columns: DataTableColumns<Request_API.merchantListRes> = [
        {
            title: t('设备厂商'),
            key: 'merchantName',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('设备型号'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('udid'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 150,
        },
        {
            title: t('IP'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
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
                            text={t('通讯录')}
                            icon="ant-design:book-twotone"
                            type="primary"
                            loading={row.loading}
                            onClick={() => handleShowModal(row)}
                        />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('IP')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.searchInput" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('设备型号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.searchInput" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('操作时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>

            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" :remote="true" />
        <addressBook v-model:show="showModel" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
