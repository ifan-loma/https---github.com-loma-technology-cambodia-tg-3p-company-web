<script lang="tsx" setup>
    import { queryPageAgentList, queryProxyMode, resetAgentPassword, updateAgentStatus } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList, usePermission } from '@/hooks';
    import { DialogReactive, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { Edit, agentInfo, password, transfer } from './components';
    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        agentStatus: '', //代理状态 0是锁定 1是正常 3是删除 Agent status: 0 is locked, 1 is normal, and 3 is deleted
        agentUserName: '', //代理名称 Agent user name
        includeSubordinates: 0, //是否包含下级 true 是包含 false不包含 默认不包含 Include subordinates? true for yes, false for no, default is false
        startTime: '', //开始时间 yyyy-MM-dd HH:mm:ss Start time: yyyy-MM-dd HH:mm:ss
        endTime: '', //结束时间 yyyy-MM-dd HH:mm:ss End time: yyyy-MM-dd HH:mm:ss
    });

    const INCLUDESUBORDINATES = [
        {
            label: t('includes'),
            value: 1,
        },
        {
            label: t('excludes'),
            value: 0,
        },
    ];

    const AGENTSTATUS = [
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('normal'),
            value: 1,
        },
        {
            label: t('disable'),
            value: 0,
        },
    ];

    const {
        searchLoading,
        resetLoading,
        showModel,
        curItemdetail,
        handleReset,
        range,
        handleupdateRange,
        handleQuery,
        pagination,
        tableLoading,
        dataList,
        getData,
    } = useList({
        params,
        queryMethod: queryPageAgentList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns<any> = [
        {
            title: t('superior_agent'),
            key: 'parentAgentName',
            align: 'center',
            width: 120,
        },
        {
            title: t('agent_account'),
            key: 'agentAccount',
            align: 'center',
            width: 120,
            fixed: 'left',
        },

        {
            title: t('agent_model'),
            key: 'proxyModeType',
            align: 'center',
            render(row: any) {
                return proxymodeList.value.filter(i => row.proxyModeType === i.value)[0].label;
            },
        },
        {
            title: t('level_'),
            key: 'proxyTiers',
            align: 'center',
            width: 100,
        },
        {
            title: t('deposit'),
            key: 'depositAmount',
            align: 'center',
        },
        {
            title: t('remaining_deposit'),
            key: 'remainingAmount',
            align: 'center',
        },
        {
            title: t('agent_commission') + '%',
            key: 'commissionRatio',
            align: 'center',
            width: 120,
        },
        {
            title: t('agent_status'),
            key: 'isEnabled',
            align: 'center',
            render(row: any) {
                return hasPermission('agent:agentList:status') ? (
                    <NSwitch value={Boolean(row.isEnabled)} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('open'), unchecked: () => t('disable') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.isEnabled ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.isEnabled ? t('open') : t('disable')) }}
                    </NButton>
                );
            },
        },

        {
            title: t('number_of_lower-level'),
            key: 'subagentCount',
            align: 'center',
        },
        {
            title: t('number_of_team'),
            key: 'teamAgentCount',
            align: 'center',
        },
        {
            title: t('number_of_lower-level_members'),
            key: 'subMemberCount',
            align: 'center',
        },
        {
            title: t('number_of_team_members'),
            key: 'teamMemberCount',
            align: 'center',
        },
        {
            title: t('updater'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('remarks_'),
            key: 'remarks',
            align: 'center',
        },
        {
            title: t('operation'),
            key: '',
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('edit')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            loading={row.loading}
                            auth="agent:agentList:edit"
                            onClick={() => handleShowModal(row)}
                        />
                        <IconButton
                            text={t('reset_password')}
                            icon="mdi:password-reset"
                            type="primary"
                            loading={row.loading}
                            auth="agent:agentList:edit"
                            onClick={() => resetPassword(row)}
                        />
                        <IconButton
                            text={t('transfer_agent')}
                            icon="solar:square-transfer-horizontal-linear"
                            type="primary"
                            loading={row.loading}
                            onClick={() => transferAgent(row)}
                        />
                    </NSpace>
                );
            },
        },
    ];

    //转移代理
    const transferAgentShow = ref(false);
    const transferAgent = (row: any) => {
        curItemdetail.value = row;
        transferAgentShow.value = true;
    };

    //重置代理密码
    const pasShow = ref(false);
    const newPassword = ref('');
    const resetPassword = (row: any) => {
        window.$dialog?.warning({
            title: t('tip'),
            content: t('this_operation_will_reset') + '?',
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                try {
                    const { datas } = await resetAgentPassword({
                        params: {
                            userId: row.id,
                        },
                    });
                    newPassword.value = datas?.password;
                    pasShow.value = true;
                } catch (err) {}
            },
        }) as DialogReactive;
    };

    //新增代理和编辑
    const agentInfoShow = ref(false);
    const list = ref<any[]>([]);
    const handleShowModal = (row?: any) => {
        if (row) {
            curItemdetail.value = row;
        } else {
            curItemdetail.value = {};
        }
        showModel.value = true;
    };

    const agentList = (datas: any) => {
        console.log(datas);
        list.value = datas;
        agentInfoShow.value = true;
    };

    //修改代理状态
    const handleStatus = async (row: any) => {
        const dialog = window.$dialog?.[row.isEnabled ? 'error' : 'success']({
            title: t('tip'),
            content: row.isEnabled ? t('this_action_will') + '?' : t('this_action') + '?',
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await updateAgentStatus({
                        params: {
                            userId: row.userId,
                            agentId: row.id,
                            status: !row.isEnabled,
                        },
                    });
                    window.$message?.success(t('operation_successful'));
                    getData();
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    //获取代理模型
    const proxymodeList = ref<any[]>([]);
    const getAgentProxyMode = async () => {
        try {
            const { datas } = await queryProxyMode();
            Object.keys(datas).forEach(key => {
                proxymodeList.value.push({
                    label: datas[key],
                    value: Number(key),
                });
            });
        } catch (err) {
            console.error(err);
        }
    };
    onMounted(() => {
        getAgentProxyMode();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('agent_account')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.agentUserName" :placeholder="$t('agent_account')" />
            </n-form-item>
            <n-form-item :label="$t('include_sub-levels?')" label-placement="left" :show-feedback="false">
                <n-select class="w-120" v-model:value="params.includeSubordinates" :options="INCLUDESUBORDINATES" />
            </n-form-item>
            <n-form-item :label="$t('agent_status')" label-placement="left" :show-feedback="false">
                <n-select class="w-120" v-model:value="params.agentStatus" :options="AGENTSTATUS" />
            </n-form-item>
            <n-form-item :label="$t('creation_time')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('start_date')"
                    :end-placeholder="$t('end_date')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'agent:agentList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'agent:agentList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'agent:agentList:add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('add_new_agent') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList"></CustomdataTable>
        <Edit v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" :proxymodeList="proxymodeList" @agentList="agentList" />
        <password v-model:show="pasShow" :password="newPassword" />
        <transfer :curItemdetail="curItemdetail" v-model:show="transferAgentShow" @getData="getData" />
        <agentInfo v-model:show="agentInfoShow" :list="list" />
    </CommonPage>
</template>
