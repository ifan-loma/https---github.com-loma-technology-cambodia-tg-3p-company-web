<script lang="tsx" setup>
    import { getMerchantListforGameVenues } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useAllGameVenueList, useList, useLoading, useMerchantsList } from '@/hooks';
    import { useLangStore } from '@/store';
    import { cloneDeep } from 'lodash-es';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { addModal, gameList } from './components';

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

    const gameBindShow = ref(false);

    const INIT_PARAMS: Params = {
        merchantCode: '',
        pageNum: 1,
        pageSize: 20,
        startsCreationTime: '',
        endCreationTime: '',
        gameVenueId: '',
    };
    const params = ref(cloneDeep(INIT_PARAMS));
    const { loading: searchLoading, setLoading: setSearchLoading } = useLoading();
    const { loading: researchLoading, setLoading: setResarchLoading } = useLoading();

    const merchantNameOptions = computed(() => {
        return [{ merchantName: t('全部'), merchantCode: '' }, ...merchantList.value];
    });

    const { curItemdetail, showModel, tableLoading, dataList, pagination, handleQuery, getData, handleShowModal, handleupdateRange, range } = useList<
        Params,
        Request_API.MerchantConfiguration
    >({
        params,
        queryMethod: getMerchantListforGameVenues,
        isInit: false,
        rangeOptions: ['startsCreationTime', 'endCreationTime'],
    });

    //游戏绑定
    const showRateModal = (row: any) => {
        curItemdetail.value = row;
        gameBindShow.value = true;
    };

    const columns: DataTableColumns<Request_API.MerchantConfiguration> = [
        {
            title: t('商户名称'),
            key: 'merchantName',
            fixed: 'left',
            align: 'center',
            render: row => {
                return h('span', row.merchantName);
            },
        },
        {
            title: t('费率'),
            key: 'rate',
            align: 'center',
        },
        {
            title: t('洗码比例'),
            key: 'gameRebate',
            align: 'center',
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <NButton type="success" size="small" v-auth="game:gameConfig:edit" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('场馆设置'), icon: () => <TheIcon icon="uil:setting" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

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
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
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
                        <n-form-item :label="$t('商户名称')" label-placement="left" :show-feedback="false">
                            <n-select
                                class="w-180"
                                filterable
                                v-model:value="params.merchantCode"
                                :options="merchantNameOptions"
                                label-field="merchantName"
                                value-field="merchantCode" />
                        </n-form-item>
                        <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
                            <n-date-picker
                                v-model:value="range"
                                type="datetimerange"
                                :default-time="['00:00:00', '23:59:59']"
                                :start-placeholder="$t('开始日期')"
                                :end-placeholder="$t('结束日期')"
                                @update:formatted-value="handleupdateRange" />
                        </n-form-item>
                        <n-button type="success" v-auth="'game:gameConfig:query'" @click="_handleQuery" :loading="searchLoading">
                            <template #icon>
                                <TheIcon icon="ant-design:search-outlined" />
                            </template>
                            {{ $t('查询') }}
                        </n-button>
                        <n-button @click="onReset" v-auth="'game:gameConfig:query'" type="warning" :loading="researchLoading">
                            <template #icon>
                                <TheIcon icon="ant-design:reload-outlined" />
                            </template>
                            {{ $t('重置') }}
                        </n-button>
                        <n-button type="info" @click="handleShowModal()" v-auth="'game:gameConfig:add'">
                            <template #icon>
                                <TheIcon icon="ant-design:plus-circle-outlined" />
                            </template>
                            {{ $t('新增') }}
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
                </div>
            </n-layout-content>
        </n-layout>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
