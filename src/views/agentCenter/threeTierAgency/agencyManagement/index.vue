<script lang="tsx" setup>
    import { postOperationLogs, postbatchReset2FA } from '@/api';
    import { IconButton } from '@/components/custom';
    import { useList } from '@/hooks';
    import { DialogReactive, NButton, NRadio, NSpace, NSwitch } from 'naive-ui';
    import { commissionShareRatio, createAgent, resetPassword, transferSubordinate } from './components';

    const { t } = useI18n();
    const router = useRouter();

    interface paramsType {
        includingSubordinates: boolean;
        agentAccount: string;
        agentType: string;
        agentStatus: string;
        creationTimeFrom: string;
        creationTimeTo: string;
    }

    interface responseType {
        id?: string;
        name?: string;
        type?: string;
        volume?: string;
        status?: boolean;
    }

    const params = ref<paramsType>({
        agentAccount: '',
        includingSubordinates: false,
        agentType: '0',
        agentStatus: '0',
        creationTimeFrom: '',
        creationTimeTo: '',
    });

    const {
        curItemdetail,
        showModel,
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleMap,
        rowKey,
        handleQuery,
        handleupdateRange,
        handleShowModal,
        handleReset,
        getData,
    } = useList<Partial<paramsType>, responseType>({
        params,
        queryMethod: postOperationLogs,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
    });

    const checkedId = ref('');
    const checkedrowkeys = ref<Array<number>>([]);

    const AGENTTYPE = {
        1: '总代',
        2: '区域代',
        3: '基层代',
    };

    //查看详情
    const handleShowDetails = (rowData: any) => {
        router.push('/memberManagement/memberListDetails/' + 1);
    };

    const columns = [
        {
            title: t('设置'),
            key: 'name',
            align: 'center',
            width: '80px',
            render(rowData: { id: string }) {
                return (
                    <NRadio
                        checked={checkedId.value === rowData.id}
                        on-update:checked={() => {
                            checkedId.value = checkedId.value === rowData.id ? '' : rowData.id;
                            curItemdetail.value = rowData;
                        }}
                    />
                );
            },
        },
        {
            title: t('代理账号'),
            key: 'type',
            align: 'center',
        },
        {
            title: t('代理级别'),
            key: 'agentType',
            align: 'center',
            render(rowData: any) {
                return AGENTTYPE[rowData.agentType];
            },
        },
        {
            title: t('上级代理'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('下级代理数'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('团队会员数'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('佣金分成比'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('创建时间'),
            key: 'name',
            align: 'center',
        },
        {
            title: t('正常/锁定'),
            key: 'status',
            align: 'center',
            render(rowData) {
                return (
                    <NSwitch
                        value={rowData.status}
                        loading={rowData.loading}
                        onUpdateValue={async () => {
                            rowData.loading = true;
                            rowData.status = !rowData.status;

                            setTimeout(function () {
                                rowData.loading = false;
                            }, 1500);
                        }}
                    />
                );
            },
        },
        {
            title: t('操作'),
            key: 'name',
            align: 'center',
            render(rowData: any) {
                return (
                    <NSpace justify="center">
                        {rowData.agentType.toString() !== '3' ? (
                            <IconButton
                                text={t('佣金分成比')}
                                icon="ant-design:setting-outlined"
                                type="success"
                                onClick={() => setCommissionShareRatioHandle(rowData.agentType)}
                            />
                        ) : null}

                        {rowData.agentType.toString() !== '3' ? (
                            <IconButton
                                text={t('转移下级')}
                                icon="ant-design:merge-outlined"
                                type="info"
                                onClick={() => transferubordinateHandle(rowData.agentType)}
                            />
                        ) : null}

                        <IconButton text={t('删除')} icon="ant-design:delete-outlined" type="error" onClick={() => deletehandle(rowData)} />
                        <IconButton text={t('详情')} icon="ant-design:profile" type="warning" onClick={() => handleShowDetails(rowData)} />
                    </NSpace>
                );
            },
        },
    ];

    const tableData = ref([
        {
            id: 1,
            name: 'kk体育',
            agentType: 1,
            volume: '1000000',
            status: false,
        },
        {
            id: 2,
            name: 'kk体育',
            agentType: 2,
            volume: '1000000',
            status: true,
        },
        {
            id: 2,
            name: 'kk体育',
            agentType: 3,
            volume: '1000000',
            status: true,
        },
    ]);

    const agentTypeOptions = [
        { label: '全部', value: '0' },
        {
            label: '区域代',
            value: '2',
        },
        { label: '基层代', value: '3' },
    ];

    const agentStatusOptions = [
        { label: '全部', value: '0' },
        {
            label: '正常',
            value: '1',
        },
        { label: '锁定', value: '2' },
        { label: '删除', value: '3' },
    ];

    //重置密码
    const showReset = ref(false);
    const resetPasswordHandle = () => {
        if (curItemdetail.value.id) {
            showReset.value = true;
        } else {
            window.$message?.error(t('请选择要操作的数据'), { duration: 1000 });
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
                    await postbatchReset2FA({ params: [Number(checkedId.value)] });
                    getData();
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    //删除
    const deletehandle = (rowData: any) => {
        window.$dialog?.error({
            title: t('提示'),
            content: t('是否删除该代理?'),
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: () => {
                console.log(rowData.id);
            },
        });
    };

    //创建代理
    const createAgentShow = ref(false);
    const createAgentHandle = () => {
        createAgentShow.value = true;
    };

    //佣金分成比例设置
    const agentType = ref('');
    const commissionShareRatioShow = ref(false);
    const setCommissionShareRatioHandle = (type: string) => {
        agentType.value = type;
        commissionShareRatioShow.value = true;
    };

    //转移下级
    const transferubordinateShow = ref(false);
    const transferubordinateHandle = (type: string) => {
        agentType.value = type;
        transferubordinateShow.value = true;
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item :label="$t('代理账号')" path="agentAccount" label-placement="left" :show-feedback="false">
                <n-input v-model:value="params.agentAccount" :placeholder="$t('请输入代理账号')" />
            </n-form-item>
            <n-form-item :label="$t('含下级')" path="includingSubordinates" label-placement="left" :show-feedback="false">
                <n-checkbox v-model:checked="params.includingSubordinates"></n-checkbox>
            </n-form-item>
            <n-form-item :label="$t('代理类型')" path="agentType" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.agentType" :options="agentTypeOptions" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('代理状态')" path="agentStatus" label-placement="left" :show-feedback="false">
                <n-select v-model:value="params.agentStatus" :options="agentStatusOptions" class="w-160" />
            </n-form-item>
            <n-form-item :label="$t('创建时间')" label-placement="left" :show-feedback="false">
                <n-date-picker
                    v-model:value="range"
                    type="daterange"
                    :start-placeholder="$t('开始日期')"
                    :end-placeholder="$t('结束日期')"
                    @update:formatted-value="handleupdateRange" />
            </n-form-item>

            <n-form-item label-placement="left" :show-feedback="false">
                <n-space>
                    <n-button type="primary" :loading="searchLoading" @click="handleQuery">
                        <template #icon>
                            <TheIcon icon="ant-design:search-outlined" :size="16" />
                        </template>
                        {{ $t('查询') }}
                    </n-button>
                    <n-button type="warning" :loading="resetLoading" @click="handleReset">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="16" />
                        </template>
                        {{ $t('重置') }}
                    </n-button>
                    <n-button type="warning" :loading="resetLoading" @click="handleShowDetails">
                        <template #icon>
                            <TheIcon icon="ant-design:reload-outlined" :size="16" />
                        </template>
                        {{ $t('重置') }}
                    </n-button>
                </n-space>
            </n-form-item>
        </n-space>

        <n-space inline class="mb-10" justify="end">
            <n-button type="primary" @click="resetPasswordHandle">
                <template #icon>
                    <TheIcon icon="ant-design:setting-outlined" :size="16" />
                </template>
                重置密码
            </n-button>
            <n-button type="primary" @click="resetGoogleCodeHandle">
                <template #icon>
                    <TheIcon icon="ant-design:setting-outlined" :size="16" />
                </template>
                重置谷歌验证码
            </n-button>
            <n-button type="primary" @click="createAgentHandle">
                <template #icon>
                    <TheIcon icon="ant-design:plus-outlined" :size="16" />
                </template>
                创建代理
            </n-button>
        </n-space>

        <CustomdataTable
            v-model:checked-row-keys="rowKey"
            :columns="columns"
            :data="tableData"
            :loading="tableLoading"
            :pagination="pagination"></CustomdataTable>
    </CommonPage>
    <resetPassword v-model:show="showReset" @getData="getData" />
    <createAgent v-model:show="createAgentShow" />
    <commissionShareRatio v-model:show="commissionShareRatioShow" :agentType="agentType" />
    <transferSubordinate v-model:show="transferubordinateShow" :agentType="agentType" />
</template>

<style lang="scss" scoped></style>
