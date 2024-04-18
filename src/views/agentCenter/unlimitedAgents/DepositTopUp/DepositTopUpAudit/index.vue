<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-13 15:20:11
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\DepositTopUp\DepositTopUpAudit\index.vue
-->
<script lang="tsx" setup>
    import { getDepositList, getexportDepositReport, postsynchronizeAgentData } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NSpace, type DialogReactive, NTag } from 'naive-ui';
    import { onlyAllowNumber } from '@/utils/common';

    const { t } = useI18n();
    const rechargeAmount = ref('');
    const params = ref<Request_API.GetDepositListParams>({
        pageNum: 1,
        pageSize: 20,
        timeFrame: 1,
        rechargeMethod: '',
        rechargeStatus: '',
        memberAccount: '',
        channelOrderNumber: '',
        fromDate: '',
        toDate: '',
        source: '',
        rechargeAmountMin: '',
        rechargeAmountMax: '',
        orderNumber: '',
        rechargeChannels: '',
    });

    const {
        dataList,
        range,
        tableLoading,
        handleReset,
        pagination,
        searchLoading,
        handleQuery,
        resetLoading,
        handleupdateRange,
        exportLoading,
        Export,
        getData,
    } = useList<Request_API.GetDepositListParams, Request_API.GetDepositListRes>({
        params,
        queryMethod: getDepositList,
        exportMethod: getexportDepositReport,
        rangeOptions: ['fromDate', 'toDate'],
    });

    const createColumns = (): DataTableColumns<Request_API.GetDepositListRes> => {
        return [
            {
                title: t('序号'),
                key: 'key',
                align: 'center',
                width: 80,
                fixed: 'left',
                render(_, index) {
                    return index + 1;
                },
            },
            {
                title: t('订单号 '),
                key: 'orderNumber',
                align: 'center',
                fixed: 'left',
                width: 150,
            },
            {
                title: t('代理账号'),
                key: 'agentAccount',
                align: 'center',
                width: 150,
                fixed: 'left',
            },
            {
                title: t('渠道订单号'),
                key: 'channelOrderNumber',
                align: 'center',
                width: 150,
            },
            {
                title: t('充值方式'),
                key: 'rechargeMethods',
                align: 'center',
                width: 150,
                render(rowData) {
                    const tag = rechargeMethodsOptions.find(item => item.value == rowData.rechargeMethods);
                    console.log('tag', tag);
                    return tag?.value == 1 || tag?.value == undefined ? (
                        '-'
                    ) : (
                        <NTag round type={TYPE[tag?.value as number]}>
                            {tag?.label}
                        </NTag>
                    );
                },
            },
            {
                title: t('充值渠道'),
                key: 'rechargeChannels',
                align: 'center',
                width: 200,
                render(rowData) {
                    const tag = rechargeChannelsOptions.find(item => item.value == rowData.rechargeChannels);
                    return tag?.value == 1 || tag?.value == undefined ? (
                        '-'
                    ) : (
                        <NTag round type={TYPE[tag?.value as number]}>
                            {tag?.label}
                        </NTag>
                    );
                },
            },
            {
                title: t('充值金额'),
                key: 'rechargeAmount',
                align: 'center',
                width: 150,
                sorter: (row1, row2) => row1.rechargeAmount - row2.rechargeAmount,
            },
            {
                title: t('申请时间'),
                key: 'applyingDate',
                align: 'center',
                width: 200,
            },
            {
                title: t('到账时间'),
                key: 'accountingDate',
                align: 'center',
                width: 200,
            },
            {
                title: t('充值状态'),
                key: 'rechargeStatus',
                align: 'center',
                width: 150,
                render(rowData) {
                    const tag = rechargeStatusOptions.find(item => item.value == rowData.rechargeStatus);
                    return tag?.value == 1 || tag?.value == undefined ? (
                        '-'
                    ) : (
                        <NTag round type={TYPE[tag?.value as number]}>
                            {tag?.label}
                        </NTag>
                    );
                },
            },
            {
                title: t('来源终端'),
                key: 'sourceTerminal',
                align: 'center',
                width: 150,
                render(rowData) {
                    const tag = sourceOptions.find(item => item.value == rowData.sourceTerminal);
                    return tag?.value == 1 || tag?.value == undefined ? (
                        '-'
                    ) : (
                        <NSpace justify="center">
                            <IconButton text={t('同步到账状态')} icon={tag?.icon as string} type="success" />
                        </NSpace>
                    );
                },
            },
            {
                title: t('操作'),
                fixed: 'right',
                key: 'id',
                width: 100,
                align: 'center',
                render(rowData) {
                    return rowData.syncRequired ? (
                        <NSpace justify="center">
                            <IconButton
                                text={t('同步到账状态')}
                                icon="ant-design:profile"
                                type="warning"
                                onClick={() => _update(rowData)}
                                auth="syncAccount"
                            />
                        </NSpace>
                    ) : null;
                },
            },
        ];
    };
    const columns = createColumns();

    const TYPE = {
        2: 'success',
        3: 'info',
        5: 'warning',
        4: 'primary',
        6: 'default',
        7: 'info',
        8: 'success',
    };

    const rechargeChannelsOptions = [
        { value: '', label: t('全部') },
        { value: 2, label: t('网银充值') },
        { value: 3, label: t('银行卡充值') },
        { value: 4, label: t('扫码充值') },
        { value: 5, label: t('点卡充值') },
        { value: 6, label: t('充值') },
    ];

    const sourceOptions = [
        { value: '', label: t('全部') },
        { value: 2, label: t('PC'), icon: 'ant-design:desktop-outlined' },
        { value: 3, label: t('H5'), icon: 'ant-design:mobile-outlined' },
        { value: 4, label: t('Android'), icon: 'ant-design:android-outlined' },
        { value: 5, label: t('iOS'), icon: 'ant-design:apple-outlined' },
    ];

    const rechargeStatusOptions = [
        { value: '', label: t('全部') },
        { value: 2, label: t('充值失败') },
        { value: 3, label: t('待处理') },
        { value: 4, label: t('成功') },
        { value: 5, label: t('掉单') },
        { value: 6, label: t('订单取消') },
        { value: 7, label: t('订单超时') },
        { value: 8, label: t('已付款') },
    ];
    const rechargeMethodsOptions = [
        { value: '', label: t('全部') },
        { value: 2, label: t('微信') },
        { value: 3, label: t('支付宝') },
        { value: 4, label: t('QQ-QQ') },
        { value: 5, label: t('银联') },
        { value: 6, label: t('网银') },
    ];

    const timeTypeOptions = [
        {
            label: '到账时间',
            value: 1,
        },
        {
            label: '申请时间',
            value: 2,
        },
    ];

    const _update = async (rowData: Request_API.GetDepositListRes) => {
        const dialog = window.$dialog?.success({
            title: t('提示'),
            content: t('同步到账状态') + '?',
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await postsynchronizeAgentData({
                        params: {
                            id: rowData.id,
                            syncRequired: rowData.syncRequired,
                            orderNumber: rowData.orderNumber,
                            channelOrderNumber: rowData.channelOrderNumber,
                        },
                    });
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    getData();
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };
    const handleAgentWithdrawalReject = (v: string[]) => {
        params.value.rechargeAmountMin = v[0];
        params.value.rechargeAmountMax = v[1];
    };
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
                <n-input
                    v-model:value="rechargeAmount"
                    pair
                    separator="-"
                    :placeholder="[$t('最小金额'), $t('最大金额')]"
                    class="!w-240"
                    @update:value="handleAgentWithdrawalReject"
                    :allow-input="onlyAllowNumber" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.timeFrame" :options="timeTypeOptions" class="w-120"></n-select>
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('充值方式')" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.rechargeMethod" :options="rechargeMethodsOptions" class="w-160"></n-select>
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="default" :loading="exportLoading" @click="Export" v-auth="'export'">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" />
                </template>
                {{ $t('导出') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
