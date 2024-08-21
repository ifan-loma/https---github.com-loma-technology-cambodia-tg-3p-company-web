<script setup lang="tsx">
    import { queryBank, unBindBank } from '@/api';
    import { useList } from '@/hooks';
    import { DataTableColumns } from 'naive-ui';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        memberId: props.curItemdetail.memberId,
    });

    const { dataList, tableLoading, getData } = useList({
        params,
        queryMethod: queryBank,
    });

    const BINDSTATUS = {
        0: t('未绑定'),
        1: t('已绑定'),
    };
    const columns: DataTableColumns = [
        {
            title: t('会员名称'),
            key: 'memberName',
            align: 'center',
        },
        {
            title: t('持卡人姓名'),
            key: 'realName',
            align: 'center',
        },
        {
            title: t('银行名称'),
            key: 'bankName',
            align: 'center',
            render(row: any) {
                return (
                    <div class="flex items-center justify-center">
                        {row.bankLogo ? <NAvatar src={row.bankLogo} round class="w-24 h-24" /> : ''}
                        <span class="ml-4">{{ default: () => row.bankName }}</span>
                    </div>
                );
            },
        },
        {
            title: t('银行卡号'),
            key: 'bankAccount',
            align: 'center',
        },
        {
            title: t('状态'),
            key: 'bindStatus',
            align: 'center',
            render(row: any) {
                return (
                    <div class="flex items-center justify-center">
                        <span class="mr-8">{{ default: () => BINDSTATUS[row.bindStatus] }}</span>
                        <NButton text type="info" onClick={() => unbind(row)}>
                            {{ default: () => t('解绑'), icon: () => <TheIcon icon="ant-design:disconnect-outlined" size={14} /> }}
                        </NButton>
                    </div>
                );
            },
        },
        {
            title: t('更新时间'),
            key: 'lastUpdateTime',
            align: 'center',
        },
    ];

    const unbind = (row: any) => {
        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: t('该操作将解绑银行卡，是否继续') + '?',
            positiveText: t('确定'),
            negativeText: t('取消'),
            zIndex: 100000,
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await unBindBank({
                        params: {
                            memberId: row.memberId,
                            id: row.id,
                            bankType: 1,
                        },
                    });
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                    getData();
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };
</script>
<template>
    <CommonPage class="wh-full">
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
    </CommonPage>
</template>
<style scoped lang="scss">
    :deep(.n-button__icon) {
        margin: 0 !important;
    }
</style>
