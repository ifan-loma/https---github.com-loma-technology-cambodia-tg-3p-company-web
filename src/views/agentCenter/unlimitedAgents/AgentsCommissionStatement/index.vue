<script lang="tsx" setup>
    import { NSpace, NButton, DialogReactive } from 'naive-ui';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { release, clear, agentList, subagentList } from './components';
    import {
        postagentCommissionsStatement,
        putbatchReleaseCommission,
        putcommissionOperation,
        getexportExcelAgentComission,
        postagentSubordinateCommissions,
    } from '@/api';

    const { t } = useI18n();

    const params = ref<Request_API.AgentCommissionsParams>({
        agentAccount: '',
        startDate: getToday().startDate,
        endDate: getToday().endDate,
        pageNum: 1,
        pageSize: 20,
    });
    const dataType = ref('today');
    const showClearModel = ref(false);
    const {
        curItemdetail,
        showModel,
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        exportLoading,
        getData,
        handleQuery,
        handleupdateRange,
        handleReset,
        rowKey,
        Export,
    } = useList<Request_API.AgentCommissionsParams, Request_API.AgentCommissionsParams>({
        params,
        queryMethod: postagentCommissionsStatement,
        exportMethod: getexportExcelAgentComission,
        rangeOptions: ['startDate', 'endDate'],
    });
    const agentListRef = ref<any>();
    const checkedrowkeys = ref<Array<number>>([]);
    const subordinateList = ref<Array<Request_API.AgentCommissionsRes>>([]);
    const showNextDetails = ref<Array<{ agentId: number; agentAccount: string }>>([]);

    const _postagentSubordinateCommissions = async (agentId: number) => {
        checkedrowkeys.value = [];
        tableLoading.value = true;
        try {
            const { datas } = await postagentSubordinateCommissions({ params: { ...params.value, agentId: agentId } });
            subordinateList.value = datas.data;
            pagination.itemCount = datas ? datas.count : 0;
        } finally {
            tableLoading.value = false;
        }
    };

    const handleSubordinateList = (rowData: Request_API.AgentCommissionsRes) => {
        _postagentSubordinateCommissions(rowData.agentId);
        showNextDetails.value.push({ agentId: rowData.agentId, agentAccount: rowData.agentAccount });
    };

    const handlePrevious = async (index: number) => {
        showNextDetails.value.splice(index + 1);
        const { agentId } = showNextDetails.value[index];
        await _postagentSubordinateCommissions(agentId);
    };
    const handleHome = () => {
        checkedrowkeys.value = [];
        showNextDetails.value = [];
    };

    const handleReleaseOperation = (rowData: Request_API.AgentCommissionsRes, operationCode: number) => {
        const data = { commissionAmount: rowData.commissionAmount, operationCode: operationCode, id: rowData.id };
        curItemdetail.value = data as any;
        showModel.value = true;
    };

    const handleClearOperation = (rowData: Request_API.AgentCommissionsRes, operationCode: number) => {
        const data = { operationCode: operationCode, id: rowData.id, commissionAmount: rowData.commissionAmount, agentAccount: rowData.agentAccount };
        curItemdetail.value = data as any;
        showClearModel.value = true;
    };

    const handleOperation = (id: number, operationCode: number, content: string) => {
        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: t(content),
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await putcommissionOperation({ params: { id: id, operationCode: operationCode } });
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    getData();
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    const _handleReset = () => {
        handleReset();
        initRange();
        dataType.value = 'today';
        showNextDetails.value = [];
        subordinateList.value = [];
    };

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    initRange();

    //批量发放
    const issueInBatchesHandle = async () => {
        if (!checkedrowkeys.value.length) {
            window.$message?.error(t('请选择要操作的数据'), { duration: 1000 });
        } else {
            await putbatchReleaseCommission({ params: { ids: checkedrowkeys.value } });
            window.$message?.success(t('操作成功'), { duration: 1000 });
        }
    };
    const handleCheck = (val: number[]) => {
        checkedrowkeys.value = val;
    };

    const _handleQuery = () => {
        showNextDetails.value.length
            ? _postagentSubordinateCommissions(showNextDetails.value[showNextDetails.value.length - 1].agentId)
            : handleQuery();
    };
    watchEffect(() => {
        console.log('111111111', pagination);
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentAccount" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('账变时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="_handleQuery" :loading="searchLoading">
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
            <n-button type="info" @click="issueInBatchesHandle">
                <template #icon>
                    <TheIcon icon="ant-design:delivered-procedure-outlined" :size="16" />
                </template>
                {{ $t('批量发放') }}
            </n-button>
            <n-button :loading="exportLoading" @click="Export">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" :size="16" />
                </template>
                {{ $t('导出') }}
            </n-button>
        </n-space>
        <template v-if="showNextDetails.length">
            <n-space inline class="my-10">
                <n-breadcrumb separator=">">
                    <n-breadcrumb-item @click="handleHome">{{ t('Home') }}</n-breadcrumb-item>
                    <n-breadcrumb-item v-for="(item, index) in showNextDetails" :key="index" @click="handlePrevious(index)">
                        {{ item.agentAccount }}
                    </n-breadcrumb-item>
                </n-breadcrumb>
            </n-space>
        </template>

        <subagentList
            v-if="showNextDetails.length"
            ref="subagentListRef"
            :data="subordinateList"
            :loading="tableLoading"
            :pagination="pagination"
            @handleSubordinateList="handleSubordinateList"
            :rowKey="rowKey"
            :checkedrowkeys="checkedrowkeys"
            @handleCheck="handleCheck" />

        <agentList
            v-else
            ref="agentListRef"
            :data="dataList"
            :pagination="pagination"
            :loading="tableLoading"
            :rowKey="rowKey"
            :checkedrowkeys="checkedrowkeys"
            @handleSubordinateList="handleSubordinateList"
            @handleOperation="handleOperation"
            @handleReleaseOperation="handleReleaseOperation"
            @handleClearOperation="handleClearOperation"
            @handleCheck="handleCheck" />

        <release v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
        <clear v-model:show="showClearModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
