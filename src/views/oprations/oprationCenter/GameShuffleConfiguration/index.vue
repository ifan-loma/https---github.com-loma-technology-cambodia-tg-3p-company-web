<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSwitch, NSpace } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { getGameList, postupdateGameCashback } from '@/api';
    import { useList } from '@/hooks';
    import { useGameVenueStore } from '@/store';
    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();

    const gameVenueStore = useGameVenueStore();
    const { t } = useI18n();
    interface PARAMS {
        gameVenueId?: number | null;
    }
    const params = ref({
        pageNum: 1,
        pageSize: 20,
        gameVenueId: null,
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
        handleShowModal,
        handleReset,
        getData,
    } = useList<PARAMS, Request_API.Game>({
        params,
        queryMethod: getGameList,
    });
    const handleStatus = async (rowData: Request_API.Game) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        rowData.loading = true;
        try {
            await postupdateGameCashback('status')({ params: { id: rowData.id, cashBackRatioStatus: Number(!rowData.cashBackRatioStatus) } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.cashBackRatioStatus = Number(!rowData.cashBackRatioStatus);
        } finally {
            rowData.loading = false;
        }
    };
    const columns: DataTableColumns<Request_API.Game> = [
        {
            title: t('游戏名称'),
            key: 'gameNameCn',
            width: 200,
            align: 'center',
        },

        {
            title: t('游戏场馆'),
            key: 'gameVenueName',
            width: 200,
            align: 'center',
        },
        {
            title: t('洗码比例'),
            key: 'cashBackRatio',
            width: 200,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'cashBackRatioStatus',
            align: 'center',
            width: 200,
            render(row) {
                return (
                    <NSwitch value={Boolean(row.cashBackRatioStatus)} loading={row.loading} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('开启'), unchecked: () => t('关闭') }}
                    </NSwitch>
                );
            },
        },

        {
            title: t('操作'),
            key: 'operate',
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
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space vertical class="mb-10">
            <n-space>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('游戏场馆')">
                    <n-select
                        class="w-180"
                        v-model:value="params.gameVenueId"
                        :options="gameVenueStore.gameVenueList"
                        value-field="id"
                        label-field="gameVenueNameCn" />
                </n-form-item>
                <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ion:ios-search" :size="20" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" />
        <addEditModal :curItemdetail="curItemdetail" v-model:show="showModel" @getData="getData" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
