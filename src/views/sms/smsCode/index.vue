<script lang="tsx" setup>
    import { getSmsChannelConfigListVerificationCodes, getfindSmsChannelList } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { useList } from '~/src/hooks';

    defineOptions({
        name: 'smsCode',
    });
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
        0: t('failure'),
        1: t('success'),
    });

    const StatusOptions = ref([
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('success'),
            value: 1,
        },
        {
            label: t('failure'),
            value: 0,
        },
    ]);

    const columns: DataTableColumns = [
        {
            title: t('phone_number'),
            key: 'phoneNumber',
            align: 'center',
        },
        {
            title: t('channel_name'),
            key: 'smsChannelName',
            align: 'center',
        },
        {
            title: t('text_message'),
            key: 'content',
            align: 'center',
        },
        {
            title: t('status'),
            key: 'sendStatus',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text color={row.sendStatus.toString() === '0' ? '#d03050' : '#18a058'}>
                        {{
                            default: () => STATUS.value[row.sendStatus],
                        }}
                    </NButton>
                );
            },
        },
        {
            title: t('remark'),
            key: 'errorMsg',
            align: 'center',
            render(row: any) {
                return row.errorMsg.toString() === '' ? '-' : row.errorMsg;
            },
        },
        {
            title: t('sending_time'),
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
                label: t('all'),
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
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('phone_number_')">
                <n-input v-model:value="params.phoneNumber" :placeholder="$t('phone_number_')" clearable></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('channel_name')">
                <n-select v-model:value="params.smsChannelId" filterable :options="smsChannelOptions" class="w-160" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('status')">
                <n-select v-model:value="params.sendStatus" :options="StatusOptions" class="w-140" />
            </n-form-item>
            <n-form-item :label="$t('sending_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList"></CustomdataTable>
    </CommonPage>
</template>
