<script lang="tsx" setup>
    import { getCarouselAreaList, postDeleteAd, postqueryfindAllAds, postupdateStatusAd } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList, useRedirectList } from '@/hooks';
    import { NButton, NSpace, NSwitch, NTag, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    const { t } = useI18n();

    const params = ref<Request_API.advertisementParams>({
        pageNum: 1,
        pageSize: 20,
        merchantId: '',
        carouselCategory: 1, //1-APP,2-H5,3-PC (category defined for frontend panel)
        carouselAreaId: '',
        carouselName: '',
        timeLimitType: '', //1-Limited Time, 2-Permanent Time
        isRedirect: '', //1-redirect to URL,0-not redirect
        redirectTypeId: '',
        status: '',
        createdBy: '',
        updatedBy: '',
    });
    const crouselList = ref<Request_API.carouselAreaRes[]>([]);

    const { redirectList } = useRedirectList();

    const tabs = [
        { name: t('app_side'), label: t('app_side'), id: 1 },
        { name: t('h5_side'), label: t('h5_side'), id: 2 },
        { name: t('pc_side'), label: t('pc_side'), id: 3 },
    ];

    const jumpTargetList = [
        { label: t('all'), value: '' },
        { label: t('redirect'), value: 1 },
        { label: t('do_not'), value: 0 },
    ];

    const timeTypeList = [
        { label: t('all'), value: '' },
        { label: t('limited_time'), value: 1 },
        { label: t('permanent'), value: 2 },
    ];

    const status = [
        { label: t('all'), value: '' },
        { label: t('enable'), value: 1 },
        { label: t('disable'), value: 0 },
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
    } = useList<Request_API.advertisementParams, Request_API.advertisementRes>({
        params,
        queryMethod: postqueryfindAllAds,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: postDeleteAd,
                text: t('are_you_sure_you_want'),
                successText: t('operation_successful'),
            },
        ],
    });
    const handleStatus = async (rowData: Request_API.advertisementRes) => {
        rowData.loading = true;
        try {
            const res = await postupdateStatusAd({ params: { id: rowData.id, status: !rowData.status } });
            window.$notification?.success({ title: t(res.message), duration: 1000 });
            rowData.status = !rowData.status;
        } finally {
            rowData.loading = false;
        }
    };
    const columns: DataTableColumns<Request_API.advertisementRes> = [
        {
            title: t('carousel_area'),
            key: 'carouselAreaId',
            align: 'center',
            render(row) {
                const item = crouselList.value?.find(item => item.id === row.carouselAreaId);
                return item ? item.areaName : '-';
            },
        },
        {
            title: t('carousel_name'),
            key: 'carouselName',
            align: 'center',
        },
        {
            title: t('carousel_validity'),
            key: 'timeLimitType',
            align: 'center',
            render(row) {
                return row.timeLimitType === 1 ? (
                    <NTag round type="info">
                        {t('limited_time')}
                    </NTag>
                ) : row.timeLimitType === 2 ? (
                    <NTag round type="success">
                        {t('permanent')}
                    </NTag>
                ) : null;
            },
        },
        {
            title: t('carousel_start'),
            key: 'addedTime',
            align: 'center',
            sorter: (a, b) => (a.addedTime > b.addedTime ? 1 : -1),
        },
        {
            title: t('carousel_end'),
            key: 'removedTime',
            align: 'center',
            sorter: (a, b) => (a.removedTime < b.removedTime ? -1 : 1),
        },
        {
            title: t('is_there'),
            key: 'isRedirect',
            align: 'center',
            render(row) {
                return row.isRedirect ? (
                    <NTag round type="success">
                        {t('yes')}
                    </NTag>
                ) : (
                    <NTag round type="error">
                        {t('no')}
                    </NTag>
                );
            },
        },
        {
            title: t('redirect_target'),
            key: 'redirectTypeId',
            align: 'center',
            render(row) {
                return redirectList.value.filter(item => item.id === row.redirectTypeId)[0]?.redirectTypeName || '-';
            },
        },
        {
            title: t('status'),
            key: 'status',
            align: 'center',
            render(row) {
                return (
                    <NSwitch
                        value={row.status}
                        loading={row.loading}
                        onUpdateValue={() => {
                            handleStatus(row);
                        }}>
                        {{ checked: () => t('open'), unchecked: () => t('close') }}
                    </NSwitch>
                );
            },
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton size="small" type="primary" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('details'), icon: () => <TheIcon icon="clarity:details-line" /> }}
                        </NButton>
                        <NButton size="small" type="error" onClick={() => handleMap.delete(row.id)}>
                            {{ default: () => t('delete'), icon: () => <TheIcon icon="ant-design:delete-outlined" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    const redirectListOptions = computed(() => {
        return [{ redirectTypeName: t('all'), id: '' }, ...redirectList.value];
    });

    const crouselListOptions = computed(() => {
        return [{ areaName: t('all'), id: '' }, ...crouselList.value];
    });

    const _getCarouselArea = async () => {
        const { datas } = await getCarouselAreaList();
        crouselList.value = datas ? datas : [];
    };

    const change = (val: number) => {
        params.value.carouselCategory = val;
        getData();
    };
    onMounted(() => {
        _getCarouselArea();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline>
            <n-tabs type="line" animated :on-update:value="change">
                <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="tab.id" :tab="tab.label"></n-tab-pane>
            </n-tabs>
        </n-space>
        <n-space inline class="mb-10">
            <n-form-item :label="$t('carousel_area')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    type="text"
                    v-model:value="params.carouselAreaId"
                    :options="crouselListOptions"
                    value-field="id"
                    label-field="areaName" />
            </n-form-item>
            <n-form-item :label="$t('carousel_name')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.carouselName" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('carousel_validity')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.timeLimitType" :options="timeTypeList" />
            </n-form-item>
            <n-form-item :label="$t('is_there')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.isRedirect" :options="jumpTargetList" />
            </n-form-item>
            <n-form-item :label="$t('redirect_target')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    type="text"
                    v-model:value="params.redirectTypeId"
                    :options="redirectListOptions"
                    value-field="id"
                    label-field="redirectTypeName" />
            </n-form-item>
            <n-form-item :label="$t('status')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" type="text" v-model:value="params.status" :options="status" />
            </n-form-item>
            <n-form-item :label="$t('creator')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.createdBy" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('last_operator')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.updatedBy" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-button type="primary" v-auth="'query'" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" v-auth="'query'" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('add_new') }}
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
