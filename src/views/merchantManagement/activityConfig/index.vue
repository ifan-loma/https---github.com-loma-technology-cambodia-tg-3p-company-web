<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { useList, useMerchantsList } from '@/hooks';
    import { getlistActivityConfig } from '@/api';

    const { t } = useI18n();

    const params = ref<any>({
        merchantId: null,
        pageNum: 1,
        pageSize: 20,
    });

    const {
        curItemdetail,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleReset,
        handleShowModal,
        getData,
    } = useList<any, Request_API.listActivityConfigRes>({
        params,
        queryMethod: getlistActivityConfig,
    });

    const { merchantList } = useMerchantsList();

    const columns: DataTableColumns<Request_API.listActivityConfigRes> = [
        {
            title: t('商户名称'),
            key: 'merchantName',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: () => {
                return <div class="text-center">{t('活动')}</div>;
            },
            key: 'activityList',
            width: 300,
            align: 'left',
            render(row) {
                return row.activityList.map(item => (
                    <NTag type="success" size="small" key={item.activityName} class="mr-6 mb-6">
                        {item.activityName}
                    </NTag>
                ));
            },
        },
        {
            title: t('创建人'),
            key: 'createdBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('最后操作人'),
            key: 'updatedBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('最后操作时间'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('备注'),
            key: 'remarks',
            align: 'center',
            width: 200,
            ellipsis: { tooltip: true },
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
                            style={{ align: 'center' }}
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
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
        <n-space class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('商户名称')">
                <n-select class="w-180" v-model:value="params.merchantId" :options="merchantList" label-field="merchantName" value-field="id" />
            </n-form-item>
            <n-button class="mr-2" type="primary" @click="handleQuery" :loading="searchLoading">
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
            <n-button type="info" @click="handleShowModal()">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
            <n-button @click="$router.push('/merchantManagement/activityManagement')" type="primary">
                <template #icon>
                    <TheIcon icon="ant-design:setting-filled" />
                </template>
                {{ $t('活动管理') }}
            </n-button>
        </n-space>
        <CustomdataTable fixedWidth :single-line="false" :loading="tableLoading" :pagination="pagination" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" :merchantList="merchantList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
