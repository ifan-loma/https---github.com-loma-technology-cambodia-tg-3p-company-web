<!--
 * @Author: your name
 * @Date: 2024-07-31 14:39:35
 * @LastEditors: your name
 * @LastEditTime: 2024-08-02 14:47:33
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agent\agentList\index.vue
-->
<script lang="tsx" setup>
    import { queryPageAgentList } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';

    const { t } = useI18n();

    const router = useRouter();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        agentStatus: 0, //代理状态 0是锁定 1是正常 3是删除 Agent status: 0 is locked, 1 is normal, and 3 is deleted
        agentUserName: '', //用户名称 Agent user name
        includeSubordinates: true, //是否包含下级 true 是包含 false不包含 默认不包含 Include subordinates? true for yes, false for no, default is false
        startTime: '', //开始时间 yyyy-MM-dd HH:mm:ss Start time: yyyy-MM-dd HH:mm:ss
        endTime: '', //结束时间 yyyy-MM-dd HH:mm:ss End time: yyyy-MM-dd HH:mm:ss
    });

    const {
        tableLoading,
        curItemdetail,
        dataList,
        searchLoading,
        resetLoading,
        pagination,
        showModel,
        handleShowModal,
        handleQuery,
        handleReset,
        getData,
    } = useList<Params, Request_API.GameVenue>({
        params,
        queryMethod: queryPageAgentList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns<Request_API.GameVenue> = [
        {
            title: t('排序'),
            key: 'sort',
            align: 'center',
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('场馆名称')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.gameVenueName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-button type="primary" v-auth="'query'" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" v-auth="'query'" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
    </CommonPage>
</template>
