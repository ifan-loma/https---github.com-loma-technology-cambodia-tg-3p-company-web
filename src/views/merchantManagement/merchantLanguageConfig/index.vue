<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { addEditModal } from './components';
    import { useList, useMerchantsList } from '@/hooks';
    import { postViewLanguageMapping } from '@/api';

    const { t } = useI18n();

    const params = ref<Request_API.viewLanguageMappingParams>({
        pageNum: 1,
        pageSize: 20,
        merchantId: null,
    });

    const {
        curItemdetail,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleReset,
        handleShowModal,
        getData,
    } = useList<Request_API.viewLanguageMappingParams, Request_API.viewLanguageMappingRes>({
        params,
        queryMethod: postViewLanguageMapping,
    });

    const { merchantList } = useMerchantsList();

    const columns: DataTableColumns<Request_API.viewLanguageMappingRes> = [
        {
            title: t('商户名称'),
            key: 'merchantName',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            // title: t('支持语言'),
            title: () => {
                return <div class="text-center">{t('支持语言')}</div>;
            },
            key: 'languageListVos',
            width: 300,
            align: 'left',
            render(row) {
                return row.languageListVos.map(item => (
                    <NTag type="success" size="small" key={item.languageName} class="mr-6 mb-6">
                        {item.languageName}
                    </NTag>
                ));
            },
        },
        {
            title: t('创建人'),
            key: 'createdBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 300,
        },
        {
            title: t('最后操作人'),
            key: 'updatedBy',
            align: 'center',
            width: 150,
        },
        {
            title: t('最后操作时间'),
            key: 'updatedTime',
            align: 'center',
            width: 300,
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
                        <IconButton text={t('编辑')} icon="ant-design:edit-outlined" type="primary" onClick={() => handleShowModal(row)} />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('商户名称')">
                <n-select class="w-180" v-model:value="params.merchantId" :options="merchantList" label-field="merchantName" value-field="id" />
            </n-form-item>
            <n-button class="mr-2" type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
            <n-button @click="$router.push('/merchantManagement/merchantLanguageManagement')" type="primary">
                <template #icon>
                    <TheIcon icon="ant-design:setting-filled" />
                </template>
                {{ $t('语言管理') }}
            </n-button>
        </n-space>
        <CustomdataTable fixedWidth :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" :pagination="pagination" />
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" :merchantList="merchantList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
