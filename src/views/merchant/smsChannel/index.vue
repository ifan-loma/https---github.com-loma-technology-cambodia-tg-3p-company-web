<!--
 * @Author: your name
 * @Date: 2024-08-08 13:54:37
 * @LastEditors: your name
 * @LastEditTime: 2024-08-08 17:26:16
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\merchant\smsChannel\index.vue
-->
<script lang="tsx" setup>
    import { getSmsChannelConfigConfigDetail, getfindSmsChannelList, postupdateSmsChannelStatus } from '@/api';
    import { useList, usePermission } from '@/hooks';
    import { NButton, NSwitch, type DataTableColumns } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';
    import { SmsConfig } from './components';

    const { t } = useI18n();

    const { hasPermission } = usePermission();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        smsChannelName: '',
    });

    const { dataList, tableLoading } = useList<any, Request_API.smsChannelListRes>({
        params,
        queryMethod: getfindSmsChannelList,
    });

    const handleStatus = async (rowData: any) => {
        rowData.loading = true;
        try {
            await postupdateSmsChannelStatus({ params: { smsChannelId: rowData.smsChannelId, isEnable: Number(!rowData.isEnable) } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.isEnable = !rowData.isEnable;
        } finally {
            rowData.loading = false;
        }
    };

    const columns: DataTableColumns<Request_API.smsChannelListRes> = [
        {
            title: t('短信渠道'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('Code编码'),
            key: 'encodingCode',
            align: 'center',
        },
        {
            title: t('参数配置'),
            key: '',
            align: 'center',
            render(row: any) {
                return (
                    <NButton type="primary" dashed loading={row.loading1} size="small" onClick={() => smsConfig(row)}>
                        {{ default: () => t('配置'), icon: () => <TheIcon icon="ant-design:setting-outlined" /> }}
                    </NButton>
                );
            },
        },
        {
            title: t('状态'),
            key: 'status',
            align: 'center',
            render(row) {
                return hasPermission('smsChannel:status') ? (
                    <NSwitch value={row.status} loading={row.loading} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('启用'), unchecked: () => t('禁用') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.status ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.status ? t('开启') : t('禁用')) }}
                    </NButton>
                );
            },
        },
        {
            title: t('描述'),
            key: 'description',
            align: 'center',
            ellipsis: { tooltip: true },
        },
    ];

    //短信通道配置
    const smsShow = ref(false);
    const smsDataList = ref<any[]>([
        {
            config: [],
            merchantId: '',
            smsChannelId: '',
            loading: false,
        },
    ]);
    const smsConfig = async (row: any) => {
        row.loading1 = true;
        try {
            const { datas } = await getSmsChannelConfigConfigDetail({
                params: {
                    smsChannelId: row.smsChannelId,
                    merchantId: row.merchantId,
                },
            });
            smsDataList.value[0].config = datas;
            smsDataList.value[0].merchantId = row.merchantId;
            smsDataList.value[0].smsChannelId = row.smsChannelId;
            smsDataList.value[0].loading = false;
            smsShow.value = true;
        } finally {
            row.loading1 = false;
        }
    };
</script>

<template>
    <CommonPage>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
        <SmsConfig v-model:show="smsShow" :dataList="smsDataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
