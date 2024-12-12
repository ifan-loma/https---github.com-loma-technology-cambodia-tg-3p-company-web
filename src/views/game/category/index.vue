<script setup lang="tsx">
    import { queryMerchantGameCategoryPage } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton, NImage, NSpace } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';
    import Edit from './components/edit.vue';
    defineOptions({
        name: 'category',
    });
    const { t, locale } = useI18n();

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
        1: t('enable'),
        2: t('disable'),
    };

    const ISENABLEDCOLOR = {
        1: '#18a058',
        2: '#d03050',
    };

    const columns: DataTableColumns<any> = [
        {
            title: t('sort'),
            key: 'categorySort',
            align: 'center',
            width: 60,
            fixed: 'left',
        },
        {
            title: t('name'),
            key: 'categoryName',
            align: 'center',
            render(row) {
                return row.list.find(item => item.languageCode === locale.value)?.categoryName;
            },
        },
        {
            title: 'PC' + t('category_icon'),
            key: 'iconPc',
            align: 'center',
            render(row) {
                return (
                    <NImage
                        src={row.list.find(item => item.languageCode === locale.value)?.iconPc}
                        width={40}
                        height={40}
                        class="border-rd-50%"></NImage>
                );
            },
        },
        {
            title: 'APP' + t('category_icon'),
            key: 'iconApp',
            align: 'center',
            render(row) {
                return (
                    <NImage
                        src={row.list.find(item => item.languageCode === locale.value)?.iconApp}
                        width={40}
                        height={40}
                        class="border-rd-50%"></NImage>
                );
            },
        },
        {
            title: t('status'),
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
            title: t('updater'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 160,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton type="primary" size="small" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ant-design:edit-outlined" /> }}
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
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('category_name')">
                <CustomInput v-model:value="params.categoryName" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'game:gameCategory:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'game:gameCategory:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <Edit v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>
