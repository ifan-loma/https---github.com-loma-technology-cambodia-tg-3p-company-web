<script lang="tsx" setup>
    import { postOperationLogPageDropdown, queryOperationLogList } from '@/api';
    import { useList } from '@/hooks';

    import { NTag, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<Request_API.operationLogParams>({
        pageNum: 1,
        pageSize: 20,
        operationPage: null,
        type: 1,
        operationIP: '',
    });

    const { dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset } = useList<
        Request_API.operationLogParams,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: queryOperationLogList,
    });

    const columns: DataTableColumns<Request_API.operationLogResult> = [
        {
            title: t('operation_page'),
            key: 'operationPageName',
            align: 'center',
            width: 250,
            fixed: 'left',
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('operation_type'),
            key: 'operationType',
            align: 'center',
            width: 150,
            render(row) {
                return row.operationType === 1 ? (
                    <NTag round type="success">
                        {t('add_new')}
                    </NTag>
                ) : row.operationType === 2 ? (
                    <NTag round type="warning">
                        {t('modify')}
                    </NTag>
                ) : row.operationType === 3 ? (
                    <NTag round type="error">
                        {t('delete')}
                    </NTag>
                ) : row.operationType === 4 ? (
                    <NTag round type="info">
                        {t('query')}
                    </NTag>
                ) : (
                    ''
                );
            },
        },
        {
            title: t('operation_object'),
            key: 'operateDescription',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
        },

        {
            title: t('before_operation'),
            key: 'operationBefore',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('after_operation'),
            key: 'operationAfter',
            align: 'center',
            width: 200,
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('operator'),
            key: 'updatedBy',
            align: 'center',
            width: 200,
        },
        {
            title: t('operation_ip'),
            key: 'operateIp',
            align: 'center',
            width: 200,
        },
        {
            title: t('operation_time'),
            key: 'operationTime',
            align: 'center',
            width: 200,
            fixed: 'right',
        },
    ];

    const optionList = [
        { value: 1, label: t('operator') },
        { value: 2, label: t(' operation_ip') },
    ];
    const operationLogDropDown = ref([]);

    const _postOperationLogPageDropdown = async () => {
        const { datas } = await postOperationLogPageDropdown({ params: {} });
        operationLogDropDown.value = datas;
    };
    _postOperationLogPageDropdown();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('operation_page')">
                <n-select
                    class="w-180"
                    v-model:value="params.operationPage"
                    :options="operationLogDropDown"
                    value-field="operationPageVal"
                    label-field="operationPage" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-180" v-model:value="params.type" :options="optionList" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.operationIP" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
