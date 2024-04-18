<!--
 * @Author: your name
 * @Date: 2024-03-06 10:32:52
 * @LastEditors: your name
 * @LastEditTime: 2024-04-10 09:28:34
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\index.vue
-->
<script lang="tsx" setup>
    import { queryAgentGetAll } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';
    import { addAgent, adjustSuperiors, commissionRate, commissionRateCap, margin, resetPassword, treeTable } from './components';

    const { t } = useI18n();
    interface paramsType {
        pageNum: number;
        pageSize: number;
        registrationTimeFrom: string;
        registrationTimeTo: string;
        creationTimeFrom: string;
        creationTimeTo: string;
        accountName: string;
        createdBy: string;
        isExport: boolean;
    }

    const regsterTime = ref(null);
    const createTime = ref(null);

    const params = ref<paramsType>({
        pageNum: 1,
        pageSize: 20,
        registrationTimeFrom: '', //注册开始时间
        registrationTimeTo: '', //注册结束时间
        creationTimeFrom: '', //创建开始时间
        creationTimeTo: '', //创建结束时间
        accountName: '', //代理账号
        createdBy: '', //代理人
        isExport: false, //是否导出
    });

    const { tableLoading, handleReset, pagination, searchLoading, handleQuery, resetLoading, exportLoading, handleExporttable, dataList, getData } =
        useList<paramsType, any>({
            params,
            queryMethod: queryAgentGetAll,
        });

    const AGENTLEVEL = reactive({
        1: t('总代'),
        2: t('一代'),
        3: t('二代'),
        4: t('三代'),
    });

    const columns = computed(() => {
        const cols: DataTableColumns<any> = [
            {
                title: t('代理账号'),
                key: 'agentAccName',
                align: 'center',
                minWidth: 140,
            },
            {
                title: t('上级'),
                key: 'parentAgentName',
                align: 'center',
                width: 120,
            },
            {
                title: t('代理层级'),
                key: 'agentLevel',
                align: 'center',
                width: 120,
                render(row: any) {
                    return AGENTLEVEL[row.agentLevel];
                },
            },
            {
                title: t('已交保证金'),
                key: 'depositAmount',
                align: 'center',
                sortOrder: false,
                sorter: 'default',
                minWidth: 120,
            },
            {
                title: t('佣金比例'),
                key: 'commissionRatio',
                align: 'center',
                minWidth: 120,
            },
            {
                title: t('额度'),
                key: 'quota',
                align: 'center',
                minWidth: 120,
            },
            {
                title: t('团队人数'),
                key: 'groupSize',
                align: 'center',
                minWidth: 120,
            },
            {
                title: t('直属会员'),
                key: 'directMember',
                align: 'center',
                minWidth: 120,
            },
            {
                title: t('直属代理'),
                key: 'directAgent',
                align: 'center',
                minWidth: 120,
            },
            {
                title: t('注册时间'),
                key: 'registeredTime',
                align: 'center',
                width: 200,
            },
            {
                title: t('创建人'),
                key: 'createdBy',
                align: 'center',
                minWidth: 120,
            },
            {
                title: t('创建时间'),
                key: 'createTime',
                align: 'center',
                width: 170,
            },
            {
                title: t('操作'),
                fixed: 'right',
                key: '',
                align: 'center',
                width: '240px',
                render(rowData: any) {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('调整上级')}
                                icon="ant-design:cluster-outlined"
                                type="info"
                                onClick={() => adjustSuperiorsHandle(rowData)}
                                auth="adjustSuperiors"
                            />
                            <IconButton
                                text={t('调整保证金')}
                                icon="ant-design:verified-outlined"
                                type="info"
                                onClick={() => adjustMargin(rowData)}
                                auth="adjustMargin"
                            />
                            <IconButton
                                text={t('调整佣金比例')}
                                icon="ant-design:dollar-outlined"
                                type="info"
                                onClick={() => adjustCommissionRatio(rowData)}
                                auth="commissionRatio"
                            />
                            <IconButton
                                text={t('重置密码')}
                                icon="ant-design:key-outlined"
                                type="info"
                                onClick={() => resetPasswordHandle(rowData)}
                                auth="resetPassword"
                            />
                        </NSpace>
                    );
                },
            },
        ];

        return cols.filter(i => i.width || i.minWidth);
    });

    const adjustSuperiorsShow = ref(false);
    const parentAgentName = ref('');
    const agentId = ref(undefined);

    /**
     * @description: 调整上级
     * @return {*}
     */
    const adjustSuperiorsHandle = (rowData: any): any => {
        parentAgentName.value = rowData.parentAgentName;
        adjustSuperiorsShow.value = true;
    };

    const marginShow = ref(false);
    /**
     * @description: 调整保证金
     * @return {*}
     */
    const adjustMargin = (rowData: any) => {
        marginShow.value = true;
        console.log(rowData);
    };

    const commissionRateShow = ref(false);

    /**
     * @description: 调整佣金比例
     * @return {*}
     */
    const adjustCommissionRatio = (rowData: any) => {
        commissionRateShow.value = true;
        console.log(rowData);
    };

    const resetPasswordShow = ref(false);

    /**
     * @description: 重置密码
     * @return {*}
     */
    const resetPasswordHandle = (rowData: any) => {
        resetPasswordShow.value = true;
        console.log(rowData);
    };

    /**
     * @description: 新增总代
     * @return {*}
     */
    const AddAgentShow = ref(false);
    const addAgentHandle = () => {
        AddAgentShow.value = true;
    };

    /**
     * @description: 默认佣金比例上限设置
     * @return {*}
     */
    const commissionRateCapShow = ref(false);
    const commissionRateCapHandle = () => {
        commissionRateCapShow.value = true;
    };

    const _handleReset = () => {
        regsterTime.value = null;
        createTime.value = null;
        handleReset();
    };

    const updateRegisterTime = (v: string[]) => {
        params.value.registrationTimeFrom = v !== null ? v[0] : '';
        params.value.registrationTimeTo = v !== null ? v[1] : '';
    };

    const updateCreateTime = (v: string[]) => {
        params.value.creationTimeFrom = v !== null ? v[0] : '';
        params.value.creationTimeTo = v !== null ? v[1] : '';
    };

    const updateAccountName = (value: string) => {
        console.log(value);
        params.value.accountName = value;
        getData();
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-layout has-sider>
            <n-layout-sider
                collapse-mode="collapse-mode"
                :collapsed-width="0"
                :width="300"
                show-trigger="arrow-circle"
                content-style="padding-right: 15px;"
                :native-scrollbar="false"
                bordered>
                <treeTable :accountName="params.accountName" @unpdate:accountName="updateAccountName" />
            </n-layout-sider>
            <n-layout-content>
                <div class="cus-scroll-y wh-full pl-15 flex-col">
                    <n-space inline class="mb-10">
                        <n-form-item :label="$t('代理账号')" label-placement="left" :show-feedback="false">
                            <CustomInput v-model:value="params.accountName" :placeholder="$t('请输入代理账号')" clearable />
                        </n-form-item>
                        <n-form-item :label="$t('创建人')" label-placement="left" :show-feedback="false">
                            <CustomInput v-model:value="params.createdBy" :placeholder="$t('请输入订单号')" clearable />
                        </n-form-item>
                        <n-form-item :label="$t('注册时间')" label-placement="left" :show-feedback="false">
                            <n-date-picker
                                v-model:formatted-value="regsterTime"
                                type="datetimerange"
                                :default-time="['00:00:00', '23:59:59']"
                                value-format="yyyy-MM-dd HH:mm:ss"
                                :start-placeholder="$t('开始时间')"
                                :end-placeholder="$t('结束时间')"
                                clearable
                                @update:formatted-value="updateRegisterTime" />
                        </n-form-item>
                        <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
                            <n-date-picker
                                v-model:formatted-value="createTime"
                                type="datetimerange"
                                :default-time="['00:00:00', '23:59:59']"
                                value-format="yyyy-MM-dd HH:mm:ss"
                                :start-placeholder="$t('开始日期')"
                                :end-placeholder="$t('结束日期')"
                                clearable
                                @update:formatted-value="updateCreateTime" />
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
                        <n-button type="default" :loading="exportLoading" @click="handleExporttable($t('线上提款账号.xlsx'))" v-auth="'export'">
                            <template #icon>
                                <TheIcon icon="ant-design:export-outlined" />
                            </template>
                            {{ $t('导出') }}
                        </n-button>
                    </n-space>
                    <n-space class="mb-10" inline>
                        <n-button type="info" @click="addAgentHandle" v-auth="'add'">
                            <template #icon>
                                <TheIcon icon="ant-design:plus-outlined" />
                            </template>
                            {{ $t('新增总代') }}
                        </n-button>
                        <n-button type="info" @click="commissionRateCapHandle" v-auth="'commissionRateCap'">
                            <template #icon>
                                <TheIcon icon="ant-design:setting-outlined" />
                            </template>
                            {{ $t('默认佣金比例上限设置') }}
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
                </div>
            </n-layout-content>
        </n-layout>

        <adjustSuperiors v-model:show="adjustSuperiorsShow" :parentAgentName="parentAgentName" :agentId="agentId" />
        <margin v-model:show="marginShow" />
        <commissionRate v-model:show="commissionRateShow" />
        <resetPassword v-model:show="resetPasswordShow" />
        <addAgent v-model:show="AddAgentShow" />
        <commissionRateCap v-model:show="commissionRateCapShow" />
    </CommonPage>
</template>
