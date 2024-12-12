<script lang="tsx" setup>
    import { getGameList, postupdateGameCashback } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useAllGameVenueList, useList } from '@/hooks';
    import { NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    import usePermission from '@/hooks/usePermission';

    defineOptions({
        name: 'gameCodeWashing',
    });

    const { hasPermission } = usePermission();

    const { gameVenueList } = useAllGameVenueList();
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
            window.$notification?.warning({ title: t('you_do_not'), duration: 1500 });
            return;
        }
        rowData.loading = true;
        try {
            await postupdateGameCashback('status')({ params: { id: rowData.id, cashBackRatioStatus: Number(!rowData.cashBackRatioStatus) } });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            rowData.cashBackRatioStatus = Number(!rowData.cashBackRatioStatus);
        } finally {
            rowData.loading = false;
        }
    };
    const columns: DataTableColumns<Request_API.Game> = [
        {
            title: t('game_name'),
            key: 'gameNameCn',
            width: 200,
            align: 'center',
        },

        {
            title: t('game_venue'),
            key: 'gameVenueName',
            width: 200,
            align: 'center',
        },
        {
            title: t('wash_code'),
            key: 'cashBackRatio',
            width: 200,
            align: 'center',
        },
        {
            title: t('status'),
            key: 'cashBackRatioStatus',
            align: 'center',
            width: 200,
            render(row) {
                return (
                    <NSwitch value={Boolean(row.cashBackRatioStatus)} loading={row.loading} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('open'), unchecked: () => t('close') }}
                    </NSwitch>
                );
            },
        },

        {
            title: t('operation'),
            key: 'operate',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('edit')}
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
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space vertical class="mb-10">
            <n-space>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('game_venue')">
                    <n-select
                        class="w-180"
                        v-model:value="params.gameVenueId"
                        :options="gameVenueList"
                        value-field="id"
                        label-field="gameVenueNameCn" />
                </n-form-item>
                <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ion:ios-search" :size="20" />
                    </template>
                    {{ $t('query') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" />
        <addEditModal :curItemdetail="curItemdetail" v-model:show="showModel" @getData="getData" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
