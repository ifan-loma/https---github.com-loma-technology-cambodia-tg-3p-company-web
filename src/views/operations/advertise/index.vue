<script lang="tsx" setup>
    import { postDeleteAd, postqueryfindAllAds, postupdateStatusAd, queryCarouselAreaList, queryMerchantGameCode, queryRedirectListing } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DialogReactive, NButton, NSpace, NSwitch, NTag, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        carouselCategory: 1, //展示区域 1-APP,2-H5,3-PC (category defined for frontend panel)
        carouselAreaId: '',
        carouselName: '',
        timeLimitType: '', //1-Limited Time, 2-Permanent Time
        isRedirect: '', //1-redirect to URL,0-not redirect
        redirectTypeId: '',
        status: '',
    });

    //是否跳转
    const isJumpOptions = [
        { label: t('all'), value: '' },
        { label: t('redirect'), value: 1 },
        { label: t('do_not'), value: 0 },
    ];

    //展示时效
    const ageingOptions = [
        { label: t('all'), value: '' },
        { label: t('limited_time'), value: 1 },
        { label: t('permanent'), value: 2 },
    ];

    //轮播图状态
    const statusOptions = [
        { label: t('all'), value: '' },
        { label: t('enable'), value: 1 },
        { label: t('disable'), value: 0 },
    ];

    const displayPlatformOptions = [
        { label: 'APP', value: 1 },
        { label: 'H5', value: 2 },
        { label: 'PC', value: 3 },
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
    } = useList({
        params,
        queryMethod: postqueryfindAllAds,
    });

    //修改轮播图状态
    const handleStatus = async (rowData: any) => {
        rowData.loading = true;
        try {
            const res = await postupdateStatusAd({ params: { id: rowData.id, status: !rowData.status } });
            window.$notification?.success({ title: t(res.message), duration: 1000 });
            rowData.status = !rowData.status;
        } finally {
            rowData.loading = false;
        }
    };
    const columns: DataTableColumns = [
        {
            title: t('carousel_name'),
            key: 'carouselName',
            align: 'center',
        },
        {
            title: t('Display_platform'),
            key: 'carouselCategory',
            align: 'center',
            width: 140,
            render(row: any) {
                return displayPlatformOptions.filter(i => i.value === row.carouselCategory)[0].label;
            },
        },
        {
            title: t('Display_area'),
            key: 'carouselAreaId',
            align: 'center',
            width: 140,
            render(row) {
                const item = crouselList.value?.find(item => item.id === row.carouselAreaId);
                return item ? item.areaName : '-';
            },
        },
        {
            title: t('Display_timeliness'),
            key: 'timeLimitType',
            align: 'center',
            render(row) {
                return (
                    <NTag round type={row.timeLimitType === 1 ? 'info' : 'success'}>
                        {{ default: () => (row.timeLimitType === 1 ? t('limited_time') : t('permanent')) }}
                    </NTag>
                );
            },
        },
        {
            title: t('carousel_start'),
            key: 'addedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('carousel_end'),
            key: 'removedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('is_there'),
            key: 'isRedirect',
            align: 'center',
            width: 160,
            render(row) {
                return (
                    <NTag round type={row.isRedirect ? 'success' : 'error'}>
                        {{ default: () => (row.isRedirect ? t('yes') : t('no')) }}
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
            title: t('creator'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('creation_time'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            width: 160,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton text size="small" type="primary" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit" /> }}
                        </NButton>
                        <NButton text size="small" type="error" onClick={() => deleteCarouse(row.id)}>
                            {{ default: () => t('delete'), icon: () => <TheIcon icon="ep:delete" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    //删除轮播图
    const deleteCarouse = (id: any) => {
        const dialog = window.$dialog?.error({
            title: t('tip'),
            content: t('This_operation_will_delete_the_broadcast_of_the_round_whether_to_continue') + '?',
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await postDeleteAd(id);
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    getData();
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    //获取轮播图区域
    const crouselList = ref<any[]>([]);
    const carouselAreaOptions = ref<any>([]);
    const getCarouselAreaList = async () => {
        crouselList.value = [];
        carouselAreaOptions.value = [];
        try {
            const { datas } = await queryCarouselAreaList();
            crouselList.value = datas;
            datas.length &&
                datas.forEach(item => {
                    carouselAreaOptions.value.push({
                        label: item.areaName,
                        value: item.id,
                    });
                });
            carouselAreaOptions.value.unshift({
                value: '',
                label: t('all'),
            });
        } catch (error) {}
    };

    //跳转类型
    const redirectList = ref<any[]>([]);
    const jumpTypeOptions = ref<any[]>([]);
    const getJumpType = async () => {
        try {
            const { datas } = await queryRedirectListing();
            redirectList.value = datas;
            datas.length &&
                datas.forEach(item => {
                    jumpTypeOptions.value.push({
                        label: item.redirectTypeName,
                        value: item.id,
                    });
                });
            jumpTypeOptions.value.unshift({
                value: '',
                label: t('all'),
            });
        } catch (error) {}
    };

    //获取游戏
    const gameVenueOptions = ref<any[]>([]);
    const getGameList = async () => {
        gameVenueOptions.value = [];
        try {
            const { datas } = await queryMerchantGameCode();
            datas.forEach((item: any) => {
                gameVenueOptions.value.push({
                    label: item.gameVenueName,
                    value: item.gameVenueCode,
                });
            });
        } catch (err) {}
    };

    onMounted(() => {
        getCarouselAreaList();
        getJumpType();
        getGameList();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('carousel_name')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.carouselName" :placeholder="$t('carousel_name')" class="!w-160" />
            </n-form-item>
            <n-form-item :label="$t('Display_platform')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.carouselCategory" :options="displayPlatformOptions" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('Display_area')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.carouselAreaId" :options="carouselAreaOptions" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('Display_timeliness')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.timeLimitType" :options="ageingOptions" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('is_there')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.isRedirect" :options="isJumpOptions" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('redirect_target')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.redirectTypeId" :options="jumpTypeOptions" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('status')" label-placement="left" :show-feedback="false">
                <n-select class="w-140" type="text" v-model:value="params.status" :options="statusOptions" />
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
            <n-button type="info" @click="handleShowModal()">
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
            :gameVenueList="gameVenueOptions"
            :displayPlatformOptions="displayPlatformOptions"
            :carouselCategory="params.carouselCategory" />
    </CommonPage>
</template>
