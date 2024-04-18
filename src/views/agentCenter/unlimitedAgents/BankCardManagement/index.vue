<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-25 10:35:11
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\BankCardManagement\index.vue
-->
<script lang="tsx" setup>
    import { postgetBankCardManagement, putupdateByCardStatus } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useClipboard, useList } from '@/hooks';
    import { DataTableColumns, NButton, NSpace, NSwitch } from 'naive-ui';
    import { unbind } from './components';
    import { onlyAllowNumber } from '@/utils/common';
    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();
    const { t } = useI18n();
    const { copy } = useClipboard();
    const agentWithdrawalReject = ref('');
    const agentWithdrawalSuccess = ref('');
    const numberAgentWithdrawal = ref('');
    const params = ref<Request_API.GetBankCardManagementParams>({
        pageNum: 1,
        pageSize: 20,
        bankCardNumber: '',
        bankName: '',
        agentSuperiorAccount: '',
        agentName: '',
        updatedBy: '',
        agentWithdrawalRejectMin: '',
        agentWithdrawalRejectMax: '',
        agentWithdrawalSuccessMin: '',
        agentWithdrawalSuccessMax: '',
        numberAgentWithdrawalMin: '',
        numberAgentWithdrawalMax: '',
    });

    const {
        curItemdetail,
        showModel,
        getData,
        tableLoading,
        handleReset,
        pagination,
        searchLoading,
        handleQuery,
        resetLoading,
        dataList,
        handleShowModal,
    } = useList<Request_API.GetBankCardManagementParams, Request_API.GetBankCardManagementRes>({
        params,
        queryMethod: postgetBankCardManagement,
    });

    const handleStatus = async (rowData: Request_API.GetBankCardManagementRes) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        rowData.loading = true;
        try {
            await putupdateByCardStatus({ params: { id: Number(rowData.id), bankCardStatus: Number(!rowData.bankCardStatus) } });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.bankCardStatus = Number(!rowData.bankCardStatus);
        } finally {
            rowData.loading = false;
        }
    };

    const columns: DataTableColumns<Request_API.GetBankCardManagementRes> = [
        {
            title: t('银行名称'),
            key: 'bankName',
            align: 'center',
            fixed: 'left',
            width: 200,
        },
        {
            title: t('银行卡号'),
            key: 'cardNumber',
            align: 'center',
            width: 200,
            render(rowData: any) {
                return (
                    <div class="flex">
                        <div class="flex-1 f-c-c">{rowData.cardNumber}</div>
                        <NButton quaternary circle type="info" onClick={() => copy(rowData.cardNumber)}>
                            {{
                                icon: () => <TheIcon icon="ant-design:copy-outlined" size={20}></TheIcon>,
                            }}
                        </NButton>
                    </div>
                );
            },
        },
        {
            title: () => {
                return (
                    <NSpace vertical justify="center">
                        <NButton text text-color="black">
                            {t('当前绑定会员账号')}
                        </NButton>
                        <NButton text text-color="black">
                            {t('会员姓名')}
                        </NButton>
                    </NSpace>
                );
            },
            key: 'gamePlatform',
            align: 'center',
            width: 200,
            render(rowData: any) {
                return (
                    <NSpace vertical justify="center">
                        <NButton text text-color="black">
                            {rowData.agentSuperiorName}
                        </NButton>
                        <NButton text text-color="black">
                            {rowData.agentName}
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
                            {t('会员提款成功次数')}
                        </NButton>
                        <NButton text text-color="black">
                            {t('会员提款被拒次数')}
                        </NButton>
                    </NSpace>
                );
            },
            key: 'gamePlatform',
            align: 'center',
            width: 150,
            render(rowData: any) {
                return (
                    <NSpace vertical justify="center">
                        <NButton text text-color="black">
                            {rowData.agentWithdrawalSuccess}
                        </NButton>
                        <NButton text text-color="black">
                            {rowData.agentWithdrawalReject}
                        </NButton>
                    </NSpace>
                );
            },
        },
        {
            title: t('会员提款总金额'),
            key: 'totalAmountWithdrawn',
            align: 'center',
            width: 150,
        },
        {
            title: t('银行卡新增时间'),
            key: 'createdTime	',
            align: 'center',
            width: 200,
        },
        {
            title: t('最近操作人'),
            key: 'mostRecentOperator',
            align: 'center',
            width: 150,
        },
        {
            title: t('最近操作时间'),
            key: 'lastWithdrawalTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('银行卡状态'),
            key: 'bankCardStatus',
            align: 'center',
            width: 150,
            render(rowData: any) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!rowData.bankCardStatus} onUpdateValue={() => handleStatus(rowData)} loading={rowData.loading}>
                            {/* {{ checked: () => t('启用中'), unchecked: () => t('禁用中') }} */}
                        </NSwitch>
                        <span style={{ color: rowData.bankCardStatus ? 'green' : '#ef2c2c' }}>
                            {rowData.bankCardStatus ? t('启用中') : t('禁用中')}
                        </span>
                    </NSpace>
                );
            },
        },
        {
            title: t('操作'),
            fixed: 'right',
            key: 'operationBefore',
            align: 'center',
            width: 100,
            render(row) {
                return row.bindStatus ? (
                    <NSpace justify="center">
                        <IconButton
                            text={t('解绑')}
                            icon="ant-design:disconnect-outlined"
                            type="info"
                            onClick={() => {
                                handleShowModal(row);
                            }}
                            auth={'unbind'}
                        />
                    </NSpace>
                ) : null;
            },
        },
    ];

    const _handleReset = () => {
        handleReset();
        agentWithdrawalReject.value = '';
        agentWithdrawalSuccess.value = '';
        numberAgentWithdrawal.value = '';
    };

    const placeholder = [t('最小值'), t('最大值')] as const;

    const handleAgentWithdrawalReject = (v: string[]) => {
        params.value.agentWithdrawalRejectMin = Number(v[0]);
        params.value.agentWithdrawalRejectMax = Number(v[1]);
    };

    const handleAgentWithdrawalSuccess = (v: string[]) => {
        params.value.agentWithdrawalSuccessMin = Number(v[0]);
        params.value.agentWithdrawalSuccessMax = Number(v[1]);
    };

    const handleNumberAgentWithdrawal = (v: string[]) => {
        params.value.numberAgentWithdrawalMin = Number(v[0]);
        params.value.numberAgentWithdrawalMax = Number(v[1]);
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('银行卡号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.bankCardNumber" :placeholder="$t('请输入银行卡号')" />
            </n-form-item>
            <n-form-item :label="$t('银行名称')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.bankName" :placeholder="$t('请输入银行名称')" />
            </n-form-item>
            <n-form-item :label="$t('会员提款被拒次数')" label-placement="left" :show-feedback="false">
                <n-input
                    v-model:value="agentWithdrawalReject"
                    pair
                    :placeholder="placeholder"
                    separator="-"
                    @update:value="handleAgentWithdrawalReject"
                    :allow-input="onlyAllowNumber" />
            </n-form-item>
            <n-form-item :label="$t('当前绑定会员账号')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentSuperiorAccount" :placeholder="$t('请输入当前绑定会员账号')" />
            </n-form-item>
            <n-form-item :label="$t('会员姓名')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentName" :placeholder="$t('请输入会员姓名')" />
            </n-form-item>
            <n-form-item :label="$t('会员提款次数')" label-placement="left" :show-feedback="false">
                <n-input
                    v-model:value="agentWithdrawalSuccess"
                    pair
                    :placeholder="placeholder"
                    separator="-"
                    @update:value="handleAgentWithdrawalSuccess"
                    :allow-input="onlyAllowNumber" />
            </n-form-item>
            <n-form-item :label="$t('最近操作人')" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.updatedBy" :placeholder="$t('请输入最近操作人')" />
            </n-form-item>
            <n-form-item :label="$t('会员提款总金额')" label-placement="left" :show-feedback="false">
                <n-input
                    v-model:value="numberAgentWithdrawal"
                    pair
                    :placeholder="placeholder"
                    separator="-"
                    @update:value="handleNumberAgentWithdrawal"
                    :allow-input="onlyAllowNumber" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="_handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <unbind v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
