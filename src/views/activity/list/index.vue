<script lang="tsx" setup>
    import { postqueryactivitiesList, postupdateActivityStatus } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useAcitvityList, useList } from '@/hooks';
    import { NButton, NSpace, NSwitch, NTag, type DataTableColumns } from 'naive-ui';
    import founding from '../founding/index.vue';

    import usePermission from '@/hooks/usePermission';
    defineOptions({
        name: 'activityList',
    });

    const { hasPermission } = usePermission();
    const { acitvitiesList } = useAcitvityList();

    const { t, locale } = useI18n();

    const params = ref<Request_API.activityListParams>({
        pageNum: 1,
        pageSize: 20,
        activeName: '',
        activeType: '',
        mainTitle: '',
        status: '',
        lastOperation: '',
        periodType: '',
    });

    const { dataList, searchLoading, resetLoading, pagination, tableLoading, handleQuery, handleReset, getData } = useList<
        Request_API.activityListParams,
        Request_API.activityListResult
    >({
        params,
        queryMethod: postqueryactivitiesList,
    });

    const activityActiveListOption = computed(() => {
        return [{ activityName: t('all'), activityId: '' }, ...acitvitiesList.value];
    });

    const handleStatus = async (rowData: Request_API.activityListResult) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('you_do_not'), duration: 1500 });
            return;
        }

        rowData.loading = true;
        try {
            await postupdateActivityStatus({ params: { activeId: rowData.activeId, status: Number(!rowData.status) } });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            rowData.status = Boolean(!rowData.status);
        } finally {
            rowData.loading = false;
        }
    };

    //新增活动
    const handleAdd = () => {
        foundingShow.value = true;
        activeId.value = '';
        activeType.value = '';
    };

    //编辑活动
    const foundingShow = ref(false);
    const activeId = ref('');
    const activeType = ref('');
    const handleEdit = (row: Request_API.activityListResult) => {
        if (!row.activeType) return;
        foundingShow.value = true;
        activeId.value = row.activeId.toString();
        activeType.value = row.activeType.toString();
    };

    const columns: DataTableColumns<Request_API.activityListResult> = [
        {
            title: t('activity_name'),
            key: 'activityNames',
            width: 200,
            align: 'center',
            fixed: 'left',
            render(row: any) {
                return row.activityNames?.filter(o => o.language === locale.value)[0].detail;
            },
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('activity_template'),
            key: 'activeType',
            width: 140,
            align: 'center',
            render(row) {
                return acitvitiesList.value.find((item: any) => item.activityId === row.activeType)?.activityName ?? '-';
            },
        },
        {
            title: t('activity_main'),
            key: 'mainTitle',
            width: 150,
            align: 'center',
            render(row: any) {
                return row.mainTitleCns?.filter((o: any) => o.language === locale.value)[0].detail;
            },
        },
        {
            title: t('activity_target'),
            key: 'target',
            width: 120,
            align: 'center',
            render(row) {
                return row.target ? (
                    <NTag size="small" round type="info">
                        {t('members_on')}
                    </NTag>
                ) : (
                    <NTag size="small" round type="primary">
                        {t('all_members')}
                    </NTag>
                );
            },
        },
        {
            title: t('activity_validity'),
            key: 'periodType',
            width: 120,
            align: 'center',
            render(row) {
                return (
                    <NTag size="small" round type={row.periodType.toString() === '0' ? 'success' : 'info'}>
                        {{ default: () => (row.periodType.toString() === '0' ? t('permanent') : t('limited_time')) }}
                    </NTag>
                );
            },
        },
        {
            title: t('activity_time'),
            key: 'periodType',
            width: 350,
            align: 'center',
            render(row) {
                return row.activityTimeStart + (row.activityTimeEnd ? ' - ' + row.activityTimeEnd : '');
            },
        },
        {
            title: t('status'),
            key: 'status',
            width: 100,
            align: 'center',
            render(row) {
                return row.status === 2 ? (
                    t('not_started')
                ) : row.status === 3 ? (
                    t('ended')
                ) : (
                    <NSwitch
                        value={Boolean(row.status)}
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
            title: t('updater'),
            key: 'lastOperation',
            width: 120,
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'lastOperationDate',
            width: 170,
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 120,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton
                            text
                            type="primary"
                            disabled={!acitvitiesList.value.find(item => item.activityId === row.activeType)?.activityName}
                            onClick={() => handleEdit(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit"></TheIcon> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    const status = [
        { value: '', label: t('all') },
        { value: 1, label: t('enable') },
        { value: 0, label: t('disable') },
    ];
    const periodType = [
        { value: '', label: t('all') },
        { value: 0, label: t('permanent') },
        { value: 1, label: t('limited_time') },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('activity_name')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.activeName" :placeholder="$t('please_enter')" class="!w-160" />
            </n-form-item>
            <n-form-item :label="$t('activity_template')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-140"
                    v-model:value="params.activeType"
                    :options="activityActiveListOption"
                    value-field="activityId"
                    label-field="activityName" />
            </n-form-item>
            <n-form-item :label="$t('activity_main')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.mainTitle" :placeholder="$t('please_enter')" class="!w-160" />
            </n-form-item>
            <n-form-item :label="$t('status')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.status" :options="status" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('activity_validity')" label-placement="left" :show-feedback="false">
                <n-select class="w-140" v-model:value="params.periodType" :options="periodType" />
            </n-form-item>
            <n-form-item :label="$t('updater')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.lastOperation" :placeholder="$t('please_enter')" class="!w-140" />
            </n-form-item>

            <n-button type="success" v-auth="'query'" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" v-auth="'query'" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="primary" v-auth="'add'" @click="handleAdd">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('add_new') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <founding v-model:show="foundingShow" :activeId="activeId" :activeType="activeType" @getData="getData" />
    </CommonPage>
</template>
