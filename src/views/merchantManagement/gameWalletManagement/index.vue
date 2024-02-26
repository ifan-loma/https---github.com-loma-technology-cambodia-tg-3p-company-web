<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { useList, useMerchantsList } from '@/hooks';
    import { postgeneralControlWalletList } from '@/api';
    import { addModal } from './components';

    const { t } = useI18n();

    const params = ref<Request_API.generalControlWalletParams>({
        pageNum: 1,
        pageSize: 20,
        walletNameZh: '',
    });

    const {
        curItemdetail,
        showModel,
        dataList,
        searchLoading,
        resetLoading,
        pagination,
        tableLoading,
        handleQuery,
        handleReset,
        handleShowModal,
        getData,
    } = useList<Request_API.generalControlWalletParams, Request_API.generalControlWalletResult>({
        params,
        queryMethod: postgeneralControlWalletList,
    });

    const { merchantList } = useMerchantsList();

    const columns: DataTableColumns<Request_API.generalControlWalletResult> = [
        {
            title: t('中文名称'),
            key: 'walletNameZh',
            width: 200,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('英文名称'),
            key: 'walletNameEn',
            width: 200,
            align: 'center',
        },
        {
            title: t('排序'),
            key: 'sort',
            width: 150,
            align: 'center',
        },
        {
            title: t('PC游戏钱包图标'),
            key: 'pcGameIconsUrl',
            width: 200,
            align: 'center',
            render(row) {
                return <CustomImage src={row.pcGameIconsUrl}></CustomImage>;
            },
        },
        {
            title: t('移动端游戏钱包图标'),
            key: 'mobileterminalGameIconsUrl',
            width: 200,
            align: 'center',
            render(row) {
                return <CustomImage src={row.mobileterminalGameIconsUrl}></CustomImage>;
            },
        },
        {
            title: t('状态'),
            key: 'status',
            width: 150,
            align: 'center',
            render(row) {
                return row.status ? <NTag type="success">{t('启用')}</NTag> : <NTag type="error">{t('下架')}</NTag>;
            },
        },
        {
            title: t('最后更新人'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('最后更新时间'),
            key: 'updatedTime',
            width: 200,
            align: 'center',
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
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('钱包名称')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.walletNameZh" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-button color="#149f63" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" color="#ef9f1d" :loading="resetLoading">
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
        </n-space>
        <CustomdataTable fixedWidth :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <addModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" :merchantList="merchantList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
