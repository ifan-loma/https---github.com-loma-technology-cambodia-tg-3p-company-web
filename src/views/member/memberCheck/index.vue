<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 16:07:36
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\member\thirdPartyAccount\index.vue
-->
<script lang="tsx" setup>
    import { memberCheckByIp } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import Details from './details/index.vue';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        memberId: '', //会员ID - Member ID
        checkValue: '', //IP地址 - IP Address
    });

    const { curItemdetail, tableLoading, pagination, searchLoading, handleQuery, dataList, handleReset, resetLoading } = useList({
        params,
        queryMethod: memberCheckByIp,
    });

    const detailsShow = ref(false);

    const showdetailsShow = (row: any) => {
        curItemdetail.value = row;
        detailsShow.value = true;
    };

    const columns: DataTableColumns = [
        {
            title: t('user_id'),
            key: 'userId',
            align: 'center',
            width: 100,
        },
        {
            title: t('username'),
            key: 'memberAccount',
            align: 'center',
            width: 140,
            render(row) {
                return (
                    <n-button text type="info" ghost size="small" class={row.memberAccount ? 'underline' : ''} onClick={() => showdetailsShow(row)}>
                        {row.memberAccount}
                    </n-button>
                );
            },
        },
        // {
        //     title: t('source'),
        //     key: 'deviceNumber',
        //     align: 'center',
        // },
        {
            title: t('ip_address'),
            key: 'ipAddress',
            align: 'center',
            width: 200,
        },
        {
            title: t('ip_location'),
            key: 'ipLocation',
            align: 'center',
            width: 200,
        },
        {
            title: t('usage_behavior'),
            key: 'operationDescription',
            align: 'center',
            width: 300,
            ellipsis: { tooltip: true },
        },
        {
            title: t('operation_time'),
            key: 'registrationTime',
            align: 'center',
            width: 170,
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('member_id')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberId" :placeholder="$t('member_id')" />
            </n-form-item>
            <n-form-item :label="$t('ip_address')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.checkValue" :placeholder="$t('ip_address')" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('reset') }}
            </n-button>
        </n-space>
        <Details v-model:show="detailsShow" :curItemdetail="curItemdetail" />
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
