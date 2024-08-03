<!--
 * @Author: your name
 * @Date: 2024-07-31 14:39:35
 * @LastEditors: your name
 * @LastEditTime: 2024-08-02 17:18:22
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\game\category\index.vue
-->
<script setup lang="tsx">
    import { queryMerchantGameCategoryPage } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton, NImage, NSpace } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';
    import Edit from './components/edit.vue';

    const { t } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        categoryName: '',
    });

    const {
        pagination,
        dataList,
        tableLoading,
        showModel,
        searchLoading,
        curItemdetail,
        resetLoading,
        handleQuery,
        handleReset,
        handleShowModal,
        getData,
    } = useList<any, any>({
        params,
        queryMethod: queryMerchantGameCategoryPage,
    });

    const ISENABLED = {
        1: t('启用'),
        2: t('禁用'),
    };

    const ISENABLEDCOLOR = {
        1: '#18a058',
        2: '#d03050',
    };

    const columns: DataTableColumns<any> = [
        {
            title: t('排序'),
            key: 'categorySort',
            align: 'center',
            width: 60,
            fixed: 'left',
        },
        {
            title: t('中文名称'),
            key: 'categoryNameCn',
            align: 'center',
        },
        {
            title: t('英文名称'),
            key: 'categoryNameEn',
            align: 'center',
        },
        {
            title: 'PC' + t('分类图标'),
            key: 'iconPc',
            align: 'center',
            render(row) {
                return <NImage src={row.iconPc} width={40} height={40} class="border-rd-50%"></NImage>;
            },
        },
        {
            title: 'APP' + t('分类图标'),
            key: 'iconApp',
            align: 'center',
            render(row) {
                return <NImage src={row.iconApp} width={40} height={40} class="border-rd-50%"></NImage>;
            },
        },
        {
            title: t('状态'),
            key: 'isEnabled',
            align: 'center',
            render(row) {
                return (
                    <NButton text text-color={ISENABLEDCOLOR[row.isEnabled]}>
                        {{ default: () => ISENABLED[row.isEnabled] }}
                    </NButton>
                );
            },
        },
        {
            title: t('创建人'),
            key: 'createdBy',
            align: 'center',
        },
        {
            title: t('更新人'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('更新时间'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 160,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton type="primary" size="small" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('编辑'), icon: () => <TheIcon icon="ant-design:edit-outlined" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage>
        <n-space class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('分类名称')">
                <CustomInput v-model:value="params.categoryName" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'game:gameCategory:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'game:gameCategory:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <Edit v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>
