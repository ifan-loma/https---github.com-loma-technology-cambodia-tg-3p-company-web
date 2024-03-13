<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-13 11:07:59
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\thirdPartyAccount\index.vue
-->
<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';

    const { t } = useI18n();

    interface paramsType {
        account: string;
        accountType: number | string;
        gamePlatform: string;
    }

    const params = ref<paramsType>({
        accountType: 1, //账号类型
        account: '', //账号
        gamePlatform: '', //游戏平台
    });

    const { tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading, dataList } = useList<
        paramsType,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: postOperationLogs,
    });

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('我方账号'),
                key: 'ourAccountNumber',
                align: 'center',
            },
            {
                title: t('第三方游戏账号级 '),
                key: 'thirdPartyGameAccounts',
                align: 'center',
            },
            {
                title: t('游戏平台'),
                key: 'gamePlatform',
                align: 'center',
            },
        ];
    };

    const columns = createColumns();

    const _handleReset = () => {
        handleReset;
    };

    //账号
    const ACCOUNTTYPE = [
        {
            label: t('我的账号'),
            value: 1,
        },
        {
            label: t('第三方游戏账号'),
            value: 2,
        },
    ];
    const GAMEPLATFORM = [
        {
            label: t('全部'),
            value: '',
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.accountType" :options="ACCOUNTTYPE" class="w-240" />
                <n-input v-model:value="params.account" :placeholder="$t('请输入账号')" />
            </n-form-item>
            <n-form-item :label="$t('游戏平台')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.gamePlatform" :options="GAMEPLATFORM" class="w-160" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
