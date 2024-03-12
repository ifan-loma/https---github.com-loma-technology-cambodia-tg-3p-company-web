<script lang="tsx">
    export default {
        name: 'gameVenueManagement',
    };
</script>
<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { addModal } from './components';
    import { useList, useGameCategoryList, useGameVenueWalletList, usekeepAlive } from '@/hooks';
    import { getGameVenueList } from '@/api';

    const { t } = useI18n();

    const router = useRouter();

    interface Params {
        gameVenueName: string;
    }

    const params = ref({
        gameVenueName: '',
        pageNum: 1,
        pageSize: 20,
    });

    const { allGameCategoryList } = useGameCategoryList();

    const { gameVenueWalletList } = useGameVenueWalletList();

    const {
        tableLoading,
        curItemdetail,
        dataList,
        searchLoading,
        resetLoading,
        pagination,
        showModel,
        handleShowModal,
        handleQuery,
        handleReset,
        getData,
    } = useList<Params, Request_API.GameVenue>({
        params,
        queryMethod: getGameVenueList,
    });

    const columns: DataTableColumns<Request_API.GameVenue> = [
        {
            title: t('中文名称'),
            key: 'gameVenueNameCn',
            width: 200,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('英文名称'),
            key: 'gameVenueNameEn',
            width: 200,
            align: 'center',
        },
        {
            title: t('所属分类'),
            key: 'gameCategoryId',
            width: 150,
            align: 'center',
            render(row) {
                const item = allGameCategoryList.value.find(item => item.id === row.gameCategoryId);
                return item ? item.categoryNameCn : '-';
            },
        },
        {
            title: t('排序'),
            key: 'sort',
            width: 100,
            align: 'center',
            render(row) {
                return row.sort;
            },
        },
        {
            title: t('状态'),
            key: 'merchantStatus',
            width: 150,
            align: 'center',
            render(row) {
                return row.merchantStatus === 0 ? (
                    <NTag type="success">{t('启用')}</NTag>
                ) : row.merchantStatus === 1 ? (
                    <NTag type="warning">{t('维护中')}</NTag>
                ) : (
                    <NTag type="error">{t('下架')}</NTag>
                );
            },
        },
        {
            title: t('PC游戏图标'),
            key: 'gameImgPc',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.gameImgPc}></CustomImage>;
            },
        },
        {
            title: t('移动端游戏图标'),
            key: 'gameImgApp',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.gameImgApp}></CustomImage>;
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
            title: t('场馆费'),
            key: 'gameRebate',
            width: 100,
            align: 'center',
            render(row) {
                return row.gameRebate ? <div>{`${row.gameRebate}%`}</div> : '-';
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
                            text={t('查看')}
                            auth="details"
                            icon="ant-design:folder-view-outlined"
                            type="warning"
                            onClick={() =>
                                router.push({
                                    path: '/gameManagement/allGameManagement',
                                    query: { id: row.id },
                                })
                            }
                        />
                        <IconButton text={t('编辑')} icon="ant-design:edit-outlined" type="info" onClick={() => handleShowModal(row)} auth="edit" />
                    </NSpace>
                );
            },
        },
    ];

    usekeepAlive('gameVenueManagement', 'allGameManagement');
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('场馆名称')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-button type="primary" v-auth="'query'" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" v-auth="'query'" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable fixedWidth :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <addModal
            v-model:show="showModel"
            @getData="getData"
            :dataList="dataList"
            :curItemdetail="curItemdetail"
            :allGameCategoryList="allGameCategoryList"
            :gameVenueWalletList="gameVenueWalletList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
