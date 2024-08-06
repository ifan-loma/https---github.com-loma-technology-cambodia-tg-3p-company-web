<!--
 * @Author: your name
 * @Date: 2024-07-31 14:39:35
 * @LastEditors: your name
 * @LastEditTime: 2024-08-06 13:50:34
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agent\agentList\index.vue
-->
<script lang="tsx" setup>
    import { queryPageAgentList } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { Edit } from './components';

    const { t } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        agentStatus: '', //代理状态 0是锁定 1是正常 3是删除 Agent status: 0 is locked, 1 is normal, and 3 is deleted
        agentUserName: '', //代理名称 Agent user name
        includeSubordinates: 0, //是否包含下级 true 是包含 false不包含 默认不包含 Include subordinates? true for yes, false for no, default is false
        startTime: '', //开始时间 yyyy-MM-dd HH:mm:ss Start time: yyyy-MM-dd HH:mm:ss
        endTime: '', //结束时间 yyyy-MM-dd HH:mm:ss End time: yyyy-MM-dd HH:mm:ss
    });

    const INCLUDESUBORDINATES = [
        {
            label: t('包含'),
            value: 1,
        },
        {
            label: t('不包含'),
            value: 0,
        },
    ];

    const AGENTSTATUS = [
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('正常'),
            value: 1,
        },
        {
            label: t('禁用'),
            value: 0,
        },
    ];

    const {
        searchLoading,
        resetLoading,
        showModel,
        curItemdetail,
        handleReset,
        range,
        handleupdateRange,
        handleQuery,
        pagination,
        tableLoading,
        dataList,
    } = useList({
        params,
        queryMethod: queryPageAgentList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns<Request_API.GameVenue> = [
        {
            title: t('代理账号'),
            key: 'agentAccount',
            align: 'center',
        },
        {
            title: t('用户ID'),
            key: 'userId',
            align: 'center',
        },
        {
            title: t('上级代理ID'),
            key: 'parentAgentId',
            align: 'center',
        },
        {
            title: t('上级代理账号'),
            key: 'parentAgentName',
            align: 'center',
        },

        {
            title: t('代理返佣比例') + '%',
            key: 'commissionRatio',
            align: 'center',
        },
        {
            title: t('商户ID'),
            key: 'merchantId',
            align: 'center',
        },
        {
            title: t('代理状态'),
            key: 'isEnabled',
            align: 'center',
        },
        {
            title: t('注册时间'),
            key: 'registeredTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('押金'),
            key: 'depositAmount',
            align: 'center',
        },
        {
            title: t('剩余押金'),
            key: 'remainingAmount',
            align: 'center',
        },
        {
            title: t('谷歌验证码'),
            key: 'twoFaEnabled',
            align: 'center',
        },
        {
            title: t('下级代理数'),
            key: 'subagentCount',
            align: 'center',
        },
        {
            title: t('团队会员数'),
            key: 'teamMemberCount',
            align: 'center',
        },
        {
            title: t('代理模型'),
            key: 'proxyModeType',
            align: 'center',
        },
        {
            title: t('代理层级'),
            key: 'proxyTiers',
            align: 'center',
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
            title: t('备注'),
            key: 'remarks',
            align: 'center',
        },
    ];

    const handleShowModal = () => {
        showModel.value = true;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理名称')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.agentUserName" :placeholder="$t('代理名称')" />
            </n-form-item>
            <n-form-item :label="$t('是否包含下级')" label-placement="left" :show-feedback="false">
                <n-select class="w-120" v-model:value="params.includeSubordinates" :options="INCLUDESUBORDINATES" />
            </n-form-item>
            <n-form-item :label="$t('代理状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-120" v-model:value="params.agentStatus" :options="AGENTSTATUS" />
            </n-form-item>
            <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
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
            <n-button type="info" @click="handleShowModal()" v-auth="'merchantList:add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增代理') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList"></CustomdataTable>
        <Edit v-model:show="showModel" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>
