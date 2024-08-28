<script lang="tsx" setup>
    import { postqueryactivitiesList, postupdateActivityStatus } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useAcitvityList, useList } from '@/hooks';
    import { NButton, NSpace, NSwitch, NTag, type DataTableColumns } from 'naive-ui';

    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();
    const { acitvitiesList } = useAcitvityList();
    const router = useRouter();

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

    const { dataList, searchLoading, resetLoading, pagination, tableLoading, handleQuery, handleReset } = useList<
        Request_API.activityListParams,
        Request_API.activityListResult
    >({
        params,
        queryMethod: postqueryactivitiesList,
    });

    const activityActiveListOption = computed(() => {
        return [{ activityName: t('全部'), activityId: '' }, ...acitvitiesList.value];
    });

    const handleStatus = async (rowData: Request_API.activityListResult) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }

        rowData.loading = true;
        try {
            await postupdateActivityStatus({ params: { activeId: rowData.activeId, status: Number(!rowData.status) } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.status = Boolean(!rowData.status);
        } finally {
            rowData.loading = false;
        }
    };

    const handleEdit = (row: Request_API.activityListResult) => {
        if (!row.activeType) return;
        router.push({
            path: '/activity/founding',
            query: { id: row.activeId, activityType: row.activeType },
        });
    };

    const columns: DataTableColumns<Request_API.activityListResult> = [
        {
            title: t('活动名称'),
            key: 'activityNames',
            width: 200,
            align: 'center',
            fixed: 'left',
            render(row: any) {
                return row.activityNames.filter(o => o.language === locale.value)[0].detail;
            },
        },
        {
            title: t('活动模板'),
            key: 'activeType',
            width: 140,
            align: 'center',
            render(row) {
                return acitvitiesList.value.find((item: any) => item.activityId === row.activeType)?.activityName ?? '-';
            },
        },
        {
            title: t('活动主标题'),
            key: 'mainTitle',
            width: 150,
            align: 'center',
            render(row: any) {
                return row.mainTitleCns.filter((o: any) => o.language === locale.value)[0].detail;
            },
        },
        {
            title: t('活动对象'),
            key: 'target',
            width: 140,
            align: 'center',
            render(row) {
                return row.target ? (
                    <NTag round type="info">
                        {t('名单内会员')}
                    </NTag>
                ) : (
                    <NTag round type="primary">
                        {t('全部会员')}
                    </NTag>
                );
            },
        },
        {
            title: t('活动时效'),
            key: 'periodType',
            width: 140,
            align: 'center',
            render(row) {
                return row.periodType ? (
                    <NTag round type="success">
                        {t('永久')}
                    </NTag>
                ) : (
                    <NTag round type="info">
                        {t('限时')}
                    </NTag>
                );
            },
        },
        {
            title: t('活动时间'),
            key: 'periodType',
            width: 350,
            align: 'center',
            render(row) {
                return row.activityTimeStart + (row.activityTimeEnd ? ' - ' + row.activityTimeEnd : '');
            },
        },
        {
            title: t('状态'),
            key: 'status',
            width: 100,
            align: 'center',
            render(row) {
                return row.status === 2 ? (
                    '未开始'
                ) : row.status === 3 ? (
                    '已结束'
                ) : (
                    <NSwitch
                        value={Boolean(row.status)}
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
            title: t('最近操作人'),
            key: 'lastOperation',
            width: 150,
            align: 'center',
        },
        {
            title: t('最近操作时间'),
            key: 'lastOperationDate',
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
                            disabled={!acitvitiesList.value.find(item => item.activityId === row.activeType)?.activityName}
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            onClick={() => handleEdit(row)}
                            auth="edit"
                        />
                    </NSpace>
                );
            },
        },
    ];

    const status = [
        { value: '', label: t('全部') },
        { value: 1, label: t('启用') },
        { value: 0, label: t('禁用') },
    ];
    const periodType = [
        { value: '', label: t('全部') },
        { value: 1, label: t('永久') },
        { value: 0, label: t('限时') },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('活动名称')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.activeName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('活动模板')" label-placement="left" :show-feedback="false">
                <n-select
                    class="w-180"
                    v-model:value="params.activeType"
                    :options="activityActiveListOption"
                    value-field="activityId"
                    label-field="activityName" />
            </n-form-item>
            <n-form-item :label="$t('活动主标题')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.mainTitle" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.status" :options="status" />
            </n-form-item>
            <n-form-item :label="$t('最近操作人')" label-placement="left" :show-feedback="false">
                <CustomInput type="text" v-model:value="params.lastOperation" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('活动时效')" label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.periodType" :options="periodType" />
            </n-form-item>
            <n-button type="primary" v-auth="'query'" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" v-auth="'query'" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" v-auth="'add'" @click="router.push('/activity/founding')">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
