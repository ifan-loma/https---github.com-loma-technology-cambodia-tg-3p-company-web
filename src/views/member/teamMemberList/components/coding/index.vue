<script setup lang="tsx">
    import { clearBettingrecordsrequired, getPascalCaseTypeEnum, queryCodeClearList } from '@/api';
    import { useCustomModal, useList } from '@/hooks';
    import { DataTableColumns, DataTableRowKey, DialogReactive, NButton } from 'naive-ui';
    import { TheIcon } from '~/src/components/custom';
    import Details from './details.vue';

    const props = defineProps<{
        show: boolean;
        curItemdetail: any;
    }>();

    const emit = defineEmits<{
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }>();

    const { showModal } = useCustomModal(props, emit);

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        userId: '',
    });

    const { dataList, tableLoading, pagination, getData, curItemdetail } = useList({
        params,
        isInit: false,
        queryMethod: queryCodeClearList,
    });

    const { t } = useI18n();

    const SHOULDCLEAR = {
        0: t('Cleared'),
        1: t('Completed'),
        2: t('Unfinished'),
    };

    const SHOULDCLEARCOLOR = {
        0: 'primary',
        1: 'success',
        2: 'error',
    };

    const columns: DataTableColumns = [
        {
            type: 'selection',
            disabled(row: any) {
                return row.shouldClear.toString() === '0' || row.shouldClear.toString() === '1';
            },
        },

        {
            title: t('remaining_turnover_required'),
            key: 'remainingBetAmount',
            align: 'center',
        },
        {
            title: t('completed_turnover'),
            key: 'completeBetAmount',
            align: 'center',
        },
        {
            title: t('minimum_required'),
            key: 'requiredBetAmount',
            align: 'center',
        },
        {
            title: t('amount'),
            key: 'amount',
            align: 'center',
        },
        {
            title: t('amount_type'),
            key: 'amountType',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type="default">
                        {{ default: () => AMOUNTTYPE.value[row.amountType] }}
                    </NButton>
                );
            },
        },
        {
            title: t('turnover_multiplier_'),
            key: 'codingMultiplier',
            align: 'center',
        },
        {
            title: t('Whether_clear'),
            key: 'shouldClear',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={SHOULDCLEARCOLOR[row.shouldClear]}>
                        {{ default: () => SHOULDCLEAR[row.shouldClear] }}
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
        },
        {
            title: t('operation'),
            key: '',
            align: 'center',
            fixed: 'right',
            render(row) {
                return (
                    <NButton text type="primary" onClick={() => viewDetails(row)}>
                        {{ default: () => t('Coding_detail'), icon: () => <TheIcon icon="clarity:details-line"></TheIcon> }}
                    </NButton>
                );
            },
        },
    ];

    const detailShow = ref(false);
    const viewDetails = (row: any) => {
        detailShow.value = true;
        curItemdetail.value = row;
    };

    const AMOUNTTYPE = ref({});
    const getAmountType = async () => {
        AMOUNTTYPE.value = {};
        try {
            const { datas } = await getPascalCaseTypeEnum();
            datas.forEach((item: any) => {
                AMOUNTTYPE.value[item.code] = item.desc;
            });
        } catch (err) {}
    };

    watch(
        () => props.show,
        o => {
            if (o) {
                params.value.userId = props.curItemdetail.userId;
                getData();
                getAmountType();
            }
        },
    );

    const codeClearIds = ref<DataTableRowKey[]>([]);
    const handleCheck = (rowKeys: DataTableRowKey[]) => {
        codeClearIds.value = rowKeys;
    };

    const clearHandle = async () => {
        const dialog = window.$dialog?.error({
            title: t('tip'),
            content: t('this_operation_will_permanently_clear') + '?',
            positiveText: t('confirm_'),
            negativeText: t('cancel'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await clearBettingrecordsrequired({ params: codeClearIds.value });
                    codeClearIds.value = [];
                    getData();
                    emit('getData');
                    window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };
</script>
<template>
    <n-drawer v-model:show="showModal" width="80%" placement="right" :mask-closable="false">
        <n-drawer-content closable>
            <template #header>
                <n-button type="info" :disabled="!codeClearIds.length" @click="clearHandle">
                    <template #icon>
                        <TheIcon icon="ant-design:clear-outlined" />
                    </template>
                    {{ $t('betting_clearance') }}
                </n-button>
            </template>
            <div class="mb-10">{{ $t('member_account') }}: {{ props.curItemdetail.memberAccount }}</div>
            <CustomdataTable
                v-model:checked-row-keys="codeClearIds"
                :loading="tableLoading"
                :columns="columns"
                :row-key="(row: any) => row.id"
                :pagination="pagination"
                :data="dataList"
                @update:checked-row-keys="handleCheck"
                class="h-[calc(100%-50px)]" />
            <Details v-model:show="detailShow" :curItemdetail="curItemdetail" />
        </n-drawer-content>
    </n-drawer>
</template>
