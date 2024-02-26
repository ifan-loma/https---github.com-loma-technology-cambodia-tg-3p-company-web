<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NInput } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import addEdit from './addEdit.vue';
    import { useList } from '@/hooks';
    import { postfindSysMultipleLanguageList, deleteSysMultipleLanguage, postupdateSysMultipleLanguage } from '@/api';
    import { useLangStore } from '@/store';

    interface API_PARAMS_TYPE {
        languageCode: string;
        description: string;
        type: number;
        itemCode: number;
    }

    const langStore = useLangStore();
    const { t } = useI18n();

    const params = ref<Request_API.findSysMultipleLanguageListParams>({
        pageNum: 1,
        pageSize: 20,
        description: '',
        languageCode: null,
        languageName: '',
        type: 0,
    });

    const {
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleMap,
        handleQuery,
        handleReset,
        handleShowModal,
        getData,
    } = useList<Request_API.findSysMultipleLanguageListParams, Record<string, any>>({
        params,
        queryMethod: postfindSysMultipleLanguageList,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteSysMultipleLanguage,
                text: '确定要删除该条目吗',
                successText: '操作成功',
            },
        ],
    });

    const columns = computed(() => {
        const dynamicColumns = langStore.getlanguageLabel?.map(item => {
            return {
                title: t(item.languageName),
                key: item.languageCode,
                align: 'center',
                width: 150,
                render(row: any) {
                    return (
                        <NSpace justify="center">
                            <NInput value={row[item.languageCode]} onInput={value => (row[item.languageCode] = value)} minlength={1} />{' '}
                        </NSpace>
                    );
                },
            };
        });
        const actions = [
            {
                title: t('操作'),
                key: 'status',
                align: 'center',
                width: 100,
                fixed: 'right',
                render(row) {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('保存')}
                                icon="ant-design:save-outlined"
                                loading={row.loading}
                                type="success"
                                onClick={() => handleUpdate(row)}
                            />
                            <IconButton
                                text={t('删除')}
                                icon="ant-design:delete-outlined"
                                type="error"
                                onClick={() => handleMap.delete({ params: { itemCode: row.id } })}
                            />
                        </NSpace>
                    );
                },
            },
        ];
        return [...dynamicColumns, ...actions] as DataTableColumns<any>;
    });

    const handleUpdate = async (data: any) => {
        data.loading = true;
        try {
            const params: API_PARAMS_TYPE[] = langStore.getlanguageLabel.map(item => {
                return {
                    languageCode: item.languageCode,
                    description: '',
                    type: 0,
                    itemCode: data.id,
                };
            });
            params.forEach(item => {
                if (data[item.languageCode]) item.description = data[item.languageCode];
            });
            await postupdateSysMultipleLanguage({ params: params });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            getData();
        } finally {
            data.loading = false;
        }
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space vertical class="mb-10">
            <n-space inline>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('条目名称中文')">
                    <n-input v-model:value="params.description" :placeholder="$t('请输入')" />
                </n-form-item>
                <n-button class="mr-2" color="#149f63" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" :size="16" />
                    </template>
                    {{ $t('查询') }}
                </n-button>
                <n-button @click="handleReset" color="#ef9f1d" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" :size="16" />
                    </template>
                    {{ $t('重置') }}
                </n-button>
                <n-button type="info" @click="handleShowModal()">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                    </template>
                    {{ $t('添加条目') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
        <addEdit v-model:show="showModel" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
