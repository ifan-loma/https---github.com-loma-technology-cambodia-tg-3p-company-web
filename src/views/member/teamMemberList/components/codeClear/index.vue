<script setup lang="tsx">
    import { queryMemberCodeWashRecordVo } from '@/api';
    import { useCustomModal, useList } from '@/hooks';
    import { DataTableColumns, DataTableRowKey } from 'naive-ui';

    const props = defineProps<{
        show: boolean;
        curItemdetail: any;
    }>();

    const emit = defineEmits<{
        (e: 'update:show', val: boolean): void;
    }>();

    const { showModal } = useCustomModal(props, emit);

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        userId: '',
    });

    const { dataList, tableLoading, pagination, getData, total } = useList({
        params,
        isInit: false,
        totalKey: 'total',
        queryMethod: queryMemberCodeWashRecordVo,
    });

    const { t } = useI18n();

    const columns: DataTableColumns = [
        {
            title: t('amount_of'),
            key: 'receivedCodeWashAmount',
            align: 'center',
        },
        {
            title: t('remaining_turnover'),
            key: 'remainingCodeWashAmount',
            align: 'center',
        },
        {
            title: t('receiving_time'),
            key: 'claimTime',
            align: 'center',
        },
    ];

    const interval = ref<any>(null);
    watch(
        () => props.show,
        o => {
            if (o) {
                params.value.userId = props.curItemdetail.memberId;
                getData();
                interval.value = setInterval(function () {
                    getData();
                }, 3000);
            } else {
                clearInterval(interval.value);
            }
        },
    );

    const codeClearIds = ref<DataTableRowKey[]>([]);
    const handleCheck = (rowKeys: DataTableRowKey[]) => {
        codeClearIds.value = rowKeys;
    };
</script>
<template>
    <n-drawer v-model:show="showModal" width="80%" placement="right">
        <n-drawer-content :title="$t('turnover_details')" closable>
            <div class="mb-10">{{ $t('member_account_') }}: {{ props.curItemdetail.memberAccount }}</div>
            <n-space v-if="total" class="mb-15">
                <n-card hoverable class="w-240 text-red">
                    <n-statistic :label="t('wash_code_received')" tabular-nums :value="total.receivedCodeWashAmount">
                        <template #prefix>
                            <TheIcon icon="game-icons:brass-eye" />
                        </template>
                    </n-statistic>
                </n-card>
                <n-card hoverable class="w-240">
                    <n-statistic :label="t('wash_code_available')" tabular-nums :value="total.remainingCodeWashAmount">
                        <template #prefix>
                            <TheIcon icon="game-icons:fish-monster" />
                        </template>
                    </n-statistic>
                </n-card>
                <n-card hoverable class="w-240">
                    <n-statistic :label="t('total_code_amount')" tabular-nums :value="total.totalCodeWashAmount">
                        <template #prefix>
                            <TheIcon icon="game-icons:eyepatch" />
                        </template>
                    </n-statistic>
                </n-card>
            </n-space>

            <CustomdataTable
                v-model:checked-row-keys="codeClearIds"
                :loading="tableLoading"
                :columns="columns"
                :row-key="(row: any) => row.id"
                :pagination="pagination"
                :data="dataList"
                @update:checked-row-keys="handleCheck"
                class="h-[calc(100%-180px)]" />
        </n-drawer-content>
    </n-drawer>
</template>

<style scoped lang="scss">
    :deep(.n-statistic-value__content) {
        color: #c71313 !important;
        font-weight: bold;
    }
</style>
