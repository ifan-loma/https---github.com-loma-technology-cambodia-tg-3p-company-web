<script lang="tsx">
    export default {
        name: 'userDevice',
    };
</script>
<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';
    import { addressBook } from './component';
    import { useList } from '@/hooks';
    import { getfindAllUserDevices, getfindAllContact } from '@/api';
    import { TheIcon, IconButton } from '@/components/custom/index';

    const { t } = useI18n();

    const params = ref<Request_API.userDeviceLogParams>({
        creationTimeFrom: '',
        creationTimeTo: '',
        status: '',
        deviceModel: '',
        loginIp: '',
        page: 1,
        limit: 20,
    });

    const { range, dataList, tableLoading, searchLoading, resetLoading, pagination, handleQuery, handleReset, handleupdateRange, showModel } =
        useList<Request_API.userDeviceLogParams, Request_API.userDeviceLogRes>({
            params,
            queryMethod: getfindAllUserDevices,
            rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
        });

    const curItemList = ref<Request_API.addMerchantRes[]>([]);

    const handleShowModal = async (row: Request_API.userDeviceLogRes) => {
        row.loading = true;
        try {
            const { datas } = await getfindAllContact(row.deviceId);
            curItemList.value = datas.data ?? [];
            showModel.value = true;
        } finally {
            row.loading = false;
        }
    };

    const columns: DataTableColumns<Request_API.userDeviceLogRes> = [
        {
            title: t('设备厂商'),
            key: 'vendorName',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('设备型号'),
            key: 'deviceModel',
            align: 'center',
            width: 150,
        },
        {
            title: t('系统版本号'),
            key: 'deviceVersion',
            align: 'center',
            width: 150,
        },
        {
            title: t('udid'),
            key: 'deviceId',
            align: 'center',
            width: 200,
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 150,
        },
        {
            title: t('IP'),
            key: 'loginIp',
            align: 'center',
            width: 150,
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('通讯录')}
                            icon="ant-design:book-twotone"
                            type="primary"
                            loading={row.loading}
                            onClick={() => handleShowModal(row)}
                        />
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('IP')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.loginIp" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('设备型号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.deviceModel" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('操作时间')" label-placement="left" :show-feedback="false">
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
        </n-space>
        <CustomdataTable
            fixedWidth
            :pagination="pagination"
            :single-line="false"
            :loading="tableLoading"
            :columns="columns"
            :data="dataList"
            :remote="true" />
        <addressBook v-model:show="showModel" :curItemList="curItemList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
