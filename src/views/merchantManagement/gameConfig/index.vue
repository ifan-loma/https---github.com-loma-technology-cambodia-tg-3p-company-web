<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addModal, amountRate } from './components';
    import { useList, useMerchantsList, useAllGameVenueList } from '@/hooks';
    import { getMerchantConfigurationList } from '@/api';

    interface Params {
        merchantCode: string;
    }

    const { t } = useI18n();
    const { merchantList } = useMerchantsList();
    const { gameVenueList } = useAllGameVenueList();

    const showRate = ref(false);

    const params = ref({
        merchantCode: '',
        pageNum: 1,
        pageSize: 20,
    });

    const merchantNameOptions = computed(() => {
        return [{ merchantName: t('全部'), merchantCode: '' }, ...merchantList.value];
    });

    const {
        curItemdetail,
        showModel,
        tableLoading,
        dataList,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleReset,
        getData,
        handleShowModal,
    } = useList<Params, Request_API.MerchantConfiguration>({
        params,
        queryMethod: getMerchantConfigurationList,
    });

    const showRateModal = (row: Partial<Request_API.MerchantConfiguration>) => {
        curItemdetail.value = row;
        showRate.value = true;
    };

    const columns: DataTableColumns<Request_API.MerchantConfiguration> = [
        {
            title: t('商户名称'),
            key: 'merchantName',
            width: 200,
            fixed: 'left',
            align: 'center',
            render: row => {
                return h('span', row.merchantName);
            },
        },
        {
            title: () => {
                return <div class="text-center">{t('接入场馆')}</div>;
            },
            key: 'gameVenueMerchantList',
            width: 300,
            align: 'left',
            render(row) {
                return row.gameVenueMerchantList?.length > 0
                    ? row.gameVenueMerchantList.map(item => (
                          <NTag type="success" class="mr-6 mb-6">
                              {item.gameVenueNameCn}
                          </NTag>
                      ))
                    : null;
            },
        },

        {
            title: t('创建人'),
            key: 'createdBy',
            width: 200,
            align: 'center',
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            width: 200,
            align: 'center',
        },
        {
            title: t('最后操作人'),
            key: 'updatedBy',
            width: 100,
            align: 'center',
        },
        {
            title: t('最后操作时间'),
            key: 'createdTime',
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
                            text={t('代理游戏场馆费率')}
                            icon="ant-design:info-circle-outlined"
                            type="warning"
                            onClick={() => showRateModal(row)}
                        />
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
            <n-form-item :label="$t('商户名称')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    v-model:value="params.merchantCode"
                    :options="merchantNameOptions"
                    label-field="merchantName"
                    value-field="merchantCode" />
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
            <n-button type="info" @click="handleShowModal()">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
            <n-button type="primary" @click="$router.push('/merchantManagement/gameVenueManagement')">
                <template #icon>
                    <TheIcon icon="ant-design:setting-filled" />
                </template>
                {{ $t('游戏场馆管理') }}
            </n-button>
            <n-button type="primary" @click="$router.push('/merchantManagement/gameWalletManagement')">
                <template #icon>
                    <TheIcon icon="ant-design:setting-filled" />
                </template>
                {{ $t('游戏钱包管理') }}
            </n-button>
        </n-space>
        <CustomdataTable fixedWidth :loading="tableLoading" :pagination="pagination" :columns="columns" :data="dataList" />
        <addModal
            v-model:show="showModel"
            @getData="getData"
            :dataList="dataList"
            :curItemdetail="curItemdetail"
            :merchantList="merchantList"
            :gameVenueList="gameVenueList" />
        <amountRate v-model:show="showRate" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
