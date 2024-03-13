<script lang="tsx">
    export default {
        name: 'adConfig',
    };
</script>
<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { useList, useCarouselList, useRedirectList } from '@/hooks';
    import { postqueryfindAllAds, postDeleteAd } from '@/api';

    const { t } = useI18n();

    const activeComponet = ref(0);

    interface Params {
        gameVenueName: string;
    }

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        carouselCategory: 1,
    });

    const { crouselList } = useCarouselList();
    const { redirectList } = useRedirectList();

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
        handleMap,
    } = useList<Params, Request_API.GameVenue>({
        params,
        queryMethod: postqueryfindAllAds,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: postDeleteAd,
                text: '确定要删除数据吗',
                successText: '操作成功',
            },
        ],
    });

    const columns: DataTableColumns<Request_API.advertisementRes> = [
        {
            title: t('轮播图区域'),
            key: 'carouselAreaId',
            width: 200,
            align: 'center',
            fixed: 'left',
            render: function (row) {
                const item = crouselList.value?.find(item => item.id === row.carouselAreaId);
                return item ? item.areaName : '-';
            },
        },
        {
            title: t('轮播图名称'),
            key: 'carouselName',
            width: 200,
            align: 'center',
        },
        {
            title: t('轮播图时效'),
            key: 'timeLimitType',
            width: 150,
            align: 'center',
            render(row) {
                return row.timeLimitType === 1 ? (
                    <NTag type="info">{t('限时')}</NTag>
                ) : row.timeLimitType === 2 ? (
                    <NTag type="success">{t('永久')}</NTag>
                ) : null;
            },
        },
        {
            title: t('轮播图上架时间'),
            key: 'addedTime',
            width: 100,
            align: 'center',
            sorter: (a, b) => a.addedTime - b.addedTime,
        },
        {
            title: t('轮播图下架时间'),
            key: 'removedTime',
            width: 100,
            align: 'center',
            sorter: (a, b) => a.removedTime - b.removedTime,
        },
        {
            title: t('是否跳转'),
            key: 'isRedirect',
            width: 100,
            align: 'center',
        },
        {
            title: t('跳转目标'),
            key: 'redirectUrl',
            width: 100,
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'status',
            width: 150,
            align: 'center',
            render(row) {
                return row.status ? <NTag type="success">{t('启用')}</NTag> : <NTag type="error">{t('下架')}</NTag>;
            },
        },
        {
            title: t('图片预览'),
            key: 'carouselImagePath',
            width: 150,
            align: 'center',
            render(row) {
                return <CustomImage src={row.carouselImagePath}></CustomImage>;
            },
        },
        {
            title: t('创建人'),
            key: 'createdBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            width: 150,
            align: 'center',
            sorter: (a, b) => a.createdTime - b.createdTime,
        },
        {
            title: t('最近操作人'),
            key: 'updatedBy',
            width: 200,
            align: 'center',
        },
        {
            title: t('最近操作时间'),
            key: 'updatedTime',
            width: 200,
            align: 'center',
            sorter: (a, b) => a.sort - b.sort,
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
                        <IconButton
                            text={t('删除')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            onClick={() => handleMap.delete({ params: { id: row.id } })}
                        />
                    </NSpace>
                );
            },
        },
    ];

    const tabs = [
        { name: 'APP端', label: t('APP端'), id: 1 },
        { name: 'H5端', label: t('H5端'), id: 2 },
        { name: 'PC端', label: t('PC端'), id: 3 },
    ];

    const change = (val: number) => {
        console.log('val', val);
        params.value.carouselCategory = val;
        console.log('params', params.value);
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-tabs type="line" animated :on-update:value="change">
                <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="tab.id" :tab="tab.label"></n-tab-pane>
            </n-tabs>
        </n-space>
        <n-space inline class="mb-10">
            <n-form-item :label="$t('轮播图区域')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    type="text"
                    v-model:value="params.gameVenueName"
                    :options="crouselList"
                    value-field="id"
                    label-field="areaName" />
            </n-form-item>
            <n-form-item :label="$t('轮播图名称')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('轮播图时效')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.gameVenueName" :options="[]" />
            </n-form-item>
            <n-form-item :label="$t('是否跳转')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    type="text"
                    v-model:value="params.isRedirect"
                    :options="redirectList"
                    value-field="id"
                    label-field="redirectTypeName" />
            </n-form-item>
            <n-form-item :label="$t('跳转目标')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.gameVenueName" :options="[]" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.gameVenueName" :options="[]" />
            </n-form-item>
            <n-form-item :label="$t('创建人')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('最近操作人')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" />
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
            <n-button type="info" @click="handleShowModal()">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable fixedWidth :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <addEditModal
            v-model:show="showModel"
            @getData="getData"
            :dataList="dataList"
            :curItemdetail="curItemdetail"
            :crouselList="crouselList"
            :redirectList="redirectList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
