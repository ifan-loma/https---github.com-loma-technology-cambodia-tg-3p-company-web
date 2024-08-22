<!--
 * @Author: your name
 * @Date: 2024-07-31 14:39:35
 * @LastEditors: your name
 * @LastEditTime: 2024-08-06 13:50:34
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agent\agentList\index.vue
-->
<script lang="tsx" setup>
    import { queryPageAgentList, queryProxyMode, resetAgentPassword, updateAgentStatus } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList, usePermission } from '@/hooks';
    import { DialogReactive, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { Edit, password } from './components';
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
            label: t('包含'),
            value: 1,
        },
        {
            label: t('不包含'),
            value: 0,
        },
    ];

    const AGENTSTATUS = [
        {
            label: t('全部'),
            value: '',
        },
        {
            label: t('正常'),
            value: 1,
        },
        {
            label: t('禁用'),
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
            title: t('代理账号'),
            key: 'agentAccount',
            align: 'center',
            width: 120,
        },

        {
            title: t('代理模型'),
            key: 'proxyModeType',
            align: 'center',
            render(row: any) {
                return proxymodeList.value.filter(i => row.proxyModeType === i.value)[0].label;
            },
        },
        {
            title: t('代理层级'),
            key: 'proxyTiers',
            align: 'center',
        },
        {
            title: t('押金'),
            key: 'depositAmount',
            align: 'center',
        },
        {
            title: t('剩余押金'),
            key: 'remainingAmount',
            align: 'center',
        },
        {
            title: t('代理返佣比例') + '%',
            key: 'commissionRatio',
            align: 'center',
            width: 120,
        },
        {
            title: t('代理状态'),
            key: 'isEnabled',
            align: 'center',
            render(row: any) {
                return hasPermission('agent:agentList:status') ? (
                    <NSwitch value={Boolean(row.isEnabled)} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('开启'), unchecked: () => t('禁用') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.isEnabled ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.isEnabled ? t('开启') : t('禁用')) }}
                    </NButton>
                );
            },
        },
        {
            title: t('谷歌验证码'),
            key: 'twoFaEnabled',
            align: 'center',
            render(row: any) {
                return hasPermission('agent:agentList:status') ? (
                    <NSwitch value={Boolean(row.twoFaEnabled)} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('开启'), unchecked: () => t('禁用') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.twoFaEnabled ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.twoFaEnabled ? t('开启') : t('禁用')) }}
                    </NButton>
                );
            },
        },
        {
            title: t('上级代理账号'),
            key: 'parentAgentName',
            align: 'center',
            width: 120,
        },
        {
            title: t('下级代理数'),
            key: 'subagentCount',
            align: 'center',
        },
        {
            title: t('团队代理数'),
            key: 'teamAgentCount',
            align: 'center',
        },
        {
            title: t('下级会员数'),
            key: 'subMemberCount',
            align: 'center',
        },
        {
            title: t('团队会员数'),
            key: 'teamMemberCount',
            align: 'center',
        },
        {
            title: t('注册时间'),
            key: 'registeredTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('更新人'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('更新时间'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('备注'),
            key: 'remarks',
            align: 'center',
        },
        {
            title: t('操作'),
            key: '',
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            loading={row.loading}
                            auth="agent:agentList:edit"
                            onClick={() => handleShowModal(row)}
                        />
                        <IconButton
                            text={t('重置密码')}
                            icon="mdi:password-reset"
                            type="primary"
                            loading={row.loading}
                            auth="agent:agentList:edit"
                            onClick={() => resetPassword(row)}
                        />
                    </NSpace>
                );
            },
        },
    ];

    //重置代理密码
    const pasShow = ref(false);
    const newPassword = ref('');
    const resetPassword = (row: any) => {
        window.$dialog?.warning({
            title: t('提示'),
            content: t('该操作将重置代理密码，是否继续') + '?',
            positiveText: t('确定'),
            negativeText: t('取消'),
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
    const handleShowModal = (row?: any) => {
        if (row) {
            curItemdetail.value = row;
        } else {
            curItemdetail.value = {};
        }
        showModel.value = true;
    };

    //修改代理状态
    const handleStatus = async (row: any) => {
        const dialog = window.$dialog?.[row.isEnabled ? 'error' : 'success']({
            title: t('提示'),
            content: row.isEnabled ? t('此操作将禁用该代理, 是否继续') + '?' : t('此操作将启用该代理, 是否继续') + '?',
            positiveText: t('确定'),
            negativeText: t('取消'),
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
                    window.$message?.success(t('操作成功'));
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
            <n-form-item :label="$t('代理名称')" label-placement="left" :show-feedback="false">
                <n-input type="text" v-model:value="params.agentUserName" :placeholder="$t('代理名称')" />
            </n-form-item>
            <n-form-item :label="$t('是否包含下级')" label-placement="left" :show-feedback="false">
                <n-select class="w-120" v-model:value="params.includeSubordinates" :options="INCLUDESUBORDINATES" />
            </n-form-item>
            <n-form-item :label="$t('代理状态')" label-placement="left" :show-feedback="false">
                <n-select class="w-120" v-model:value="params.agentStatus" :options="AGENTSTATUS" />
            </n-form-item>
            <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="datetimerange"
                    :default-time="['00:00:00', '23:59:59']"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>
            <n-button type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'agent:agentList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'agent:agentList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'agent:agentList:add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增代理') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList"></CustomdataTable>
        <Edit v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" :proxymodeList="proxymodeList" />
        <password v-model:show="pasShow" :password="newPassword" />
    </CommonPage>
</template>
