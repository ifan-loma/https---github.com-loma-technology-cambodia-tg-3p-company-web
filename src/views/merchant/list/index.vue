<script lang="tsx" setup>
    import {
        deleteMerchant,
        getSmsChannelConfigConfigDetail,
        getfindAllMerchant,
        getfindMerchantCompleteData,
        getfindSmsChannelList,
        getrolesDropDownBox,
        putMerchantupdateStatus,
        queryAllActivityList,
        queryPayerConfig,
        resetPassword,
        updateIpWhiteSwitch,
    } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useCurrencyList, useList, useMerchantsList, usePayerList, usePermission } from '@/hooks';
    import { renderIcon } from '@/utils';
    import payerConfigModel from '@/views/payer/list/component/payerConfig/index.vue';
    import { NAvatar, NButton, NDropdown, NSpace, NSwitch, NTag, type DataTableColumns, type DialogReactive } from 'naive-ui';
    import { SmsConfigModel, detailsModal, editModal, subMerchantList, userInfo } from './components';

    const { t } = useI18n();
    defineOptions({
        name: 'merchartList',
    });
    const { hasPermission } = usePermission();
    const { merchantList, setMerchantsList } = useMerchantsList();
    const { payerList } = usePayerList();
    const { currencyList } = useCurrencyList();
    const status = [
        { value: '', label: t('all') },
        { value: 1, label: t('enable') },
        { value: 0, label: t('disable') },
    ];

    const params = ref<any>({
        pageNum: 1,
        pageSize: 20,
        creationTimeFrom: '',
        creationTimeTo: '',
        isEnabled: '', //商户状态(1:开启,0:禁用)
        merchantName: '', //商户名称
        merchantCode: '', //商户编码 Merchant code
    });

    const showDetailsModel = ref(false);
    const showInfoModal = ref(false);
    const showSubMerchantList = ref(false);
    const addInfoRes = ref<any>();
    const roleList = ref<any[]>([]);

    const {
        range,
        curItemdetail,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        pagination,
        handleQuery,
        handleReset,
        getData,
        handleupdateRange,
        handleMap,
    } = useList<Request_API.merchantListParams, Request_API.merchantListRes | Request_API.MerchantCompleteDataRes>({
        params,
        queryMethod: getfindAllMerchant,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteMerchant,
                text: t('delete_merchant') + '?',
                successText: t('operation_successful'),
            },
        ],
    });

    const columns: DataTableColumns<Request_API.merchantListRes> = [
        {
            title: t('Sub_merchant_name'),
            key: 'merchantName',
            align: 'center',
            width: 150,
            fixed: 'left',
        },
        {
            title: t('merchant_code_'),
            key: 'merchantCode',
            align: 'center',
            width: 150,
        },
        {
            title: t('merchant_initial'),
            key: 'merchantAccount',
            align: 'center',
            width: 150,
        },
        {
            title: t('subordinate_merchant'),
            key: 'downMerchantNumber',
            align: 'center',
            width: 120,
            render(row) {
                return (
                    <n-button
                        text
                        type="info"
                        ghost
                        size="small"
                        class={row.downMerchantNumber ? 'underline' : ''}
                        onClick={() => handleShowSubMerchant(row)}
                        disabled={!row.downMerchantNumber}>
                        {row.downMerchantNumber}
                    </n-button>
                );
            },
        },
        {
            title: t('total_number_of'),
            key: 'numberMembers',
            align: 'center',
            width: 120,
        },
        {
            title: t('number_of_direct_members'),
            key: 'directNumberMembers',
            align: 'center',
            width: 120,
        },
        {
            title: t('total_number'),
            key: 'agentMembers',
            align: 'center',
            width: 120,
        },
        {
            title: t('number_of_direct'),
            key: 'directAgentMembers',
            align: 'center',
            width: 120,
        },
        {
            title: t('merchant_role'),
            key: 'merchantAccount',
            align: 'center',
            minWidth: 180,
            render(row) {
                return row.roleName ? (
                    <NTag size="small" round type="warning" class="mr-6 mb-6">
                        {row.roleName}
                    </NTag>
                ) : (
                    '-'
                );
            },
        },
        {
            title: t('supported_languages'),
            key: 'languageList',
            align: 'center',
            resizable: true,
            width: 160,
            ellipsis: {
                tooltip: {
                    width: 160,
                },
            },
            render(row) {
                return row.languageList
                    ?.filter((item: any) => item.languageName)
                    .map((item, index) => (
                        <span key={item.languageCode} class="mr-4 text-12">
                            {item.languageName}
                            {index !== row.languageList.length - 1 ? ',' : ''}
                        </span>
                    ));
            },
        },
        {
            title: t('sms_channel'),
            key: 'smsChannels',
            align: 'center',
            width: 160,
            render(row: any) {
                return row.smsChannels && row.smsChannels.length ? (
                    <NButton type="primary" size="small" loading={row.loading2} dashed onClick={() => smsConfig(row)}>
                        {{ default: () => t('go_to') }}
                    </NButton>
                ) : (
                    t('no_data')
                );
            },
        },
        {
            title: t('payment_channel'),
            key: 'providerIds',
            align: 'center',
            width: 160,
            render(row: any) {
                return row.providerIds && row.providerIds.length ? (
                    <NButton v-auth="merchantList:config" type="primary" size="small" loading={row.loading3} dashed onClick={() => payerConfig(row)}>
                        {{ default: () => t('go_to') }}
                    </NButton>
                ) : (
                    t('none')
                );
            },
        },
        {
            title: t('currency'),
            key: 'currency',
            align: 'center',
            width: 100,
            render(row: any) {
                const item = currencyList.value.filter((item: any) => item.currencyId === row.currencyId)[0];
                return item ? (
                    <NButton text>
                        {{ default: () => item.currencyName, icon: () => <NAvatar src={item.currencyIcon} size={16} round></NAvatar> }}
                    </NButton>
                ) : (
                    '--'
                );
            },
        },
        {
            title: t('merchant_status'),
            key: 'isEnabled',
            align: 'center',
            width: 120,
            render(row) {
                return hasPermission('merchantList:merchantStatus') ? (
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
            title: t('ip_whitelist'),
            key: 'isEnabled',
            align: 'center',
            width: 120,
            render(row) {
                return hasPermission('merchantList:ipWhite') ? (
                    <NSwitch value={row.ipSwitch} onUpdateValue={() => handleMerchantIpSwitch(row)}>
                        {{ checked: () => t('open'), unchecked: () => t('disable') }}
                    </NSwitch>
                ) : (
                    <NButton text color={row.ipSwitch ? '#18A058' : '#d03050'}>
                        {{ default: () => (row.ipSwitch ? t('open') : t('disable')) }}
                    </NButton>
                );
            },
        },
        {
            title: t('creator'),
            key: 'createdBy',
            align: 'center',
            width: 120,
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 200,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton text type="primary" loading={row.loading} onClick={() => handleShowModal(row)} v-auth="merchantList:edit">
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit"></TheIcon> }}
                        </NButton>
                        <NButton
                            text
                            type="error"
                            onClick={() => handleMap.delete({ params: { id: row.id, isEnabled: 2, merchantCode: row.merchantCode } })}
                            v-auth="merchantList:delete">
                            {{ default: () => t('delete'), icon: () => <TheIcon icon="ep:delete"></TheIcon> }}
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
            key: 'password',
            icon: renderIcon('fluent:password-reset-48-regular'),
        },
        {
            label: t('check_details'),
            key: 'details',
            icon: renderIcon('ant-design:profile'),
        },
    ];

    const handleSelect = (key: string | number, item?: any) => {
        if (key === 'password') {
            resetPasswword(item);
        } else if (key === 'details') {
            handleShowDetailsModal(item);
        }
    };

    const handleShowModal = async (row?: Request_API.merchantListRes) => {
        if (row) {
            row.loading = true;
            try {
                const { datas } = await getfindMerchantCompleteData(row.id);
                curItemdetail.value = datas;
            } finally {
                row.loading = false;
            }
        } else {
            curItemdetail.value = {};
        }
        showModel.value = true;
    };

    const dialog = ref<any>();
    //重置密码
    const resetPasswword = (row: any) => {
        dialog.value = window.$dialog?.error({
            title: t('tip'),
            content: t('reset_password_merchant'),
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            maskClosable: false,
            onPositiveClick: async () => {
                dialog.value.loading = true;
                try {
                    const { datas } = await resetPassword({ params: { id: row.merchantAccountId } });
                    addInfoRes.value = {
                        merchantName: row.merchantName,
                        merchantAccount: row.merchantAccount,
                        currency: currencyList.value.find((i: any) => i.currencyId === row.currencyId)?.currencyName,
                        merchantCode: row.merchantCode,
                        password: datas.merchantPassword,
                        merchantBackendDomain: datas.merchantBackendDomain,
                    };
                    showInfoModal.value = true;
                } finally {
                    dialog.value.loading = false;
                }
            },
        });
    };

    const handleShowInfoModal = (datas: any) => {
        showInfoModal.value = true;
        datas.adminLink = 'www.google.com';
        addInfoRes.value = datas;
    };

    const handleShowDetailsModal = async (row?: Request_API.merchantListRes) => {
        if (row) {
            row.datailsLoading = true;
            try {
                const { datas } = await getfindMerchantCompleteData(row.id);
                curItemdetail.value = datas;
                showDetailsModel.value = true;
            } finally {
                row.datailsLoading = false;
            }
        }
    };

    //商户状态编辑
    const handleStatus = (row: Request_API.merchantListRes) => {
        const text = row.isEnabled ? t('are_you_sure_you_want_to_disable') + '?' : t('are_you_sure_you_want_to_enable') + '?';

        const type = row.isEnabled ? 'error' : 'success';

        const dialog = window.$dialog?.create({
            type,
            title: t('tip'),
            content: text,
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await putMerchantupdateStatus({ params: { merchantId: row.id, isEnabled: Boolean(!row.isEnabled) ? 1 : 0 } });
                    row.isEnabled = Boolean(!row.isEnabled);
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                    row.loading = false;
                }
            },
        }) as DialogReactive;
    };

    //商户白名单开关
    const handleMerchantIpSwitch = (row: any) => {
        const text = row.ipSwitch ? t('are_you_sure_you_want_to_disable_the') + '?' : t('are_you_sure_you_want_to_enable_the') + '?';

        const type = row.ipSwitch ? 'error' : 'success';

        const dialog = window.$dialog?.create({
            type,
            title: t('tip'),
            content: text,
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await updateIpWhiteSwitch({ params: { allId: row.merchantId, ipSwitch: !row.ipSwitch } });
                    row.ipSwitch = !row.ipSwitch;
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                    row.loading = false;
                }
            },
        }) as DialogReactive;
    };

    const _getrolesDropDownBox = async () => {
        const { datas } = await getrolesDropDownBox({ params: { idType: 1 } });
        roleList.value = datas;
    };

    const handleShowSubMerchant = async (row: Request_API.merchantListRes) => {
        if (row.downMerchantNumber) {
            showSubMerchantList.value = true;
            curItemdetail.value = row;
        }
    };

    //获取短信通道列表
    const smsChannelList = ref<any[]>([]);
    const getSmsChannelList = async () => {
        try {
            const { datas } = await getfindSmsChannelList();
            smsChannelList.value = datas as any;
        } catch (err) {
            console.log(err);
        }
    };

    //短信通道配置
    const smsShow = ref(false);
    const smsDataList = ref<any[]>([]);
    const smsConfig = (row: any) => {
        smsDataList.value = [];
        smsDataList.value = smsChannelList.value && smsChannelList.value.filter(item => row.smsChannels.includes(item.smsChannelId));
        smsDataList.value.forEach(async (item: any, index: number) => {
            try {
                row.loading2 = true;
                const { datas } = await getSmsChannelConfigConfigDetail({
                    params: {
                        merchantId: row.merchantId,
                        smsChannelId: item.smsChannelId,
                    },
                });
                smsDataList.value[index].config = datas;
                smsDataList.value[index].merchantId = row.merchantId;
                smsDataList.value[index].loading = row.loading;
                smsShow.value = true;
            } finally {
                row.loading2 = false;
            }
        });
    };

    //支付商配置
    const payerShow = ref(false);
    const payerDataList = ref<any[]>([]);
    const payerConfig = (row: any) => {
        payerDataList.value = [];
        payerDataList.value = payerList.value && payerList.value.filter(item => row.providerIds.includes(item.id));
        row.providerIds &&
            row.providerIds.forEach(async (item: any, index: number) => {
                try {
                    row.loading3 = true;
                    const { datas } = await queryPayerConfig({
                        params: {
                            merchantId: row.merchantId,
                            providerId: item,
                        },
                    });

                    payerDataList.value[index].config = datas;
                    payerDataList.value[index].merchantId = row.merchantId;
                    payerDataList.value[index].loading = row.loading;

                    payerShow.value = true;
                } catch (err) {
                    console.error(err);
                } finally {
                    row.loading3 = false;
                }
            });
    };

    const activityList = ref<any[]>([]);
    const getAllActivityList = async () => {
        try {
            const { datas } = await queryAllActivityList();
            activityList.value = datas;
        } catch (err) {
            console.error(err);
        }
    };

    _getrolesDropDownBox();
    getSmsChannelList();
    getAllActivityList();
