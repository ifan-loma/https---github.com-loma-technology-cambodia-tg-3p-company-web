<script lang="tsx" setup>
    import { useList } from '@/hooks';
    import { memberCheckByIp } from '@/api';

    import { type DataTableColumns, NTag } from 'naive-ui';

    const { t } = useI18n();

    const params = ref<Request_API.memberCheckParams>({
        pageNum: 1,
        pageSize: 20,
        checkValue: '',
    });

    const { tableLoading, pagination, handleQuery, dataList, handleReset, getData } = useList<Request_API.memberCheckParams, any>({
        params,
        queryMethod: memberCheckByIp,
    });

    const createIpColumns: DataTableColumns<Request_API.memberIpCheckRes> = [
        { title: t('会员账号'), key: 'userName', align: 'center', width: 150, fixed: 'left' },
        { title: t('使用行为'), key: 'usedType', align: 'center', width: 150 },
        { title: t('来源'), key: 'deviceNumber', align: 'center', width: 150 },
        { title: t('会员注册时间'), key: 'registerTime', align: 'center', width: 200 },
        {
            title: t('是否首次使用'),
            key: 'firstByIp',
            align: 'center',
            width: 150,
            render(row: any) {
                return row.firstByIp === 1 ? (
                    <NTag type="primary" round>
                        {t('是')}
                    </NTag>
                ) : (
                    <NTag type="error" round>
                        {t('否')}
                    </NTag>
                );
            },
        },
        { title: t('IP地址'), key: 'ipAddress', align: 'center', width: 200 },
        { title: t('地址'), key: 'ipLocation', align: 'center', width: 200, fixed: 'right' },
    ];

    defineExpose({
        getData,
        handleQuery,
        handleReset,
    });
</script>

<template>
    <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="createIpColumns" :data="dataList" />
</template>

<style lang="scss" scoped></style>
