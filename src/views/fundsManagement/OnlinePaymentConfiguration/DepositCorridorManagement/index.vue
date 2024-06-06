<script lang="tsx" setup>
    import { depositChannelList, editDepositChannelStatus, getSelectByCurrencyId, getSelectByProviderId, payerTypeList } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useCurrencySelectList, useList } from '@/hooks';
    import usePermission from '@/hooks/usePermission';
    import { NButton, NSpace, NSwitch, type DataTableColumns, type DialogReactive } from 'naive-ui';
    import { addEditModal } from './components';

    const { t } = useI18n();

    const { currencySelectList } = useCurrencySelectList();

    const { hasPermission } = usePermission();

    const params = ref<Request_API.depositChannelParams>({
        pageNum: 1,
        pageSize: 20,
        isEnabled: '', //是否启用 1是 0否
        channelCode: '', //通道编码
        channelName: '', //通道名称
        currencyId: '', //支持币种
        payerName: '', //支付厂商
        bizTypeCode: '', //支付类型(支付商所支持的业务类型)
    });

    const ISENABLED = [
        { value: '', label: t('全部') },
        { value: 1, label: t('启用') },
        { value: 0, label: t('禁用') },
    ];

    //支付类型下拉列表
    const bizTypeList = ref([]);

    const {
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        curItemdetail,
        handleQuery,
        handleReset,
        handleShowModal,
        getData,
    } = useList<Request_API.depositChannelParams, Request_API.PaymentType>({
        params,
        queryMethod: depositChannelList,
        rangeOptions: ['startTime', 'endTime'],
    });

    const handleStatus = (row: Request_API.PaymentType) => {
        if (!hasPermission('isEnabled')) {
            window.$notification?.warning({ title: t('您没有权限。'), duration: 1500 });
            return;
        }
        if (row.isEnabled) {
            const dialog = window.$dialog?.error({
                title: t('提示'),
                content: t('您确定要禁用吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await editDepositChannelStatus({ params: { id: row.id, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('提示'),
                content: t('您确定要启用吗') + '?',
                positiveText: t('确定'),
                negativeText: t('取消'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await editDepositChannelStatus({ params: { id: row.id, isEnabled: row.isEnabled.toString() === 'true' ? 0 : 1 } });
                        getData();
                        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const columns: DataTableColumns<Request_API.PaymentType> = [
        {
            title: t('排序'),
            key: 'orderSort',
            width: 80,
            align: 'center',
        },
        {
            title: t('货币类型'),
            key: 'currencyName',
            width: 140,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('支付厂商'),
            key: 'payerName',
            width: 160,
            align: 'center',
        },
        {
            title: t('存款类型'),
            key: 'bizName',
            align: 'center',
            width: 150,
        },
        {
            title: t('通道名称'),
            key: 'channelName',
            width: 200,
            align: 'center',
        },
        {
            title: t('单笔限额'),
            key: 'individualLimit',
            width: 160,
            align: 'center',
            render(row) {
                return row.singleMinAmount + ' - ' + row.singleMaxAmount;
            },
        },
        {
            title: t('备注信息'),
            key: 'remark',
            width: 160,
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('状态'),
            key: 'isEnabled',
            align: 'center',
            width: 140,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NSwitch value={!!row.isEnabled} onUpdateValue={() => handleStatus(row)}>
                            {{ checked: () => t('启用'), unchecked: () => t('禁用') }}
                        </NSwitch>
                    </NSpace>
                );
            },
        },
        {
            title: t('创建人'),
            key: 'createdBy',
            align: 'center',
            width: 140,
        },
        {
            title: t('创建时间'),
            key: 'createdTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('最后操作人'),
            key: 'updatedBy',
            align: 'center',
            width: 140,
        },

        {
            title: t('最后更新时间'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 80,
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('编辑')}
                            icon="ant-design:edit-outlined"
                            loading={row.loading}
                            type="primary"
                            onClick={() => {
                                edit(row);
                            }}
                            auth="edit"
                        />
                    </NSpace>
                );
            },
        },
    ];

    //查询支付类型下拉列表
    const queryBizType = async () => {
        const { datas } = await payerTypeList(1);
        bizTypeList.value = datas;
    };

    const payerSelectList = ref([]);
    const depositTypeSelectList = ref([]);

    const currencyUpdate = async (value: number) => {
        const { datas } = await getSelectByCurrencyId({
            params: {
                currencyId: value,
            },
        });
        payerSelectList.value = datas;
    };

    const payerUpdate = async (value: number) => {
        const { datas } = await getSelectByProviderId({
            params: {
                bizType: 1,
                id: value,
            },
        });
        depositTypeSelectList.value = datas;
    };

    const edit = async (row: any) => {
        row.loading = true;
        payerSelectList.value = [];
        depositTypeSelectList.value = [];
        await currencyUpdate(row.currencyId);
        await payerUpdate(row.providerId);
        row.loading = false;
        handleShowModal(row);
    };

    const add = () => {
        payerSelectList.value = [];
        depositTypeSelectList.value = [];
        handleShowModal();
    };

    onMounted(() => {
        queryBizType();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('状态')">
                <n-select class="w-140" v-model:value="params.isEnabled" :options="ISENABLED" />
            </n-form-item>
            <n-form-item :label="$t('通道名称')" label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.channelName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支持币种')">
                <n-select
                    class="w-150"
                    v-model:value="params.currencyId"
                    :options="[{ id: '', currencyName: t('全部') }, ...currencySelectList]"
                    label-field="currencyName"
                    value-field="id" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付厂商')">
                <CustomInput v-model:value="params.payerName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('支付类型')">
                <n-select
                    class="w-150"
                    v-model:value="params.bizTypeCode"
                    :options="[{ bizCode: '', bizName: t('全部') }, ...bizTypeList]"
                    label-field="bizName"
                    value-field="bizCode" />
            </n-form-item>
        </n-space>
        <n-space inline class="mb-10">
            <n-button class="mr-2" type="primary" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" :size="16" />
                </template>
                {{ $t('重置') }}
            </n-button>
            <n-button type="info" @click="add" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('新增') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal
            v-model:show="showModel"
            @getData="getData"
            :curItemdetail="curItemdetail"
            :currencySelectList="currencySelectList"
            :payerSelectList="payerSelectList"
            :depositTypeSelectList="depositTypeSelectList"
            @currencyUpdate="currencyUpdate"
            @payerUpdate="payerUpdate" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