</script>

<template>
    <CommonPage>
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('merchant_name')">
                <n-input v-model:value="params.merchantName" :placeholder="$t('merchant_name')" clearable class="!w-160"></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('merchant_code_')">
                <n-input v-model:value="params.merchantCode" :placeholder="$t('merchant_code_')" clearable class="!w-160"></n-input>
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false" :label="$t('merchant_status')">
                <n-select class="w-150" v-model:value="params.isEnabled" :options="status" />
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
            <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'merchantList:query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'merchantList:reset'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="primary" @click="handleShowModal()" v-auth="'merchantList:add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('Add_Sub_merchant') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList"></CustomdataTable>
        <editModal
            v-model:show="showModel"
            :curItemdetail="curItemdetail"
            @getData="getData"
            :currencyList="currencyList"
            :roleList="roleList"
            :payerList="payerList"
            :smsChannelList="smsChannelList"
            :activityList="activityList"
            @showInfo="handleShowInfoModal"
            @setMerchantsList="setMerchantsList" />
        <detailsModal
            @showInfo="handleShowInfoModal"
            :payerList="payerList"
            v-model:show="showDetailsModel"
            :curItemdetail="curItemdetail"
            :roleList="roleList"
            :currencyList="currencyList"
            :smsChannelList="smsChannelList" />
        <userInfo v-model:show="showInfoModal" :addInfoRes="addInfoRes" />
        <subMerchantList
            v-model:show="showSubMerchantList"
            :parent="(curItemdetail as Request_API.merchantListRes)"
            :currencyList="currencyList"
            :roleList="roleList"
            :merchantList="merchantList" />
        <SmsConfigModel v-model:show="smsShow" :dataList="smsDataList" />
        <payerConfigModel v-model:show="payerShow" :dataList="payerDataList" />
    </CommonPage>
</template>

<style lang="scss" scoped></style>
