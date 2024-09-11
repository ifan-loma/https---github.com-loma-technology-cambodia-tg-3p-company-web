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

    // const GAMEMODE = {
    //     false: t('lobby'),
    //     true: t('subgame'),
    // };

    const columns: DataTableColumns<any> = [
        {
            title: t('sort'),
            key: 'sort',
            width: 80,
            align: 'center',
        },
        {
            title: t('popular_sorting'),
            key: 'popularSort',
            width: 80,
            align: 'center',
        },
        {
            title: t('game') + 'Logo',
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
        // {
        //     title: t('game_mode'),
        //     key: 'gameMode',
        //     width: 140,
        //     align: 'center',
        //     render(row: any) {
        //         return GAMEMODE[row.gameMode];
        //     },
        // },
        {
            title: t('game_name'),
            key: 'gameVenueName',
            width: 140,
            align: 'center',
            fixed: 'left',
            render(row) {
                return row.list.find(item => item.languageCode === locale.value)?.gameVenueName;
            },
        },
        {
            title: t('game_venue'),
            key: 'gameVenueName',
            width: 140,
            align: 'center',
            render(row) {
                return row.list.find(item => item.languageCode === locale.value)?.gameVenueCode;
            },
        },
        {
            title: t('category'),
            key: 'gameCategory',
            width: 140,
            align: 'center',
        },
        {
            title: t('rate') + '%',
            key: 'rate',
            width: 100,
            align: 'center',
        },
        {
            title: 'PC' + t('game_icon'),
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
            title: 'APP' + t('game_icon'),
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
            title: t('status'),
            key: 'isEnabled',
            width: 120,
            align: 'center',
            render(row) {
                return row.isEnabled === 0 ? (
                    <NTag round type="success">
                        {t('enable')}
                    </NTag>
                ) : row.isEnabled === 1 ? (
                    <NTag round type="warning">
                        {t('maintenance')}
                    </NTag>
                ) : (
                    <NTag round type="error">
                        {t('off_the')}
                    </NTag>
                );
            },
        },
        {
            title: t('operation'),
            key: 'index',
            width: 200,
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace inline>
                        <NButton type="primary" size="small" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ant-design:edit-outlined" /> }}
                        </NButton>
                        {row.isSubGame ? (
                            <NButton type="primary" size="small" onClick={() => detailsHandle(row)}>
                                {{ default: () => t('details'), icon: () => <TheIcon icon="clarity:details-line" /> }}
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
    const gameVenueId = ref('');
    const allGameCategoryList = ref<Request_API.GameCategory[]>([]);
    const detailsHandle = (row: any) => {
        gameVenueCode.value = row.gameVenueCode;
        gameVenueId.value = row.gameVenueId;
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
        gameVenueId.value = '';
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('venue_name')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" :placeholder="$t('please_enter')" v-model:value="params.gameVenueName" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <Edit v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" :allGameCategoryList="allGameCategoryList" />
        <Details v-model:show="showDetails" @getData="getData" @close="close" :gameVenueCode="gameVenueCode" :gameVenueId="gameVenueId" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
