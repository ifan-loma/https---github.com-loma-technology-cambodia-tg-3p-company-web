<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { getGameList } from '@/api';

    interface Params {
        gameName: string;
        gameVenueId?: number;
    }

    const { t } = useI18n();

    const router = useRoute();

    const status = [
        { value: '', label: t('请选择') },
        { value: 1, label: t('开启') },
        { value: 2, label: t('下架') },
        { value: 2, label: t('维护 ') },
    ];

    const params = ref({
        gameName: '',
        gameVenueId: parseInt(router.params.gameVenueId as string),
        pageNum: 1,
        pageSize: 20,
    });

    const {
        tableLoading,
        curItemdetail,
        dataList,
        searchLoading,
        resetLoading,
        showModel,
        range,
        pagination,
        handleShowModal,
        handleQuery,
        handleReset,
        getData,
        handleupdateRange,
    } = useList<Params, Request_API.Game>({
        params,
        queryMethod: getGameList,
    });

    const columns: DataTableColumns<Request_API.Game> = [
        {
            title: t('订单号'),
            key: 'gameNameCn',
            width: 200,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('会员账号'),
            key: 'gameNameEn',
            width: 200,
            align: 'center',
        },
        {
            title: t('手机号'),
            key: 'gameNameEn',
            width: 200,
            align: 'center',
        },
        {
            title: t('游戏平台'),
            key: 'gameNameEn',
            width: 200,
            align: 'center',
        },
        {
            title: t('转账钱包'),
            key: 'gameSort',
            width: 150,
            align: 'center',
            render(row) {
                return row.gameSort;
            },
        },

        {
            title: t('目标钱包'),
            key: 'gameIconPc',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.gameIconPc}></CustomImage>;
            },
        },
        {
            title: t('账变前金额'),
            key: 'gameIconApp',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.gameIconApp}></CustomImage>;
            },
        },
        {
            title: t('账变金额'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('账变后金额'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('账变时间'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('审核时间'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('审核人'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('备注'),
            key: 'updatedBy',
            align: 'center',
            width: 100,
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
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('会员账号')">
                <n-input type="text" v-model:value="params.gameName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('手机号')">
                <n-input type="text" v-model:value="params.gameName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" :options="status" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('订单号')">
                <n-input type="text" v-model:value="params.gameName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('登录时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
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
        <CustomdataTable fixedWidth :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
    </CommonPage>
</template>
<style lang="scss" scoped></style>
