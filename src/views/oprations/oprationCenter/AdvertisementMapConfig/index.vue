<script lang="tsx">
    export default {
        name: 'adConfig',
    };
</script>
<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NButton, NTag, NSwitch } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { useList, useRedirectList } from '@/hooks';
    import { postqueryfindAllAds, postDeleteAd, postupdateStatusAd, getCarouselArea } from '@/api';
    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    interface Params {
        page: number;
        limit: number;
        carouselCategory: number;
        carouselName: string;
        updatedBy: string;
        createdBy: string;
        timeLimitType: string | number;
        isRedirect: string | number;
        redirectTypeId: string | number;
        status: string | number;
        carouselAreaId: string | number;
    }
    const initParams = {
        page: 1,
        limit: 20,
        carouselName: '',
        updatedBy: '',
        createdBy: '',
        timeLimitType: '',
        isRedirect: '',
        redirectTypeId: '',
        status: '',
        carouselAreaId: '',
    };
    const params = ref({
        pageNum: 1,
        pageSize: 20,
        carouselCategory: 1,
        carouselName: '',
        updatedBy: '',
        createdBy: '',
        timeLimitType: '',
        isRedirect: '',
        redirectTypeId: '',
        status: '',
        carouselAreaId: '',
    });
    const crouselList = ref<Request_API.carouselAreaRes[]>([]);

    const { redirectList } = useRedirectList();

    const redirectListOptions = computed(() => {
        return [{ redirectTypeName: t('全部'), id: '' }, ...redirectList.value];
    });
    const crouselListOptions = computed(() => {
        return [{ areaName: t('全部'), id: '' }, ...crouselList.value];
    });
    const tabs = [
        { name: 'APP端', label: t('APP端'), id: 1 },
        { name: 'H5端', label: t('H5端'), id: 2 },
        { name: 'PC端', label: t('PC端'), id: 3 },
    ];
    const jumpTargetList = [
        { label: t('全部'), value: '' },
        { label: t('跳转'), value: 1 },
        { label: t('不跳转'), value: 0 },
    ];
    const timeTypeList = [
        { label: t('全部'), value: '' },
        { label: t('限时'), value: 1 },
        { label: t('永久'), value: 2 },
    ];
    const status = [
        { value: '', label: t('全部') },
        { value: 1, label: t('启用') },
        { value: 0, label: t('禁用') },
    ];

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
    } = useList<Params, Request_API.advertisementRes>({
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
    const handleStatus = async (rowData: Request_API.advertisementRes) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        rowData.loading = true;
        try {
            await postupdateStatusAd({ params: { id: rowData.id, status: Number(!rowData.status) } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.status = !rowData.status;
        } finally {
            rowData.loading = false;
        }
    };
    const columns: DataTableColumns<Request_API.advertisementRes> = [
        {
            title: t('轮播图区域'),
            key: 'carouselAreaId',
            width: 150,
            align: 'center',
            fixed: 'left',
            render(row) {
                const item = crouselList.value?.find(item => item.id === row.carouselAreaId);
                return item ? item.areaName : '-';
            },
        },
        {
            title: t('轮播图名称'),
            key: 'carouselName',
            width: 150,
            align: 'center',
        },
        {
            title: t('轮播图时效'),
            key: 'timeLimitType',
            width: 150,
            align: 'center',
            render(row) {
                return row.timeLimitType === 1 ? (
                    <NTag round type="info">
                        {t('限时')}
                    </NTag>
                ) : row.timeLimitType === 2 ? (
                    <NTag round type="success">
                        {t('永久')}
                    </NTag>
                ) : null;
            },
        },
        {
            title: t('轮播图上架时间'),
            key: 'addedTime',
            width: 200,
            align: 'center',
            sorter: (a, b) => (a.addedTime > b.addedTime ? 1 : -1),
        },
        {
            title: t('轮播图下架时间'),
            key: 'removedTime',
            width: 200,
            align: 'center',
            sorter: (a, b) => (a.removedTime < b.removedTime ? -1 : 1),
        },
        {
            title: t('是否跳转'),
            key: 'isRedirect',
            width: 100,
            align: 'center',
            render(row) {
                return row.isRedirect ? (
                    <NTag round type="success">
                        {t('是')}
                    </NTag>
                ) : (
                    <NTag round type="error">
                        {t('否')}
                    </NTag>
                );
            },
        },
        {
            title: t('跳转目标'),
            key: 'redirectUrl',
            width: 200,
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('状态'),
            key: 'status',
            width: 150,
            align: 'center',
            render(row) {
                return (
                    <NSwitch
                        value={row.status}
                        loading={row.loading}
                        onUpdateValue={() => {
                            handleStatus(row);
                        }}>
                        {{ checked: () => t('开启'), unchecked: () => t('关闭') }}
                    </NSwitch>
                );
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
            width: 200,
            align: 'center',
            sorter: (a, b) => (a.createdTime > b.createdTime ? 1 : -1),
        },
        {
            title: t('最近操作人'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('最近操作时间'),
            key: 'updatedTime',
            width: 200,
            align: 'center',
            sorter: (a, b) => (a.updatedTime < b.updatedTime ? -1 : 1),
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
                            auth="delete"
                        />
                    </NSpace>
                );
            },
        },
    ];

    const _getCarouselArea = async () => {
        const { datas } = await getCarouselArea();
        console.log(datas);
        crouselList.value = datas ? datas : [];
    };

    const change = (val: number) => {
        params.value = { ...initParams, carouselCategory: val };
        getData();
    };

    _getCarouselArea();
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
                    v-model:value="params.carouselAreaId"
                    :options="crouselListOptions"
                    value-field="id"
                    label-field="areaName" />
            </n-form-item>
            <n-form-item :label="$t('轮播图名称')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.carouselName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('轮播图时效')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.timeLimitType" :options="timeTypeList" />
            </n-form-item>
            <n-form-item :label="$t('是否跳转')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.isRedirect" :options="jumpTargetList" />
            </n-form-item>
            <n-form-item :label="$t('跳转目标')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    type="text"
                    v-model:value="params.redirectTypeId"
                    :options="redirectListOptions"
                    value-field="id"
                    label-field="redirectTypeName" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.status" :options="status" />
            </n-form-item>
            <n-form-item :label="$t('创建人')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.createdBy" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('最近操作人')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.updatedBy" :placeholder="$t('请输入')" />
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
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <addEditModal
            v-model:show="showModel"
            @getData="getData"
            :dataList="dataList"
            :curItemdetail="curItemdetail"
            :crouselList="crouselList"
            :redirectList="redirectList"
            :carouselCategory="params.carouselCategory" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
