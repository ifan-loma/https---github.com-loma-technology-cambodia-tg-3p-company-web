<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-13 15:20:11
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\DepositTopUp\DepositTopUpAudit\index.vue
-->
<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace } from 'naive-ui';

    const { t } = useI18n();

    interface paramsType {
        memberAccount: string;
        orderNumber: string;
        channelOrderNumber: string;
        rechargeChannels: string;
        source: string;
        rechargeStatus: string | number;
        rechargeAmount: string;
        rechargeMethods: string | number;
        timeType: string | number;
        operationStartDate: string;
        operationEndDate: string;
    }

    const params = ref<paramsType>({
        memberAccount: '', //会员账号
        orderNumber: '', //订单号
        channelOrderNumber: '', //渠道订单号
        rechargeChannels: '', //充值渠道
        source: '', //来源
        rechargeStatus: '', //充值状态
        rechargeAmount: '', //充值金额
        rechargeMethods: '', //充值方式
        timeType: 1, //时间类型
        operationStartDate: '',
        operationEndDate: '',
    });

    const {
        range,
        tableLoading,
        handleReset,
        pagination,
        searchLoading,
        handleQuery,
        resetLoading,
        handleupdateRange,
        exportLoading,
        handleExporttable,
    } = useList<paramsType, Request_API.operationLogResult>({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const dataList = ref([
        {
            operationPageName: '34324',
            operationType: '23423',
        },
    ]);

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('序号'),
                key: 'key',
                align: 'center',
            },
            {
                title: t('订单号 '),
                key: 'operationType',
                align: 'center',
            },
            {
                title: t('代理账号'),
                key: 'operationDescription',
                align: 'center',
            },
            {
                title: t('渠道订单号'),
                key: 'operated',
                align: 'center',
            },
            {
                title: t('充值方式'),
                key: 'operationTime',
                align: 'center',
            },
            {
                title: t('充值渠道'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('充值金额'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('申请时间'),
                key: 'status',
                align: 'center',
            },
            {
                title: t('到账时间'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('充值状态'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('来源终端'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('操作'),
                fixed: 'right',
                key: 'operationBefore',
                align: 'center',
                render() {
                    return (
                        <NSpace justify="center">
                            <IconButton text={t('同步到账状态')} icon="ant-design:profile" type="warning" />
                        </NSpace>
                    );
                },
            },
        ];
    };
    const columns = createColumns();

    const rechargeChannelsOptions = [];

    const sourceOptions = [];

    const rechargeStatusOptions = [];

    const timeTypeOptions = [
        {
            label: '申请时间',
            value: 1,
        },
        {
            label: '到账时间',
            value: 2,
        },
    ];

    const rechargeMethodsOptions = [];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('会员账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberAccount" :placeholder="$t('请输入会员账号')" />
            </n-form-item>
            <n-form-item :label="$t('订单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.orderNumber" :placeholder="$t('请输入订单号')" />
            </n-form-item>
            <n-form-item :label="$t('渠道订单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.channelOrderNumber" :placeholder="$t('请输入渠道订单号')" />
            </n-form-item>
            <n-form-item :label="$t('充值渠道')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.rechargeChannels" :options="rechargeChannelsOptions" class="w-160"></n-select>
            </n-form-item>
            <n-form-item :label="$t('来源')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.source" :options="sourceOptions" class="w-160"></n-select>
            </n-form-item>
            <n-form-item :label="$t('充值状态')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.rechargeStatus" :options="rechargeStatusOptions" class="w-160"></n-select>
            </n-form-item>
            <n-form-item :label="$t('充值金额')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.rechargeAmount" pair separator="-" class="!w-240" />
            </n-form-item>
            <n-form-item :label="$t('充值方式')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.rechargeMethods" :options="rechargeMethodsOptions" class="w-160"></n-select>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.timeType" :options="timeTypeOptions" class="w-120"></n-select>
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="default" :loading="exportLoading" @click="handleExporttable('押金充值审核.xlsx')">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('导出') }}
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
