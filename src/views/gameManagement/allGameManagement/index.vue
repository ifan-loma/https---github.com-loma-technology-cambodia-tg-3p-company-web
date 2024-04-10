<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { addModal } from './components';
    import { useList, useGameCategoryList } from '@/hooks';
    import { useGameVenueStore } from '@/store';
    import { getGameList } from '@/api';

    interface Params {
        gameName: string;
        gameVenueId?: number | string;
        gameCategoryId?: number | string;
        nameFlag?: number | null;
        merchantStatus: number | string;
        pageNum: number;
        pageSize: number;
    }
    const router = useRoute();
    const { t } = useI18n();

    const options = [
        { value: 1, label: t('中文名称') },
        { value: 2, label: t('英文名称') },
    ];
    const status = [
        { value: '', label: t('全部') },
        { value: 0, label: t('开启') },
        { value: 1, label: t('维护') },
        { value: 2, label: t('下架 ') },
    ];

    const params = ref({
        gameName: '',
        gameVenueId: router.query.id ? parseInt(router.query.id as string) : '',
        gameCategoryId: '',
        pageNum: 1,
        pageSize: 20,
        merchantStatus: '',
        nameFlag: 1,
    });

    const {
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
    } = useList<Params, Request_API.Game>({
        params,
        queryMethod: getGameList,
    });

    const { allGameCategoryList } = useGameCategoryList();

    const gameVenueStore = useGameVenueStore();

    const gameVenueListOptions = computed(() => {
        return [{ gameVenueNameCn: t('全部'), id: '' }, ...gameVenueStore.gameVenueList];
    });

    const allGameCategoryListOptions = computed(() => {
        return [{ categoryNameCn: t('全部'), id: '' }, ...allGameCategoryList.value];
    });

    const columns: DataTableColumns<Request_API.Game> = [
        {
            title: t('中文名称'),
            key: 'gameNameCn',
            width: 200,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('英文名称'),
            key: 'gameNameEn',
            width: 200,
            align: 'center',
        },
        {
            title: t('所属场馆'),
            key: 'gameVenueName',
            width: 200,
            align: 'center',
            // render(row) {
            //     const item = gameVenueListOptions.value.find(item => item.id === Number(row.gameVenueId));
            //     return item ? item.gameVenueNameCn : '-';
            // },
        },
        {
            title: t('所属分类'),
            key: 'categoryName',
            width: 200,
            align: 'center',
            // render(row) {
            //     const item = allGameCategoryList.value.find(item => item.id === Number(row.categoryId));
            //     return item ? item.categoryNameCn : '-';
            // },
        },
        {
            title: t('排序'),
            key: 'gameSort',
            width: 150,
            align: 'center',
            render(row) {
                return row.gameSort;
            },
        },
        {
            title: t('状态'),
            key: 'merchantStatus',
            width: 150,
            align: 'center',
            render(row) {
                return row.merchantStatus === 0 ? (
                    <NTag round type="success">
                        {t('启用')}
                    </NTag>
                ) : row.merchantStatus === 1 ? (
                    <NTag round type="warning">
                        {t('维护')}
                    </NTag>
                ) : (
                    <NTag round type="error">
                        {t('下架')}
                    </NTag>
                );
            },
        },
        {
            title: t('PC游戏图标'),
            key: 'gameIconPc',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.gameIconPc}></CustomImage>;
            },
        },
        {
            title: t('移动端游戏图标'),
            key: 'gameIconApp',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.gameIconApp}></CustomImage>;
            },
        },
        {
            title: t('游戏代码'),
            key: 'gameCode',
            width: 150,
            align: 'center',
        },
        {
            title: t('最后更新人'),
            key: 'updatedBy',
            width: 150,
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
                        <IconButton text={t('编辑')} icon="ant-design:edit-outlined" type="info" onClick={() => handleShowModal(row)} auth="edit" />
                    </NSpace>
                );
            },
        },
    ];
</script>
<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.nameFlag" :placeholder="$t('请输入')" :options="options" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.gameName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('所属场馆')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    type="text"
                    filterable
                    v-model:value="params.gameVenueId"
                    :placeholder="$t('请输入')"
                    :options="gameVenueListOptions"
                    label-field="gameVenueNameCn"
                    value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('所属分类')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    type="text"
                    filterable
                    v-model:value="params.gameCategoryId"
                    :placeholder="$t('请输入')"
                    :options="allGameCategoryListOptions"
                    label-field="categoryNameCn"
                    value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.merchantStatus" :placeholder="$t('请输入')" :options="status" />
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
        <addModal v-model:show="showModel" @getData="getData" :dataList="dataList" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
