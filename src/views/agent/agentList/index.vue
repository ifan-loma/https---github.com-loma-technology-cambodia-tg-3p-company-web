<script lang="tsx" setup>
    import { queryNextAgentList, queryProxyMode, resetAgentPassword, updateAgentStatus } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList, usePermission } from '@/hooks';
    import { useUserStore } from '@/store';
    import { renderIcon } from '@/utils';
    import { DialogReactive, NButton, NDropdown, NSpace, NSwitch, type DataTableColumns, type TreeOption } from 'naive-ui';
    import { Edit, agentInfo, password, transfer } from './components';

    const { hasPermission } = usePermission();
    const userStore = useUserStore();
    const { t } = useI18n();
    const router = useRouter();

    defineOptions({
        name: 'agentList',
    });
    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        agentStatus: '', //代理状态 0是锁定 1是正常 3是删除 Agent status: 0 is locked, 1 is normal, and 3 is deleted
        agentUserName: '', //代理名称 Agent user name
        parentAgentUserName: '',
        includeSubordinates: 0, //是否包含下级 true 是包含 false不包含 默认不包含 Include subordinates? true for yes, false for no, default is false
        startTime: '', //开始时间 yyyy-MM-dd HH:mm:ss Start time: yyyy-MM-dd HH:mm:ss
        endTime: '', //结束时间 yyyy-MM-dd HH:mm:ss End time: yyyy-MM-dd HH:mm:ss
    });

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
        queryMethod: queryNextAgentList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const columns: DataTableColumns<any> = [
        {
            title: t('superior_agent'),
            key: 'parentAgentName',
            align: 'center',
            width: 160,
        },
        {
            title: t('agent_account'),
            key: 'agentAccount',
            align: 'center',
            width: 160,
            fixed: 'left',
        },

        {
            title: t('agent_model'),
            key: 'proxyModeType',
            align: 'center',
            render(row: any) {
                return proxymodeList.value.filter(i => row.proxyModeType === i.value)[0]?.label;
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
            title: t('Commission_occupying_ratio') + ' %',
            key: 'commissionRatio',
            align: 'center',
            width: 140,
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
            render(row: any) {
                return (
                    <NButton
                        text
                        type={row.subMemberCount > 0 ? 'primary' : ''}
                        onclick={() =>
                            row.subMemberCount > 0
                                ? router.push({
                                      path: '/member/teamMemberList',
                                      query: {
                                          id: row.id,
                                          includeSubordinates: 'false',
                                      },
                                  })
                                : ''
                        }>
                        {{ default: () => row.subMemberCount }}
                    </NButton>
                );
            },
        },
        {
            title: t('number_of_team_members'),
            key: 'teamMemberCount',
            align: 'center',
            render(row: any) {
                return (
                    <NButton
                        text
                        type={row.teamMemberCount > 0 ? 'primary' : ''}
                        onclick={() =>
                            row.teamMemberCount > 0
                                ? router.push({
                                      path: '/member/teamMemberList',
                                      query: {
                                          id: row.id,
                                          includeSubordinates: 'true',
                                      },
                                  })
                                : ''
                        }>
                        {{ default: () => row.teamMemberCount }}
                    </NButton>
                );
            },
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
            title: t('operation'),
            key: '',
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <NButton text type="primary" loading={row.loading} onClick={() => handleSelect('editOrAdd', row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit"></TheIcon> }}
                        </NButton>
                        <NDropdown size="small" trigger="click" options={options} onSelect={(key: number | string) => handleSelect(key, row)}>
                            <NButton size="small" text type="primary" class="ml-3 mt-[2px]">
                                {{ default: () => '', icon: () => <TheIcon icon="ep:more-filled" /> }}
                            </NButton>
                        </NDropdown>
                    </NSpace>
                );
            },
        },
    ];

    const options = [
        {
            label: t('reset_password'),
            key: 'resetPassword',
            icon: renderIcon('mdi:password-reset'),
        },
        {
            label: t('transfer_agent'),
            key: 'transferAgent',
            icon: renderIcon('solar:square-transfer-horizontal-linear'),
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
                            agentId: row.id,
                        },
                    });
                    newPassword.value = datas?.password;
                    pasShow.value = true;
                } catch (err) {
                    console.log(err);
                }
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

    const handleSelect = (key: string | number, item?: any) => {
        if (key === 'editOrAdd') {
            handleShowModal(item);
        } else if (key === 'resetPassword') {
            resetPassword(item);
        } else if (key === 'transferAgent') {
            transferAgent(item);
        }
    };

    const agentList = (datas: any) => {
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

    //获取tree数据
    const newAgentOptions = ref<any[]>([]);

    const treeParams = ref({
        pageNum: 1,
        pageSize: 20,
        parentAgentUserName: '',
    });
    const count = ref(0);
    const title = ref('');

    const queryTreeDatas = () => {
        title.value = treeParams.value.parentAgentUserName;
        params.value.agentUserName = '';
        params.value.parentAgentUserName = treeParams.value.parentAgentUserName;
        getAgentList();
        getData();
    };

    const handleLoad = async (node: TreeOption) => {
        treeParams.value.pageNum = 1;
        treeParams.value.pageSize = 999999;
        treeParams.value.parentAgentUserName = node.label as string;
        params.value.agentUserName = '';
        params.value.parentAgentUserName = node.label as string;
        const { datas } = await queryNextAgentList({
            params: treeParams.value,
        });
        getData();
        if (!datas.data) {
            node.isLeaf = true;
            return [];
        } else {
            const arr = [] as any;
            datas.data.forEach(item => {
                if (item.subagentCount.toString() === '0') {
                    arr.push({
                        label: item.agentAccount,
                        key: item.id,
                        count: item.teamAgentCount,
                        isLeaf: true,
                    });
                } else {
                    arr.push({
                        label: item.agentAccount,
                        key: item.id,
                        count: item.teamAgentCount,
                        isLeaf: false,
                    });
                }
            });
            node.children = arr;
            return node.children;
        }
    };

    const nodeProps = ({ option }: { option: TreeOption }) => {
        return {
            onClick() {
                params.value.agentUserName = '';
                treeParams.value.parentAgentUserName = option.label as string;
                params.value.parentAgentUserName = option.label as string;
                getData();
            },
        };
    };

    const arr = ref<any[]>([]);
    const treeLoading = ref(false);
    const getAgentList = async () => {
        arr.value = [];
        count.value = 0;
        treeLoading.value = true;
        try {
            const { datas } = await queryNextAgentList({
                params: treeParams.value,
            });
            if (datas.data) {
                count.value = datas.count;
                datas &&
                    datas.data.forEach((item: any) => {
                        if (item.subagentCount.toString() === '0') {
                            arr.value.push({
                                label: item.agentAccount,
                                key: item.id,
                                count: item.teamAgentCount,
                                isLeaf: true,
                            });
                        } else {
                            arr.value.push({
                                label: item.agentAccount,
                                key: item.id,
                                count: item.teamAgentCount,
                                isLeaf: false,
                            });
                        }
                    });
                newAgentOptions.value = arr.value;
            } else {
                newAgentOptions.value = [];
            }
        } catch (err) {
            console.error(err);
        } finally {
            treeLoading.value = false;
        }
    };

    const pageChange = (val: number) => {
        treeParams.value.pageNum = val;
        getAgentList();
    };

    const renderLabel = ({ option }: { option: TreeOption }) => {
        return (
            <NSpace>
                <span>{{ default: () => option.label }}</span>
                <NButton text type="primary">
                    {{ default: () => '(' + (Number(option.count) - 1) + ')' }}
                </NButton>
            </NSpace>
        );
    };

    const renderPrefix = () => {
        return <TheIcon icon="material-symbols-light:real-estate-agent-outline-rounded" size={16} />;
    };

    const _getData = () => {
        getData();
        getAgentList();
    };

    onMounted(() => {
        getAgentProxyMode();
        getAgentList();
    });

    const queryAgentHanlde = (title: any) => {
        params.value.agentAccount = '';
        treeParams.value.parentAgentUserName = title;
        params.value.parentAgentUserName = title;
        getData();
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full px-10 flex-col">
        <n-split max="1400" min="260px" default-size="260px">
            <template #1>
                <div class="mr-10 h-85vh relative w-240">
                    <n-form-item label-placement="left" :show-feedback="false" class="mb-15">
                        <n-button-group>
                            <n-input type="text" v-model:value="treeParams.parentAgentUserName" clearable :placeholder="$t('agent_account')" />
                            <n-button type="primary" @click="queryTreeDatas">
                                <template #icon>
                                    <TheIcon icon="ant-design:search-outlined" />
                                </template>
                                {{ $t('query') }}
                            </n-button>
                        </n-button-group>
                    </n-form-item>
                    <n-button text class="font-bold" @click="queryAgentHanlde(title)">
                        <template #icon>
                            <TheIcon icon="material-symbols-light:real-estate-agent-outline-rounded" :size="20" />
                        </template>

                        {{ title || userStore.getUserName }}
                    </n-button>

                    <n-tree
                        v-if="!treeLoading"
                        class="h-70vh"
                        block-line
                        show-line
                        virtual-scroll
                        :data="newAgentOptions"
                        :on-load="handleLoad"
                        expand-on-click
                        :node-props="nodeProps"
                        :render-label="renderLabel"
                        :render-prefix="renderPrefix" />
                    <div v-else class="flex justify-center mt-60">
                        <n-spin size="medium" />
                    </div>
                    <div class="flex justify-center absolute bottom-0 left-0 right-0">
                        <n-pagination
                            v-model:page="treeParams.pageNum"
                            :page-size="treeParams.pageSize"
                            :item-count="count"
                            simple
                            :on-update:page="pageChange" />
                    </div>
                </div>
            </template>
            <template #2>
                <div class="cus-scroll-y wh-full flex-col px-15">
                    <n-space inline class="mb-10">
                        <n-form-item :label="$t('superior_agent')" label-placement="left" :show-feedback="false" class="mb-15">
                            <n-input type="text" v-model:value="params.parentAgentUserName" :placeholder="$t('superior_agent')" class="w-140!" />
                        </n-form-item>
                        <n-form-item :label="$t('agent_account')" label-placement="left" :show-feedback="false" class="mb-15">
                            <n-input type="text" v-model:value="params.agentUserName" :placeholder="$t('agent_account')" class="w-140!" />
                        </n-form-item>
                        <n-form-item :label="$t('agent_status')" label-placement="left" :show-feedback="false">
                            <n-select class="w-140" v-model:value="params.agentStatus" :options="AGENTSTATUS" />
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
                        <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'agent:agentList:query'">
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
                    </n-space>
                    <div class="mb-2 w-100% flex justify-end">
                        <n-button type="primary" @click="handleSelect('editOrAdd')" v-auth="'agent:agentList:add'">
                            <template #icon>
                                <TheIcon icon="ep:plus" />
                            </template>
                            {{ $t('add_new_agent') }}
                        </n-button>
                    </div>
                    <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList"></CustomdataTable>
                    <Edit
                        v-model:show="showModel"
                        :curItemdetail="curItemdetail"
                        @getData="_getData"
                        :proxymodeList="proxymodeList"
                        @agentList="agentList" />
                    <password v-model:show="pasShow" :password="newPassword" />
                    <transfer :curItemdetail="curItemdetail" v-model:show="transferAgentShow" @getData="getData" />
                    <agentInfo v-model:show="agentInfoShow" :list="list" />
                </div>
            </template>
        </n-split>
    </CommonPage>
</template>

<style scoped lang="scss">
    :deep(.n-tree .n-tree-node-content) {
        user-select: text;
    }
</style>
