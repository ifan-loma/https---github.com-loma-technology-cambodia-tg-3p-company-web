<script lang="tsx" setup>
    import { commissionShareRatio, createAgent, resetPassword, transferSubordinate, agentDetails } from './components';
    import { IconButton } from '@/components/custom';
    import { useList } from '@/hooks';
    import { DataTableColumns, DialogReactive, NSpace, NSwitch } from 'naive-ui';
    import {
        deleteAgent,
        getAgentCommissionRate,
        posfindMerchanAgenttList,
        putresetGoogleAgent,
        putresetPasswordAgent,
        putupdateGoogleVerificationCodeAgent,
        putupdateStatusAgent,
    } from '@/api';

    import usePermission from '@/hooks/usePermission';

    const { hasPermission } = usePermission();

    const { t } = useI18n();

    const params = ref<Request_API.FindMerchanAgenttListParams>({
        pageNum: 1,
        pageSize: 20,
        agentLevel: '',
        agentStatus: '',
        startTime: '',
        endTime: '',
        agentUserName: '',
        includeSubordinates: false,
    });

    const agentDetailData = ref<Request_API.FindMerchanAgenttListRes>();
    const agentDetailsShow = ref(false);

    const {
        rowKey,
        dataList,
        curItemdetail,
        range,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleupdateRange,
        handleReset,
        getData,
    } = useList<Request_API.FindMerchanAgenttListParams, Request_API.FindMerchanAgenttListRes>({
        params,
        queryMethod: posfindMerchanAgenttList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const AGENTTYPE = {
        3: '总代',
        4: '区域代理',
        5: '基层代理',
    };

    //查看详情
    const handleShowDetails = async (rowData: any) => {
        rowData.loading = true;
        try {
            // const { datas } = await getAgentRelationships({
            //     params: { agentAccount: rowData.agentAccount },
            // });
            agentDetailData.value = rowData;
            agentDetailsShow.value = true;
        } finally {
            rowData.loading = false;
        }
    };

    const columns: DataTableColumns<Request_API.FindMerchanAgenttListRes> = [
        {
            type: 'selection',
            multiple: false,
            align: 'center',
            fixed: 'left',
            width: 50,
            disabled(row: Request_API.FindMerchanAgenttListRes) {
                return row.isDel;
            },
        },

        {
            title: t('代理账号'),
            key: 'agentAccount',
            align: 'center',
            fixed: 'left',
            width: 150,
        },
        {
            title: t('代理级别'),
            key: 'agentType',
            align: 'center',
            width: 150,
            render(rowData: any) {
                return AGENTTYPE[rowData.agentType];
            },
        },
        {
            title: t('上级代理'),
            key: 'superiorAgentAccount',
            align: 'center',
            width: 150,
        },
        {
            title: t('下级代理数'),
            key: 'subagentCount',
            align: 'center',
            width: 150,
        },
        {
            title: t('团队会员数'),
            key: 'teamMemberCount',
            align: 'center',
            width: 150,
        },
        {
            title: t('佣金分成比'),
            key: 'commissionRatioDividedInto',
            align: 'center',
            width: 250,
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('正常/锁定'),
            key: 'status',
            align: 'center',
            width: 150,
            render(rowData: { id: number; userId: number; status: boolean; loading: boolean; isDel: boolean }) {
                return (
                    <NSpace justify="center">
                        <NSwitch
                            value={rowData.status}
                            loading={rowData.loading}
                            disabled={rowData.isDel}
                            onUpdateValue={() => handleStatus(rowData)}>
                            {{ checked: () => t('正常'), unchecked: () => t('锁定') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('谷歌验证码'),
            key: 'twoFaEnabled',
            align: 'center',
            width: 150,
            render(rowData: { userId: number; twoFaEnabled: boolean; loadingGoogle: boolean; isDel: boolean }) {
                return (
                    <NSpace justify="center">
                        <NSwitch
                            value={rowData.twoFaEnabled}
                            loading={rowData.loadingGoogle}
                            disabled={rowData.isDel}
                            onUpdateValue={async () => handleGoogleStatus(rowData)}>
                            {{ checked: () => t('开启'), unchecked: () => t('关闭') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('操作'),
            key: 'Operation',
            align: 'center',
            width: 220,
            fixed: 'right',
            render(rowData: any) {
                return (
                    <NSpace justify="center">
                        {rowData.agentType == 5 ? (
                            <IconButton
                                disabled={rowData.isDel}
                                text={t('移动代理')}
                                icon="ant-design:swap-outlined"
                                type="info"
                                onClick={() => transferubordinateHandle(rowData, 4)}
                                auth="transferubordinate"
                            />
                        ) : null}
                        {rowData.agentType == 5 ? (
                            <IconButton
                                disabled={rowData.isDel}
                                text={t('佣金分成比')}
                                icon="ant-design:dollar-circle-outlined"
                                type="success"
                                onClick={() => setCommissionShareRatioHandle(rowData)}
                                auth="commissionShareRatio"
                            />
                        ) : null}

                        <IconButton
                            disabled={rowData.isDel}
                            text={t('转移下级')}
                            icon="ant-design:merge-outlined"
                            type="info"
                            onClick={() => transferubordinateHandle(rowData, 0)}
                            auth="transferubordinate"
                        />
                        <IconButton
                            disabled={rowData.isDel}
                            text={t('删除')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            onClick={() => deletehandle(rowData)}
                            auth="delete"
                        />
                        <IconButton
                            disabled={rowData.isDel}
                            text={t('详情')}
                            icon="ant-design:profile"
                            type="warning"
                            onClick={() => handleShowDetails(rowData)}
                            auth="detail"
                        />
                    </NSpace>
                );
            },
        },
    ];

    const agentTypeOptions = [
        { label: t('全部'), value: '' },
        { label: t('总代'), value: 3 },
        { label: t('区域代理'), value: 4 },
        { label: t('基层代理'), value: 5 },
    ];

    const agentStatusOptions = [
        { label: t('全部'), value: '' },
        { label: t('锁定'), value: 0 },
        { label: t('正常'), value: 1 },
        { label: t('删除'), value: 3 },
    ];

    //重置密码
    const showReset = ref(false);
    const password = ref('');
    const resetPasswordHandle = () => {
        if (!curItemdetail.value.id) {
            window.$message?.error(t('请选择要操作的数据'), { duration: 1000 });
            return;
        }

        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: t('是否重置密码?'),
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    const { datas } = await putresetPasswordAgent(Number(curItemdetail.value.userId));
                    showReset.value = true;
                    password.value = datas ?? '';
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    const handleStatus = async (rowData: { id: number; userId: number; status: boolean; loading: boolean; isDel: boolean }) => {
        if (!hasPermission('status')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        rowData.loading = true;
        console.log('idd', rowData.id);
        try {
            await putupdateStatusAgent({ params: { userId: rowData.userId, agentId: rowData.id, status: !rowData.status } });
            rowData.status = !rowData.status;
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
        } finally {
            rowData.loading = false;
        }
    };

    const handleGoogleStatus = async (rowData: { userId: number; twoFaEnabled: boolean; loadingGoogle: boolean; isDel: boolean }) => {
        if (!hasPermission('googleCodeSwitch')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        rowData.loadingGoogle = true;
        try {
            await putupdateGoogleVerificationCodeAgent({
                params: { userId: rowData.userId, twoFaEnabled: rowData.twoFaEnabled },
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            rowData.twoFaEnabled = !rowData.twoFaEnabled;
        } finally {
            rowData.loadingGoogle = false;
        }
    };

    //重置谷歌验证码
    const resetGoogleCodeHandle = () => {
        if (!curItemdetail.value.id) {
            window.$message?.error(t('请选择要操作的数据'), { duration: 1000 });
            return;
        }

        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: t('是否重置谷歌验证码?'),
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await putresetGoogleAgent(Number(curItemdetail.value.userId));
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    //删除
    const deletehandle = (rowData: any) => {
        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: t('是否删除该代理?'),
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await deleteAgent({ params: { userId: rowData.userId, id: rowData.id } });
                    getData();
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    //创建代理
    const createAgentShow = ref(false);
    const createAgentHandle = () => {
        createAgentShow.value = true;
    };

    //佣金分成比例设置
    const agentType = ref(0);
    const commissionShareRatioShow = ref(false);
    const setCommissionShareRatioHandle = async (data: any) => {
        const { datas } = await getAgentCommissionRate(data.id);
        const newData = datas.map(item => ({ ...item, baseAgentId: data.id }));
        curItemdetail.value = newData as any;
        commissionShareRatioShow.value = true;
    };
    //转移下级
    const transferubordinateShow = ref(false);
    const transferubordinateHandle = async (rowData: Request_API.FindMerchanAgenttListRes, type: number) => {
        curItemdetail.value = rowData;
        transferubordinateShow.value = true;
        agentType.value = type;
    };
    const handleCheck = (rowKeys: any) => {
        curItemdetail.value = dataList.value.find(item => item.id === rowKeys[0]) as Request_API.FindMerchanAgenttListRes;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" path="agentUserName" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentUserName" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('含下级')" path="includingSubordinates" label-placement="left" :show-feedback="false">
                <n-checkbox v-model:checked="params.includeSubordinates"></n-checkbox>
            </n-form-item>
            <n-form-item :label="$t('代理类型')" path="agentType" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.agentLevel" :options="agentTypeOptions" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('代理状态')" path="agentStatus" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.agentStatus" :options="agentStatusOptions" class="w-160" />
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
        </n-space>
        <n-space inline class="mb-10" justify="start">
            <n-button type="info" @click="resetPasswordHandle" v-auth="'resetPassword'">
                <template #icon>
                    <TheIcon icon="ant-design:setting-outlined" :size="16" />
                </template>
                {{ $t('重置密码') }}
            </n-button>
            <n-button type="info" @click="resetGoogleCodeHandle" v-auth="'resetGoogleCode'">
                <template #icon>
                    <TheIcon icon="ant-design:setting-outlined" :size="16" />
                </template>
                {{ $t('重置谷歌验证码') }}
            </n-button>
            <n-button type="info" @click="createAgentHandle" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-outlined" :size="16" />
                </template>
                {{ $t('创建代理') }}
            </n-button>
            <n-button type="primary" :loading="searchLoading" @click="handleQuery" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button type="warning" :loading="resetLoading" @click="handleReset" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
        </n-space>
        <CustomdataTable
            fixedWidth
            :columns="columns"
            :data="dataList"
            :loading="tableLoading"
            :pagination="pagination"
            :rowKey="rowKey"
            @update:checked-row-keys="handleCheck"></CustomdataTable>
        <resetPassword :password="password" v-model:show="showReset" @getData="getData" />
        <createAgent v-model:show="createAgentShow" @getData="getData" />
        <commissionShareRatio v-model:show="commissionShareRatioShow" :curItemdetail="curItemdetail" @getData="getData" />
        <transferSubordinate v-model:show="transferubordinateShow" :agentType="agentType" :curItemdetail="curItemdetail" @getData="getData" />
        <agentDetails v-model:show="agentDetailsShow" :agentDetailData="agentDetailData as Request_API.FindMerchanAgenttListRes" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
