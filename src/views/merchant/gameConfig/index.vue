<script lang="tsx" setup>
    import { getMerchantListforGameVenues } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useAllGameVenueList, useList, useLoading, useMerchantsList } from '@/hooks';
    import { useLangStore } from '@/store';
    import { cloneDeep } from 'lodash-es';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { addModal, gameBind, gameList } from './components';

    interface Params {
        pageNum: number;
        pageSize: number;
        merchantCode: string;
        startsCreationTime?: string;
        endCreationTime?: string;
        gameVenueId: string;
    }
    const { t } = useI18n();
    const { merchantList } = useMerchantsList();
    const { gameVenueList } = useAllGameVenueList();

    const langStore = useLangStore();

    const INIT_PARAMS: Params = {
        merchantCode: '',
        pageNum: 1,
        pageSize: 20,
        gameVenueId: '',
    };
    const params = ref(cloneDeep(INIT_PARAMS));
    const { loading: searchLoading, setLoading: setSearchLoading } = useLoading();
    const { loading: researchLoading, setLoading: setResarchLoading } = useLoading();

    const merchantNameOptions = computed(() => {
        return [{ merchantName: t('all'), merchantCode: '' }, ...merchantList.value];
    });

    const { curItemdetail, showModel, tableLoading, dataList, pagination, handleQuery, getData, handleShowModal } = useList<
        Params,
        Request_API.MerchantConfiguration
    >({
        params,
        queryMethod: getMerchantListforGameVenues,
        isInit: false,
    });

    const columns: DataTableColumns<Request_API.MerchantConfiguration> = [
        {
            title: t('merchant_name'),
            key: 'merchantName',
            fixed: 'left',
            align: 'center',
            render: row => {
                return h('span', row.merchantName);
            },
        },
        {
            title: t('rate'),
            key: 'rate',
            align: 'center',
        },
        {
            title: t('wash_code'),
            key: 'gameRebate',
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <NButton text loading={row.loading} type="primary" size="small" onClick={() => showRateModal(row)}>
                            {{ default: () => t('game_requirements'), icon: () => <TheIcon icon="file-icons:binder" /> }}
                        </NButton>
                        <NButton text type="info" size="small" v-auth="game:gameConfig:edit" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('venue_settings'), icon: () => <TheIcon icon="uil:setting" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    //游戏绑定
    const gameBindShow = ref(false);
    const showRateModal = (row: any) => {
        curItemdetail.value = row;
        gameBindShow.value = true;
    };

    const onQuery = async gameVenueId => {
        params.value = { ...params.value, gameVenueId };
        await handleQuery();
    };
    const onReset = async () => {
        if (!params.value.gameVenueId) {
            setResarchLoading(false);
            return;
        }
        setResarchLoading(true);
        params.value = { ...INIT_PARAMS, gameVenueId: params.value.gameVenueId };
        await handleQuery();
        setResarchLoading(false);
    };
    const _handleQuery = async () => {
        if (!params.value.gameVenueId) {
            window.$message?.error('Please select a game');
            return;
        }
        setSearchLoading(true);
        await handleQuery();
        setSearchLoading(false);
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-layout has-sider>
            <n-layout-sider
                :collapsed-width="0"
                :width="300"
                show-trigger="arrow-circle"
                content-style="padding-right: 15px;"
                :native-scrollbar="false"
                bordered>
                <gameList :gameVenueList="gameVenueList" :language="langStore.language" @onQuery="onQuery" :gameVenueId="params.gameVenueId" />
            </n-layout-sider>
            <n-layout-content>
                <div class="cus-scroll-y wh-full pl-15 flex-col">
                    <n-space inline class="mb-10">
                        <n-form-item :label="$t('merchant_name')" label-placement="left" :show-feedback="false">
                            <n-select
                                class="w-180"
                                filterable
                                v-model:value="params.merchantCode"
                                :options="merchantNameOptions"
                                label-field="merchantName"
                                value-field="merchantCode" />
                        </n-form-item>
                        <n-button type="success" v-auth="'game:gameConfig:query'" @click="_handleQuery" :loading="searchLoading">
                            <template #icon>
                                <TheIcon icon="ant-design:search-outlined" />
                            </template>
                            {{ $t('query') }}
                        </n-button>
                        <n-button @click="onReset" v-auth="'game:gameConfig:query'" type="warning" :loading="researchLoading">
                            <template #icon>
                                <TheIcon icon="ant-design:reload-outlined" />
                            </template>
                            {{ $t('reset') }}
                        </n-button>
                    </n-space>
                    <CustomdataTable :loading="tableLoading" :pagination="pagination" :columns="columns" :data="dataList" />
                    <addModal
                        v-model:show="showModel"
                        @getData="getData"
                        :dataList="dataList"
                        :curItemdetail="curItemdetail"
                        :merchantList="merchantList"
                        :gameVenueList="gameVenueList" />
                    <gameBind v-model:show="gameBindShow" :curItemdetail="curItemdetail" />
                </div>
            </n-layout-content>
        </n-layout>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
