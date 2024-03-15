<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-13 14:50:30
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\BankCardManagement\index.vue
-->
<script lang="tsx" setup>
    import { postOperationLogs } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useClipboard, useList } from '@/hooks';
    import { DataTableColumns, NButton, NSpace, NSwitch } from 'naive-ui';
    import { unbind } from './components';

    const { t } = useI18n();

    const { copy } = useClipboard();

    interface paramsType {
        bankCard: string;
        bankName: string;
        operationStartDate: string;
        operationEndDate: string;
        rejectNumber: Array<string>;
        bindMemberAccount: string;
        memberName: string;
        withdrawalsNumber: Array<string>;
        operatorRecently: string;
        totalAmount: Array<string>;
    }

    const params = ref<paramsType>({
        bankCard: '', //银行卡号
        bankName: '', //银行名称
        rejectNumber: [], //代理提款被拒次数
        operationStartDate: '',
        operationEndDate: '',
        bindMemberAccount: '', //当前绑定会员账号
        memberName: '', //会员姓名
        withdrawalsNumber: [], //会员提款次数
        operatorRecently: '', //最近操作人
        totalAmount: [], //会员提款总金额
    });

    const { tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading } = useList<paramsType, Request_API.operationLogResult>({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['operationStartDate', 'operationEndDate'],
    });

    const dataList = ref([
        {
            operationPageName: '34324',
            operationType: '23423',
            status: true,
            cardNumber: '4654654654644456456',
            account: '6656565255232',
            acountName: '猫妈妈',
        },
    ]);

    const createColumns = ({ unbind }: { unbind: () => void }): DataTableColumns<Request_API.operationLogResult> => {
        return [
            {
                title: t('银行名称'),
                key: 'key',
                align: 'center',
            },
            {
                title: t('银行卡号 '),
                key: 'cardNumber',
                align: 'center',
                render(rowData: any) {
                    return (
                        <div class="flex">
                            <div class="flex-1 f-c-c">{rowData.cardNumber}</div>
                            <n-button quaternary circle type="info" onClick={() => copy(rowData.cardNumber)}>
                                {{
                                    icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                                }}
                            </n-button>
                        </div>
                    );
                },
            },
            {
                title: () => {
                    return (
                        <NSpace vertical justify="center">
                            <NButton text text-color="black">
                                {t('当前绑定代理账号')}
                            </NButton>
                            <NButton text text-color="black">
                                {t('代理姓名')}
                            </NButton>
                        </NSpace>
                    );
                },
                key: 'operationDescription',
                align: 'center',
                render(rowData: any) {
                    return (
                        <NSpace vertical justify="center">
                            <NButton text text-color="black">
                                {rowData.account}
                            </NButton>
                            <NButton text text-color="black">
                                {rowData.acountName}
                            </NButton>
                        </NSpace>
                    );
                },
            },
            {
                title: () => {
                    return (
                        <NSpace vertical justify="center">
                            <NButton text text-color="black">
                                {t('代理提款成功次数')}
                            </NButton>
                            <NButton text text-color="black">
                                {t('代理提款被拒次数')}
                            </NButton>
                        </NSpace>
                    );
                },
                key: 'operated',
                align: 'center',
                render(rowData: any) {
                    return (
                        <NSpace vertical justify="center">
                            <NButton text text-color="black">
                                {rowData.userName}
                            </NButton>
                            <NButton text text-color="black">
                                {rowData.time}
                            </NButton>
                        </NSpace>
                    );
                },
            },
            {
                title: t('代理提款总金额'),
                key: 'operationTime',
                align: 'center',
            },
            {
                title: t('银行卡新增时间'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('最近操作人'),
                key: 'operationBefore',
                align: 'center',
            },
            {
                title: t('最近操作时间'),
                key: 'status',
                align: 'center',
            },
            {
                title: t('银行卡状态'),
                key: 'status',
                align: 'center',
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <NSwitch v-model:value={rowData.status} />
                            <NButton type={rowData.status ? 'success' : 'error'} text>
                                {rowData.status ? t('启用中') : t('禁用中')}
                            </NButton>
                        </NSpace>
                    );
                },
            },
            {
                title: t('操作'),
                fixed: 'right',
                key: 'operationBefore',
                align: 'center',
                render() {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('解绑')}
                                icon="ant-design:disconnect-outlined"
                                type="info"
                                onClick={() => {
                                    unbind();
                                }}
                            />
                        </NSpace>
                    );
                },
            },
        ];
    };

    const unbindShow = ref(false);
    const columns = createColumns({
        unbind() {
            unbindShow.value = true;
        },
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('银行卡号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.bankCard" :placeholder="$t('请输入银行卡号')" />
            </n-form-item>
            <n-form-item :label="$t('银行名称')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.bankName" :placeholder="$t('请输入银行名称')" />
            </n-form-item>
            <n-form-item :label="$t('代理提款被拒次数')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.rejectNumber" pair separator="-" :placeholder="[$t('最小值'),$t('最大值')] as const " class="!w-240" />
            </n-form-item>
            <n-form-item :label="$t('当前绑定代理账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.bindMemberAccount" :placeholder="$t('请输入当前绑定代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('代理姓名')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.memberName" :placeholder="$t('请输入代理姓名')" />
            </n-form-item>
            <n-form-item :label="$t('代理提款成功次数')" label-placement="left" :show-feedback="false">
                <n-input
                    v-model:value="params.withdrawalsNumber"
                    pair
                    separator="-"
                    :placeholder="[$t('最小值'),$t('最大值')] as const "
                    class="!w-240" />
            </n-form-item>
            <n-form-item :label="$t('最近操作人')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.operatorRecently" :placeholder="$t('请输入最近操作人')" />
            </n-form-item>
            <n-form-item :label="$t('代理提款总金额')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.totalAmount" pair separator="-" :placeholder="[$t('最小值'),$t('最大值')] as const " class="!w-240" />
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
        <unbind v-model:show="unbindShow" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
