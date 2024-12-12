<script lang="tsx" setup>
    import { deleteMerchantAnnouncementConfig, getMerchantAnnouncementConfigByCriteria } from '@/api';
    import { CustomInput, TheIcon } from '@/components/custom/index';
    import { useLangLabel, useList } from '@/hooks';
    import { NButton, NSpace } from 'naive-ui';
    import { addEditModal } from './components';
    defineOptions({
        name: 'notice',
    });
    const { t } = useI18n();

    const { languageList } = useLangLabel();
    const params = ref({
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
        { value: 1, label: t('publish') },
        { value: 0, label: t('off_the') },
    ];

    const RECIPIENTTYPE = {
        0: t('all'),
        1: t('member'),
        2: t('agent'),
    };

    const _deleteMerchantAnnouncementConfig = (id: number) => {
        return deleteMerchantAnnouncementConfig({ params: { id } });
    };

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
    } = useList({
        params,
        queryMethod: getMerchantAnnouncementConfigByCriteria,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: _deleteMerchantAnnouncementConfig,
                text: t('delete_announcement'),
                successText: t('operation_successful'),
            },
        ],
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns = [
        {
            title: t('sort'),
            key: 'sort',
            width: 80,
            align: 'center',
        },
        {
            title: t('language'),
            key: 'title',
            align: 'center',
            width: 140,
            render(row: any) {
                return languageList.value.find(item => item.languageCode === row.languageCode)?.languageName;
            },
        },
        {
            title: t('title'),
            key: 'title',
            align: 'center',
            minWidth: 200,
        },
        {
            title: t('recipient'),
            key: 'recipientType',
            align: 'center',
            width: 120,
            render(row: any) {
                return RECIPIENTTYPE[row.recipientType];
            },
        },
        {
            title: t('status'),
            key: 'status',
            width: 150,
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.isEnabled ? 'success' : 'error'}>
                        {{ default: () => (row.isEnabled ? t('publish') : t('off_the')) }}
                    </NButton>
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
            title: t('updater'),
            key: 'updatedBy',
            width: 150,
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            width: 170,
            align: 'center',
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
                        <NButton
                            text
                            type="primary"
                            onClick={() => {
                                detailMode.value = false;
                                handleShowModal(row);
                            }}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit"></TheIcon> }}
                        </NButton>
                        <NButton text type="error" onClick={() => handleMap.delete(row.id)}>
                            {{ default: () => t('delete'), icon: () => <TheIcon icon="ep:delete"></TheIcon> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];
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
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('status')">
                <n-select class="w-180" v-model:value="params.isEnabled" :options="STATUS" />
            </n-form-item>

            <n-button type="success" v-auth="'query'" @click="handleQuery" :loading="searchLoading">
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
        <addEditModal
            v-model:show="showModel"
            @getData="getData"
            :dataList="dataList"
            :languageList="languageList"
            :curItemdetail="curItemdetail"
            :detailMode="detailMode" />
    </CommonPage>
</template>
