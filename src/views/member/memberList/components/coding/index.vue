<script setup lang="tsx">
    import { clearBettingrecordsrequired, queryCodeClearList } from '@/api';
    import { useCustomModal, useList } from '@/hooks';
    import { DataTableColumns, DataTableRowKey, DialogReactive, NButton } from 'naive-ui';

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

    const { dataList, tableLoading, pagination, getData } = useList({
        params,
        isInit: false,
        queryMethod: queryCodeClearList,
    });

    const { t } = useI18n();
    const AMOUNTTYPE = ref({
        1: t('充值送'),
        2: t('注册送'),
    });
    const columns: DataTableColumns = [
        {
            type: 'selection',
            disabled(row: any) {
                return row.remainingBetAmount.toString() === '0';
            },
        },

        {
            title: t('剩余需要打码量'),
            key: 'remainingBetAmount',
            align: 'center',
        },
        {
            title: t('已完成打码量'),
            key: 'remainingBetAmount',
            align: 'center',
        },
        {
            title: t('最少需要打码量'),
            key: 'requiredBetAmount',
            align: 'center',
        },
        {
            title: t('金额'),
            key: 'amount',
            align: 'center',
        },
        {
            title: t('金额类型'),
            key: 'amountType',
            align: 'center',
            render(row: any) {
                return (
                    <NButton text type={row.amountType === 1 ? 'success' : 'info'}>
                        {{ default: () => AMOUNTTYPE.value[row.amountType] }}
                    </NButton>
                );
            },
        },
        {
            title: t('打码倍率'),
            key: 'codingMultiplier',
            align: 'center',
        },
        {
            title: t('更新人'),
            key: 'updatedBy',
            align: 'center',
        },
        {
            title: t('更新时间'),
            key: 'updatedTime',
            align: 'center',
        },
    ];

    watch(
        () => props.show,
        o => {
            if (o) {
                params.value.userId = props.curItemdetail.userId;
                getData();
            }
        },
    );

    const codeClearIds = ref<DataTableRowKey[]>([]);
    const handleCheck = (rowKeys: DataTableRowKey[]) => {
        codeClearIds.value = rowKeys;
    };

    const clearHandle = async () => {
        const dialog = window.$dialog?.error({
            title: t('提示'),
            content: t('该操作将永久清空打码记录，是否继续') + '?',
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    await clearBettingrecordsrequired({ params: codeClearIds.value });
                    codeClearIds.value = [];
                    getData();
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                } finally {
                    dialog.loading = false;
                }
            },
        }) as DialogReactive;
    };
</script>
<template>
    <n-drawer v-model:show="showModal" width="80%" placement="right">
        <n-drawer-content closable>
            <template #header>
                <n-button type="info" :disabled="!codeClearIds.length" @click="clearHandle">
                    <template #icon>
                        <TheIcon icon="ant-design:clear-outlined" />
                    </template>
                    {{ $t('打码清理') }}
                </n-button>
            </template>
            <div class="mb-10">{{ $t('会员账号') }}: {{ props.curItemdetail.memberAccount }}</div>
            <CustomdataTable
                v-model:checked-row-keys="codeClearIds"
                :loading="tableLoading"
                :columns="columns"
                :row-key="(row: any) => row.id"
                :pagination="pagination"
                :data="dataList"
                @update:checked-row-keys="handleCheck"
                class="h-[calc(100%-50px)]" />
        </n-drawer-content>
    </n-drawer>
</template>
