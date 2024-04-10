<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { postqueryMerchantWalletPage } from '@/api';
    import { editModal } from './components';

    const { t } = useI18n();

    const params = ref<Request_API.generalControlWalletParams>({
        pageNum: 1,
        pageSize: 20,
        walletName: '',
        nameFlag: 1,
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
        queryMethod: postqueryMerchantWalletPage,
    });

    const columns: DataTableColumns<Request_API.generalControlWalletResult> = [
        {
            title: t('中文名称'),
            key: 'walletNameCn',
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
            key: 'walletSort',
            width: 150,
            align: 'center',
        },
        {
            title: t('PC游戏钱包图标'),
            key: 'walletImgPc',
            width: 200,
            align: 'center',
            render(row) {
                return <CustomImage src={row.walletImgPc}></CustomImage>;
            },
        },
        {
            title: t('移动端游戏钱包图标'),
            key: 'walletImgApp',
            width: 200,
            align: 'center',
            render(row) {
                return <CustomImage src={row.walletImgApp}></CustomImage>;
            },
        },
        {
            title: t('状态'),
            key: 'status',
            width: 150,
            align: 'center',
            render(row) {
                return row.walletStatus ? (
                    <NTag round type="success">
                        {t('启用')}
                    </NTag>
                ) : (
                    <NTag round type="error">
                        {t('下架')}
                    </NTag>
                );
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
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => handleShowModal(row)}
                            auth="edit"
                        />
                    </NSpace>
                );
            },
        },
    ];
    const options = [
        { value: 1, label: t('中文名称') },
        { value: 2, label: t('英文名称') },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.nameFlag" :options="options" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.walletName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-button type="primary" v-auth="'query'" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" v-auth="'query'" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <editModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" :merchantList="merchantList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
