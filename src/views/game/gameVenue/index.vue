<script lang="tsx" setup>
    import { QueryMerchantGameVenuePage, queryMerchantGameCategoryList } from '@/api';
    import { CustomImage, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, NTag, type DataTableColumns } from 'naive-ui';
    import Details from './components/details.vue';
    import Edit from './components/edit.vue';

    const { t, locale } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        gameVenueName: '',
    });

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
    } = useList({
        params,
        queryMethod: QueryMerchantGameVenuePage,
        rangeOptions: ['startsCreationTime', 'endCreationTime'],
    });

    const GAMEMODE = {
        false: t('大厅'),
        true: t('子游戏'),
    };

    const columns: DataTableColumns<any> = [
        {
            title: t('排序'),
            key: 'sort',
            width: 80,
            align: 'center',
        },
        {
            title: t('热门排序'),
            key: 'popularSort',
            width: 80,
            align: 'center',
        },
        {
            title: t('游戏') + 'Logo',
            key: 'gameLog',
            width: 120,
            align: 'center',
            render(row) {
                return (
                    <CustomImage
                        src={row.list.find(item => item.languageCode === locale.value)?.gameLog}
                        width="40"
                        height="40"
                        class="border-rd-50%"></CustomImage>
                );
            },
        },
        {
            title: t('游戏模式'),
            key: 'gameMode',
            width: 140,
            align: 'center',
            render(row: any) {
                return GAMEMODE[row.gameMode];
            },
        },
        {
            title: t('游戏场馆'),
            key: 'gameVenueName',
            width: 140,
            align: 'center',
            fixed: 'left',
            render(row) {
                return row.list.find(item => item.languageCode === locale.value)?.gameVenueName;
            },
        },
        {
            title: t('所属分类'),
            key: 'gameCategory',
            width: 140,
            align: 'center',
        },
        {
            title: t('费率') + '%',
            key: 'rate',
            width: 100,
            align: 'center',
        },
        {
            title: 'PC' + t('游戏图标'),
            key: 'gameImgPc',
            width: 150,
            align: 'center',
            render(row) {
                return (
                    <CustomImage
                        src={row.list.find(item => item.languageCode === locale.value)?.gameImgPc}
                        width="40"
                        height="40"
                        class="border-rd-50%"></CustomImage>
                );
            },
        },
        {
            title: 'APP' + t('游戏图标'),
            key: 'gameImgApp',
            width: 150,
            align: 'center',
            render(row) {
                return (
                    <CustomImage
                        src={row.list.find(item => item.languageCode === locale.value)?.gameImgApp}
                        width="40"
                        height="40"
                        class="border-rd-50%"></CustomImage>
                );
            },
        },
        {
            title: t('状态'),
            key: 'isEnabled',
            width: 120,
            align: 'center',
            render(row) {
                return row.isEnabled === 0 ? (
                    <NTag round type="success">
                        {t('启用')}
                    </NTag>
                ) : row.isEnabled === 1 ? (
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
            title: t('操作'),
            key: 'index',
            width: 200,
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace inline>
                        <NButton type="primary" size="small" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('编辑'), icon: () => <TheIcon icon="ant-design:edit-outlined" /> }}
                        </NButton>
                        {row.isSubGame ? (
                            <NButton type="primary" size="small" onClick={() => detailsHandle(row)}>
                                {{ default: () => t('详情'), icon: () => <TheIcon icon="clarity:details-line" /> }}
                            </NButton>
                        ) : (
                            ''
                        )}
                    </NSpace>
                );
            },
        },
    ];

    //查询子游戏
    const showDetails = ref(false);
    const gameVenueCode = ref('');
    const allGameCategoryList = ref<Request_API.GameCategory[]>([]);
    const detailsHandle = (row: any) => {
        gameVenueCode.value = row.gameVenueCode;
        showDetails.value = true;
    };

    const getGameCategoryList = async () => {
        const { datas } = await queryMerchantGameCategoryList({ params: {} });
        allGameCategoryList.value = datas ? datas : [];
    };

    getGameCategoryList();

    const close = () => {
        showDetails.value = false;
        gameVenueCode.value = '';
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('场馆名称')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" :placeholder="$t('请输入')" v-model:value="params.gameVenueName" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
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
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <Edit v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" :allGameCategoryList="allGameCategoryList" />
        <Details v-model:show="showDetails" @getData="getData" @close="close" :gameVenueCode="gameVenueCode" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
