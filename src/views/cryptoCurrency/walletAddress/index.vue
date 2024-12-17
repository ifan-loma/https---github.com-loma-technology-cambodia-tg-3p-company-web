<script lang="tsx" setup>
    import { deleteVirtualCoinWallet, getVirtualCoinList, getVirtualCoinWalletList } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { useList } from '@/hooks';
    import { NAvatar, NButton, NSpace } from 'naive-ui';
    import { addEditModal } from './components';

    defineOptions({
        name: 'walletAddress',
    });

    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
    });

    const { showModel, dataList, tableLoading, pagination, curItemdetail, handleMap, handleShowModal, getData } = useList({
        params,
        queryMethod: getVirtualCoinWalletList,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteVirtualCoinWallet,
                text: t('delete_tips'),
                successText: t('operation_successful'),
            },
        ],
    });

    const ISENABLED = ref({
        0: t('disable'),
        1: t('enable'),
    });
    const columns = [
        {
            title: t('Virtual_currency_name'),
            key: 'coinName',
            align: 'center',
        },
        {
            title: t('icon'),
            key: 'virtualCoinIcon',
            align: 'center',
            render(row: any) {
                return <NAvatar src={row.virtualCoinIcon} round class="bg-#ffffff" />;
            },
        },
        {
            title: t('status'),
            key: 'isEnabled',
            align: 'center',
            render(row: any) {
                return (
                    <NButton secondary size="small" round type={row.isEnabled.toString() === '0' ? 'error' : 'success'}>
                        {{ default: () => ISENABLED.value[row.isEnabled] }}
                    </NButton>
                );
            },
        },
        {
            title: t('Wallet_address'),
            key: 'walletAddress',
            align: 'center',
            width: '340',
        },
        {
            title: t('Virtual_currency_protocol'),
            key: 'protocols',
            align: 'center',
        },
        {
            title: t('Single_withdrawal_amount_range'),
            key: '',
            align: 'center',
            width: 200,
            render(row: any) {
                return (
                    row.singleMinPayout?.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') +
                    ' - ' +
                    row.singleMaxPayout?.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')
                );
            },
        },
        {
            title: t('Single_payment_amount_range'),
            key: '',
            align: 'center',
            width: 200,
            render(row: any) {
                return (
                    row.singleMinReceive?.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,') +
                    ' - ' +
                    row.singleMaxReceive?.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')
                );
            },
        },
        {
            title: t('remark'),
            key: 'remarks',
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
        },
        {
            title: t('creator'),
            key: 'createdBy',
            align: 'center',
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <NButton text type="primary" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit"></TheIcon> }}
                        </NButton>
                        <NButton text type="error" onClick={() => handleMap.delete(row.id)}>
                            {{ default: () => t('delete'), icon: () => <TheIcon icon="ep:delete"></TheIcon> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    const virtualCoinList = ref<any[]>([]);
    const getCoinList = async () => {
        try {
            const { datas } = await getVirtualCoinList({
                params: {
                    pageNum: 1,
                    pageSize: 1000,
                },
            });
            virtualCoinList.value = datas.data;
        } catch (err) {}
    };
    onMounted(() => {
        getCoinList();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-button type="primary" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                </template>
                {{ $t('New_wallet') }}
            </n-button>
        </n-space>
        <CustomdataTable :pagination="pagination" :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" @getData="getData" :virtualCoinList="virtualCoinList" :curItemdetail="curItemdetail" />
    </CommonPage>
</template>
