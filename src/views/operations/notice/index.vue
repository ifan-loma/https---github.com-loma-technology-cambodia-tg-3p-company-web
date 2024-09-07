<script lang="tsx" setup>
    import { deleteMerchantAnnouncementConfig, getMerchantAnnouncementConfigByCriteria, updateMerchantAnnouncementConfigStatus } from '@/api';
    import { CustomInput, IconButton, TheIcon } from '@/components/custom/index';
    import { useLangLabel, useList } from '@/hooks';
    import { NButton, NSpace, NTag, type DataTableColumns, type DialogReactive } from 'naive-ui';
    import { addEditModal } from './components';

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
        { value: '', label: t('all') },
        { value: 1, label: t('enable') },
        { value: 2, label: t('disable') },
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
                text: t('delete_announcement'),
                successText: t('operation_successful'),
            },
        ],
        rangeOptions: ['startTime', 'endTime'],
    });

    const _updateMerchantAnnouncementConfigStatus = async (id: number, status: number) => {
        if (status) {
            const dialog = window.$dialog?.success({
                title: t('tip'),
                content: t('this_action_will_publish') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateMerchantAnnouncementConfigStatus({ params: { id: id, status: status } });
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                        getData();
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.error({
                title: t('tip'),
                content: t('this_action_will_unpublish') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await updateMerchantAnnouncementConfigStatus({ params: { id: id, status: status } });
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                        getData();
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns = computed(() => {
        const actions = [
            {
                title: t('language'),
                key: 'title',
                align: 'center',
                width: 100,
                render(row) {
                    return languageList.value.find(item => item.languageCode === row.languageCode)?.languageName;
                },
            },
            {
                title: t('title'),
                key: 'title',
                align: 'center',
                width: 200,
            },
            {
                title: t('status'),
                key: 'status',
                width: 150,
                align: 'center',
                render(row) {
                    return row.isEnabled ? (
                        <NTag round type="success">
                            {t('publish')}
                        </NTag>
                    ) : (
                        <NTag round type="error">
                            {t('off_the')}
                        </NTag>
                    );
                },
            },
            {
                title: t('creation_time'),
                key: 'createdTime',
                align: 'center',
                width: 200,
            },

            {
                title: t('update_time'),
                key: 'updatedTime',
                width: 200,
                align: 'center',
            },
            {
                title: t('updater'),
                key: 'updatedBy',
                width: 150,
                align: 'center',
            },
            {
                title: t('sort'),
                key: 'sort',
                width: 100,
                align: 'center',
                render(row) {
                    return row.sort;
                },
            },
            {
                title: t('operation'),
                key: 'index',
                align: 'center',
                width: 200,
                fixed: 'right',
                render(row) {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('edit')}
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
                                    text={t('off_the')}
                                    icon="ant-design:close-circle-filled"
                                    type="error"
                                    onClick={() => _updateMerchantAnnouncementConfigStatus(row.id, 0)}
                                />
                            ) : (
                                <IconButton
                                    text={t('publish')}
                                    icon="ant-design:check-circle-filled"
                                    type="success"
                                    onClick={() => _updateMerchantAnnouncementConfigStatus(row.id, 1)}
                                />
                            )}
                            <IconButton
                                text={t('delete')}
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
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('title')">
                <CustomInput v-model:value="params.title" />
            </n-form-item>

            <n-form-item :label="$t('creation_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('status')">
                <n-select class="w-180" v-model:value="params.isEnabled" :options="STATUS" />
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
                {{ $t('add_new') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <addEditModal v-model:show="showModel" @getData="getData" :dataList="dataList" :curItemdetail="curItemdetail" :detailMode="detailMode" />
    </CommonPage>
</template>
