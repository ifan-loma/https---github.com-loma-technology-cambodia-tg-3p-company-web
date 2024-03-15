<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-13 11:04:33
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberCheck\index.vue
-->
<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';

    const { t } = useI18n();

    interface paramsType {
        ip: string;
        backcheckType: string;
    }

    const params = ref<paramsType>({
        ip: '',
        backcheckType: '', //关联订单号
    });

    const { tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading, range, dataList } = useList<
        paramsType,
        Request_API.operationLogResult
    >({
        params,
        queryMethod: postOperationLogs,
    });

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('会员账号'),
                key: 'memberAccount',
                align: 'center',
            },
            {
                title: t('会员姓名 '),
                key: 'memberName',
                align: 'center',
            },
            {
                title: t('基础代理'),
                key: 'basicAgent',
                align: 'center',
            },
            {
                title: t('账号状态'),
                key: 'accountStatus',
                align: 'center',
                render(rowData: any) {
                    return (
                        <NTag type={rowData.accountStatus.toString() === '1' ? 'success' : 'error'}>
                            {rowData.accountStatus.toString() === '1' ? t('正常') : t('锁定')}
                        </NTag>
                    );
                },
            },
            {
                title: t('VIP等级'),
                key: 'VIPLevel',
                align: 'center',
            },
            { title: t('会员注册时间'), key: 'memberRegistrationTime', align: 'center' },
            { title: t('IP首次使用时间'), key: 'ipFirstUseTime', align: 'center' },
            { title: t('IP地址'), key: 'ipAddress', align: 'center' },
        ];
    };

    const columns = createColumns();

    const _handleReset = () => {
        handleReset;
        initRange();
    };

    const initRange = () => {
        range.value = [getToday().startTime, getToday().endTime];
    };

    initRange();

    //反查类型
    const BACKCHECKTYPE = [
        {
            label: '全部',
            value: '',
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('IP')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.ip" :placeholder="$t('请输入IP')" />
            </n-form-item>
            <n-form-item :label="$t('反查类型')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择反查类型')" v-model:value="params.backcheckType" :options="BACKCHECKTYPE" class="w-160" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading">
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
    </CommonPage>
</template>

<style lang="scss" scoped></style>
