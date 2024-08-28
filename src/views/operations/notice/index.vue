<script lang="tsx" setup>
    import { type DataTableColumns, type DialogReactive, NSpace, NButton, NTag } from 'naive-ui';
    import { TheIcon, IconButton, CustomInput } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { useList, useLangLabel } from '@/hooks';
    import { getMerchantAnnouncementConfigByCriteria, deleteMerchantAnnouncementConfig, updateMerchantAnnouncementConfigStatus } from '@/api';

    const { t } = useI18n();

    const { languageList } = useLangLabel();
    const params = ref<Request_API.merchantAnnouncementConfigParams>({
        title: '',
        isEnabled: '',
        startTime: '',
        endTime: '',
        pageNum: 1,
        pageSize: 20,
    });

    const detailMode = ref(false);
    const STATUS = [
        { value: '', label: t('全部') },
        { value: 1, label: t('启用') },
        { value: 2, label: t('禁用') },
    ];
    const {
        range,
        handleupdateRange,
        tableLoading,
        curItemdetail,
        dataList,
        searchLoading,
        resetLoading,
        pagination,
        showModel,
        handleMap,
        handleShowModal,
        handleQuery,
        handleReset,
        getData,
    } = useList<Request_API.merchantAnnouncementConfigParams, Request_API.merchantAnnouncementConfigRes>({
        params,
        queryMethod: getMerchantAnnouncementConfigByCriteria,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteMerchantAnnouncementConfig,
                text: '确定删除该公告',
                successText: '操作成功',
            },
        ],
        rangeOptions: ['startTime', 'endTime'],
    });

    const _updateMerchantAnnouncementConfigStatus = async (id: number, status: number) => {
        if (status) {
            const dialog = window.$dialog?.success({
                title: t('提示'),
                content: t('确定要上架吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateMerchantAnnouncementConfigStatus({ params: { id: id, status: status } });
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                        getData();
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('确定要下架吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateMerchantAnnouncementConfigStatus({ params: { id: id, status: status } });
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                        getData();
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns = computed(() => {
        // const dynamicColumns = langStore.languageLabelList?.map(item => {
        //     return {
        //         title: t(item.languageName) + ' ' + t('标题'),
        //         key: item.languageCode,
        //         align: 'center',
        //         width: 150,
        //         ellipsis: {
        //             tooltip: true,
        //         },
        //         render(row: any) {
        //             const languageDetails = row.detailsList.find(detail => detail.languageCode === item.languageCode);
        //             return <NSpace justify="center">{languageDetails ? languageDetails.messageTitle : '-'}</NSpace>;
        //         },
        //     };
        // });
        const actions = [
            {
                title: t('语种'),
                key: 'title',
                align: 'center',
                width: 100,
                render(row) {
                    return languageList.value.find(item => item.languageCode === row.languageCode)?.languageName;
                },
            },
            {
                title: t('标题'),
                key: 'title',
                align: 'center',
                width: 200,
            },
            // {
            //     title: t('内容'),
            //     key: 'content',
            //     align: 'center',
            //     width: 200,
            //     ellipsis: {
            //         tooltip: true,
            //     },
            //     render(row) {
            //         return row.content.replace(/<[^>]*>/g, '');
            //     },
            // },
            {
                title: t('状态'),
                key: 'status',
                width: 150,
                align: 'center',
                render(row) {
                    return row.isEnabled ? (
                        <NTag round type="success">
                            {t('上架')}
                        </NTag>
                    ) : (
                        <NTag round type="error">
                            {t('下架')}
                        </NTag>
                    );
                },
            },
            {
                title: t('创建时间'),
                key: 'createdTime',
                align: 'center',
                width: 200,
            },

            {
                title: t('最后更新时间'),
                key: 'updatedTime',
                width: 200,
                align: 'center',
            },
            {
                title: t('最后更新人'),
                key: 'updatedBy',
                width: 150,
                align: 'center',
            },
            {
                title: t('排序'),
                key: 'sort',
                width: 100,
                align: 'center',
                render(row) {
                    return row.sort;
                },
            },
            {
                title: t('操作'),
                key: 'index',
                align: 'center',
                width: 200,
                fixed: 'right',
                render(row) {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('查看')}
                                auth="detail"
                                icon="ant-design:folder-view-outlined"
                                type="warning"
                                onClick={() => {
                                    detailMode.value = true;
                                    handleShowModal(row);
                                }}
                            />
                            <IconButton
                                text={t('编辑')}
                                icon="ant-design:edit-outlined"
                                type="info"
                                onClick={() => {
                                    detailMode.value = false;
                                    handleShowModal(row);
                                }}
                                auth="edit"
                            />
                            {row.isEnabled ? (
                                <IconButton
                                    text={t('下架')}
                                    icon="ant-design:close-circle-filled"
                                    type="error"
                                    onClick={() => _updateMerchantAnnouncementConfigStatus(row.id, 0)}
                                />
                            ) : (
                                <IconButton
                                    text={t('上架')}
                                    icon="ant-design:check-circle-filled"
                                    type="success"
                                    onClick={() => _updateMerchantAnnouncementConfigStatus(row.id, 1)}
                                />
                            )}
                            <IconButton
                                text={t('删除')}
                                icon="ant-design:delete-outlined"
                                type="error"
                                onClick={() => handleMap.delete(row.id)}
                                auth="delete"
                            />
                        </NSpace>
                    );
                },
            },
        ];
        return [...actions] as DataTableColumns<Request_API.merchantAnnouncementConfigRes>;
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('标题')">
                <CustomInput v-model:value="params.title" />
            </n-form-item>

            <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('状态')">
                <n-select class="w-180" v-model:value="params.isEnabled" :options="STATUS" />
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
            <n-button
                type="info"
                @click="
                    {
                        detailMode = false;
                        handleShowModal();
                    }
                ">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <addEditModal v-model:show="showModel" @getData="getData" :dataList="dataList" :curItemdetail="curItemdetail" :detailMode="detailMode" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
