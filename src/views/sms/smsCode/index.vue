<script lang="tsx" setup>
    import { getSmsChannelConfigListVerificationCodes, getfindSmsChannelList } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { useList } from '~/src/hooks';

    const { t } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        phoneNumber: '', //手机号码 phone number
        smsSentStartTime: '', //短信发送时间-开始 sms send start time,示例值(2024-01-02)
        smsSentEndTime: '', //短信发送时间-结束 sms send end time,示例值(2024-01-02)
        sendStatus: '', //发送状态 1-成功 0-失败 send status 1-success 0-fail
        smsChannelId: '', //短信通道id sms channel id
    });

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleupdateRange } = useList({
        params,
        queryMethod: getSmsChannelConfigListVerificationCodes,
        rangeOptions: ['smsSentStartTime', 'smsSentEndTime'],
    });

    const STATUS = ref({
        0: t('成功'),
        1: t('失败'),
    });

    const StatusOptions = ref([
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('成功'),
            value: 1,
        },
        {
            label: t('失败'),
            value: 0,
        },
    ]);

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
            title: t('状态'),
            key: 'sendStatus',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text color={row.status.toString() === '0' ? '#d03050' : '#18a058'}>
                        {{
                            default: () => {
                                STATUS[row.status];
                            },
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('备注'),
            key: 'errorMsg',
            align: 'center',
            render(row: any) {
                return row.errorMsg ?? '-';
            },
        },
        {
            title: t('发送时间'),
            key: 'createdTime',
            align: 'center',
        },
    ];
    const smsChannelOptions = ref<any[]>([]);
    const getData = async () => {
        smsChannelOptions.value = [];
        try {
            const { datas } = await getfindSmsChannelList();
            datas &&
                datas.forEach((item: any) => {
                    smsChannelOptions.value.push({
                        label: item.name,
                        value: item.smsChannelId,
                    });
                });
            smsChannelOptions.value.unshift({
                label: t('全部'),
                value: '',
            });
        } catch (err) {
            console.error(err);
        }
    };
    onMounted(() => {
        getData();
    });
</script>

<template>
    <CommonPage>
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('手机号码')">
                <n-input v-model:value="params.phoneNumber" :placeholder="$t('手机号码')" clearable></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('通道名称')">
                <n-select v-model:value="params.smsChannelId" filterable :options="smsChannelOptions" class="w-160" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('状态')">
                <n-select v-model:value="params.sendStatus" :options="StatusOptions" class="w-140" />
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
