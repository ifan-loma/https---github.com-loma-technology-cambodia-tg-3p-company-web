<script lang="tsx" setup>
    import { getSmsChannelConfigListVerificationCodes } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { useList } from '~/src/hooks';

    const { t } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        phoneNumber: '',
        smsSentStartTime: '',
        smsSentEndTime: '',
        merchantId: '',
    });

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleupdateRange } = useList({
        params,
        queryMethod: getSmsChannelConfigListVerificationCodes,
        rangeOptions: ['smsSentStartTime', 'smsSentEndTime'],
    });

    const columns: DataTableColumns<Request_API.merchantListRes> = [
        {
            title: t('手机号'),
            key: 'phoneNumber',
            align: 'center',
        },
        {
            title: t('通道名称'),
            key: 'smsChannelName',
            align: 'center',
        },
        {
            title: t('短信内容'),
            key: 'content',
            align: 'center',
        },
        {
            title: t('发送时间'),
            key: 'createdTime',
            align: 'center',
        },
    ];
</script>

<template>
    <CommonPage>
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('手机号码')">
                <n-input v-model:value="params.phoneNumber" :placeholder="$t('手机号码')" clearable></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('商户ID')">
                <n-input v-model:value="params.merchantId" :placeholder="$t('商户ID')" clearable></n-input>
            </n-form-item>
            <n-form-item :label="$t('发送时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList"></CustomdataTable>
    </CommonPage>
</template>
