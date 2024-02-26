<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NInput, NInputNumber } from 'naive-ui';
    import TheIcon from '@/components/custom/TheIcon.vue';
    import { useList, useCustomModal } from '@/hooks';
    import { getGameCategoryList, gameCategorySave, gameCategoryUpdate } from '@/api';

    interface Props {
        show: boolean;
    }

    interface Params {
        categoryName: string;
        pageNum: number;
        pageSize: number;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const params = ref<Params>({
        categoryName: '',
        pageNum: 1,
        pageSize: 20,
    });

    const { tableLoading, dataList, searchLoading, resetLoading, pagination, handleQuery, handleReset, getData } = useList<
        Params,
        Request_API.GameCategory
    >({
        params,
        queryMethod: getGameCategoryList,
    });

    const { title, showModal } = useCustomModal(props, emit, {
        title: [t('游戏分类管理')],
    });

    const handleInit = () => {
        dataList.value.forEach(item => {
            item.isEditing = false;
            item.loading = false;
        });
        if (dataList.value[dataList.value.length - 1].categoryNameCn) {
            dataList.value.push({ categoryNameCn: '', categorySort: undefined, isEditing: false });
        }
    };

    const columns: DataTableColumns<Request_API.GameCategory> = [
        {
            title: t('分类名'),
            key: 'categoryNameCn',
            width: 200,
            align: 'center',
            render(row: any) {
                return row.isEditing ? <NInput v-model:value={row.categoryNameCn}></NInput> : row.categoryNameCn;
            },
        },
        {
            title: t('排序'),
            key: 'categorySort',
            width: 200,
            align: 'center',
            render(row: any) {
                return row.isEditing ? <NInputNumber v-model:value={row.categorySort}></NInputNumber> : row.categorySort;
            },
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(rowData) {
                return rowData.id ? (
                    <NSpace justify="center">
                        {rowData.isEditing ? (
                            <NButton type="success" size="small" onClick={() => handleUpdate(rowData)} loading={rowData.loading}>
                                {{
                                    default: () => t('保存'),
                                    icon: () => <TheIcon icon="ant-design:save-outlined"></TheIcon>,
                                }}
                            </NButton>
                        ) : (
                            <NButton type="warning" size="small" onClick={() => setEditing(rowData)}>
                                {{
                                    default: () => t('编辑'),
                                    icon: () => <TheIcon icon="ant-design:edit-outlined"></TheIcon>,
                                }}
                            </NButton>
                        )}
                    </NSpace>
                ) : (
                    <NSpace justify="center">
                        {rowData.isEditing ? (
                            <NButton type="success" size="small" onClick={() => handleUpdate(rowData)} loading={rowData.loading}>
                                {{
                                    default: () => t('保存'),
                                    icon: () => <TheIcon icon="ant-design:save-outlined"></TheIcon>,
                                }}
                            </NButton>
                        ) : (
                            <NButton type="info" size="small" onClick={() => setEditing(rowData)}>
                                {{
                                    default: () => t('新增'),
                                    icon: () => <TheIcon icon="ant-design:plus-circle-outlined"></TheIcon>,
                                }}
                            </NButton>
                        )}
                    </NSpace>
                );
            },
        },
    ];

    const handleUpdate = async (rowData: Request_API.GameCategory) => {
        if (!rowData.categoryNameCn) {
            window.$message?.error(t('请输入游戏分类名称'));
            return;
        }
        const params = {
            id: rowData.id,
            categorySort: rowData.categorySort,
            categoryNameCn: rowData.categoryNameCn,
        };
        rowData.loading = true;
        try {
            rowData.id ? await gameCategoryUpdate({ params }) : await gameCategorySave({ params });
            await getData();
            handleInit();
        } finally {
            rowData.loading = false;
        }
    };

    const setEditing = (rowData: Request_API.GameCategory) => {
        if (dataList.value.filter(item => item.isEditing).length > 0) {
            window.$message?.error(t('请先保存正在编辑的游戏分类'));
        } else {
            if (!rowData.categoryNameCn) {
                dataList.value.push({ categoryNameCn: '', categorySort: undefined, isEditing: false });
            }
            rowData.isEditing = true;
        }
    };

    const onQuery = async () => {
        await handleQuery();
        handleInit();
    };

    const onReset = async () => {
        await handleReset();
        handleInit();
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-1000" :title="title" :handleInit="handleInit" :hidenfooter="true">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('游戏分类名称')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.categoryName" />
            </n-form-item>
            <n-button type="primary" @click="onQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button type="warning" @click="onReset" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable max-height="550" min-height="550" :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" />
    </CustomModal>
</template>
