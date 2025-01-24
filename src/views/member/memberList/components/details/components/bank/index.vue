<script setup lang="tsx">
    import { queryBank, unBindBank } from '@/api';
    import { useList, useValidBankChannelSettings } from '@/hooks';
    import { DataTableColumns, DialogReactive, NAvatar, NButton } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';
    import bindBank from './binkBank.vue';

    const { t } = useI18n();
    const props = defineProps<{
        curItemdetail: any;
    }>();

    const params = ref({
        memberId: props.curItemdetail.memberId,
    });

    const { dataList, tableLoading, getData, showModel } = useList({
        params,
        queryMethod: queryBank,
    });

    const loading = ref(false);
    const { validBankChannelSettings } = useValidBankChannelSettings();

    const BINDSTATUS = {
        0: t('unbound'),
        1: t('bound'),
    };
    const columns: DataTableColumns = [
        {
            title: t('member_name_'),
            key: 'memberName',
            align: 'center',
        },
        {
            title: t('cardholder_name'),
            key: 'realName',
            align: 'center',
        },
        {
            title: t('bank_name'),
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
            title: t('bank_card_number'),
            key: 'bankAccount',
            align: 'center',
        },
        {
            title: t('status'),
            key: 'bindStatus',
            align: 'center',
            render(row: any) {
                return (
                    <div class="flex items-center justify-center">
                        <span class="mr-8">{{ default: () => BINDSTATUS[row.bindStatus] }}</span>
                        <NButton text type="info" onClick={() => unbind(row)}>
                            {{ default: () => t('unbind'), icon: () => <TheIcon icon="ant-design:disconnect-outlined" size={14} /> }}
                        </NButton>
                    </div>
                );
            },
        },
        {
            title: t('update_time'),
            key: 'lastUpdateTime',
            align: 'center',
        },
    ];

    const unbind = (row: any) => {
        const dialog = window.$dialog?.error({
            title: t('tip'),
            content: t('this_operation_will') + '?',
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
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
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    getData();
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };

    const bindBankHandle = () => {
        if (dataList.value.length > 0) {
            // eslint-disable-next-line vue/no-mutating-props
            props.curItemdetail.memberName = (dataList.value[0] as any).realName;
            // eslint-disable-next-line vue/no-mutating-props
            props.curItemdetail.realNameStatus = (dataList.value[0] as any).bindStatus;
        }
        showModel.value = true;
    };
</script>
<template>
    <CommonPage class="wh-full">
        <n-space vertical class="mb-15">
            <n-space inline>
                <n-button @click="bindBankHandle" type="primary" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ep:plus" />
                    </template>
                    {{ $t('New_bank_card') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
        <bindBank v-model:show="showModel" @getData="getData" :curItemdetail="curItemdetail" :validBankChannelSettings="validBankChannelSettings" />
    </CommonPage>
</template>
<style scoped lang="scss">
    :deep(.n-button__icon) {
        margin: 0 !important;
    }
</style>
