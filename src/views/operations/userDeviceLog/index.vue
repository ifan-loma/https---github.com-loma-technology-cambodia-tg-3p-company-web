<script lang="tsx">
    export default {
        name: 'userDevice',
    };
</script>
<script lang="tsx" setup>
    import { getfindAllContact, getfindAllUserDevices } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NButton, NSpace, type DataTableColumns } from 'naive-ui';
    import { addressBook } from './component';

    const { t } = useI18n();

    const params = ref<Request_API.userDeviceLogParams>({
        creationTimeFrom: '',
        creationTimeTo: '',
        status: '',
        deviceModel: '',
        loginIp: '',
        pageNum: 1,
        pageSize: 20,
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
            const { datas } = await getfindAllContact({
                params: {
                    deviceId: row.deviceId,
                },
            });
            curItemList.value = datas.data ?? [];
            showModel.value = true;
        } finally {
            row.loading = false;
        }
    };

    const columns: DataTableColumns<Request_API.userDeviceLogRes> = [
        {
            title: t('device_manufacturer'),
            key: 'vendorName',
            align: 'center',
        },
        {
            title: t('device_model'),
            key: 'deviceModel',
            align: 'center',
        },
        {
            title: t('system_version'),
            key: 'deviceVersion',
            align: 'center',
        },
        {
            title: t('udid'),
            key: 'deviceId',
            align: 'center',
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
        },
        {
            title: t('ip'),
            key: 'loginIp',
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton type="primary" text loading={row.loading} onClick={() => handleShowModal(row)} auth="detail">
                            {{ default: () => t('contacts'), icon: () => <TheIcon icon="weui:mobile-contacts-filled"></TheIcon> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('ip')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.loginIp" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('device_model')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.deviceModel" :placeholder="$t('please_enter')" />
            </n-form-item>
            <n-form-item :label="$t('operation_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addressBook v-model:show="showModel" :curItemList="curItemList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
