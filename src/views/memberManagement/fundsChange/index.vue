<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-13 09:57:32
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\fundsChange\index.vue
-->
<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useClipboard, useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { DataTableColumns, NButton, NSpace, NTag } from 'naive-ui';

    const { t } = useI18n();
    const { copy } = useClipboard();

    interface paramsType {
        userId: string;
        associatedOrderNumber: string;
        memberAccount: string;
        memberName: string;
        accountStatus: string;
        businessType: string;
        accountChangeType: string;
        incomeAndExpenditureType: string;
        accountChangeAmount: string;
        operationStartDate: string;
        operationEndDate: string;
    }

    const params = ref<paramsType>({
        userId: '',
        associatedOrderNumber: '', //关联订单号
        memberAccount: '', //会员账号
        memberName: '', //会员姓名
        accountStatus: '', //账号状态
        businessType: '', //业务类型
        accountChangeType: '', //账变类型
        incomeAndExpenditureType: '', //收支类型
        accountChangeAmount: '', //账变金额
        operationStartDate: '',
        operationEndDate: '',
    });

    const {
        tableLoading,
        handleReset,
        pagination,
        searchLoading,
        handleQuery,
        resetLoading,
        exportLoading,
        handleExporttable,
        range,
        handleupdateRange,
    } = useList<Request_API.operationLogParams, Request_API.operationLogResult>({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const createColumns = (): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('关联订单号'),
                key: 'associatedOrderNumber',
                align: 'center',
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.associatedOrderNumber}</div>
                            <NButton quaternary circle type="info" onClick={() => copy(rowData.associatedOrderNumber)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </NButton>
                        </div>
                    );
                },
            },
            {
                title: t('会员账号 '),
                key: 'memberAccount',
                align: 'center',
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.memberAccount}</div>
                            <NButton quaternary circle type="info" onClick={() => copy(rowData.memberAccount)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </NButton>
                        </div>
                    );
                },
            },
            {
                title: t('会员姓名'),
                key: 'memberName',
                align: 'center',
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.memberName}</div>
                            <NButton quaternary circle type="info" onClick={() => copy(rowData.memberName)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </NButton>
                        </div>
                    );
                },
            },
            {
                title: t('基层代理'),
                key: 'grassrootsAgent',
                align: 'center',
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.grassrootsAgent}</div>
                            <NButton quaternary circle type="info" onClick={() => copy(rowData.grassrootsAgent)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </NButton>
                        </div>
                    );
                },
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
            {
                title: t('钱包类型'),
                key: 'walleType',
                align: 'center',
            },
            {
                title: t('业务类型'),
                key: 'businessType',
                align: 'center',
            },
            {
                title: t('账变类型'),
                key: 'businessType',
                align: 'center',
            },
            {
                title: t('收支类型'),
                key: 'businessType',
                align: 'center',
            },
            {
                title: t('账变前余额'),
                key: 'businessType',
                align: 'center',
            },
            {
                title: t('账变金额'),
                key: 'businessType',
                align: 'center',
            },
            {
                title: t('账变后余额'),
                key: 'businessType',
                align: 'center',
            },
            { title: t('账变时间'), key: 'businessType', align: 'center' },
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

    //账号状态
    const ACCOUNTSTATUS = [
        {
            label: '全部',
            value: '',
        },
    ];

    //业务类型
    const BUSINESSTYPE = [
        {
            label: '全部',
            value: '',
        },
    ];
    //账变类型
    const ACCOUNTCHANGETYPE = [
        {
            label: '全部',
            value: '',
        },
    ];
    const INCOMEANDEXPENDITURETYPE = [
        {
            label: '全部',
            value: '',
        },
    ];

    const placeholder = [t('最小值'), t('最大值')] as const;

    const dataList = [
        {
            associatedOrderNumber: '23647864395498',
            memberAccount: 'admin',
            memberName: '王大雷',
            grassrootsAgent: '蒋红',
            accountStatus: 2,
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('账变时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-form-item :label="$t('关联订单号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.associatedOrderNumber" :placeholder="$t('请输入关联订单号')" />
            </n-form-item>
            <n-form-item :label="$t('会员账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberAccount" :placeholder="$t('请输入会员账号')" />
            </n-form-item>
            <n-form-item :label="$t('会员姓名')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberName" :placeholder="$t('请输入会员姓名')" />
            </n-form-item>
            <n-form-item :label="$t('账号状态')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择账号状态')" v-model:value="params.accountStatus" :options="ACCOUNTSTATUS" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('业务类型')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择业务类型')" v-model:value="params.businessType" :options="BUSINESSTYPE" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('账变类型')" label-placement="left" :show-feedback="false">
                <n-select :placeholder="$t('请选择账变类型')" v-model:value="params.accountChangeType" :options="ACCOUNTCHANGETYPE" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('收支类型')" label-placement="left" :show-feedback="false">
                <n-select
                    :placeholder="$t('请选择收支类型')"
                    v-model:value="params.incomeAndExpenditureType"
                    :options="INCOMEANDEXPENDITURETYPE"
                    class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('账变金额')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.accountChangeAmount" pair separator="-" :placeholder="placeholder" />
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
            <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('线上提款账号.xlsx'))">
                <template #icon>
                    <TheIcon icon="ant-design:export-outlined" />
                </template>
                {{ $t('导出') }}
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
