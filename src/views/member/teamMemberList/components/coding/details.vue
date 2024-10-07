<script setup lang="tsx">
    import { getBetAmountDeductionVo } from '@/api';
    import { useCustomModal, useList } from '@/hooks';
    import { getToday } from '@/utils';
    import { DataTableColumns, NButton } from 'naive-ui';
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
        id: 0,
        userId: 0,
        startTime: '',
        endTime: '',
    });

    const { dataList, tableLoading, pagination, getData, range, resetLoading, searchLoading, handleQuery, handleReset, handleupdateRange } = useList({
        params,
        rangeOptions: ['startTime', 'endTime'],
        isInit: false,
        queryMethod: getBetAmountDeductionVo,
    });

    const { t } = useI18n();

    const columns: DataTableColumns = [
        {
            title: t('order_number'),
            key: 'orderNo',
            align: 'center',
        },
        {
            title: t('Deduading_coding_volume'),
            key: 'deductionBetAmount',
            align: 'center',
        },

        {
            title: t('Code_before_deducting'),
            key: 'beforeDeductionBetAmount',
            align: 'center',
        },
        {
            title: t('remaining_betting'),
            key: 'remainingBetAmount',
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
    ];

    watch(
        () => props.show,
        o => {
            if (o) {
                params.value.userId = props.curItemdetail.userId;
                params.value.id = props.curItemdetail.id;
                getData();
            }
        },
    );

    //重置恢复初始化
    const _handleReset = () => {
        handleReset();
        range.value = [getToday().startTime, getToday().endTime];
        params.value.startTime = getToday().startDate;
        params.value.endTime = getToday().endDate;
        dateType.value = 1;
    };

    //更修日期查询
    const dateType = ref(1);
    const setDataTime = (timeData: any, timestampData: any, type: number) => {
        dateType.value = type;
        params.value.startTime = timeData[0];
        params.value.endTime = timeData[1];
        range.value = [];
        range.value[0] = timestampData[0];
        range.value[1] = timestampData[1];
        getData();
    };

    const _handleupdateRange = (val: any) => {
        dateType.value = 0;
        handleupdateRange(val);
    };

    //初始化默认今日
    onMounted(() => {
        range.value = [getToday().startTime, getToday().endTime];
    });
</script>
<template>
    <n-drawer v-model:show="showModal" width="80%" placement="right">
        <n-drawer-content :title="t('Coding_detail')" closable>
            <n-space inline class="mb-10">
                <n-form-item label-placement="left" :show-feedback="false">
                    <n-date-picker
                        v-model:value="range"
                        type="datetimerange"
                        :default-time="['00:00:00', '23:59:59']"
                        :start-placeholder="$t('start_date')"
                        :end-placeholder="$t('end_date')"
                        @update:formatted-value="_handleupdateRange" />
                </n-form-item>
                <n-button type="primary" @click="handleQuery" :loading="searchLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:search-outlined" :size="16" />
                    </template>
                    {{ $t('query') }}
                </n-button>
                <n-button @click="_handleReset" type="warning" :loading="resetLoading">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" :size="16" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
            </n-space>
            <n-space justify="space-between" class="mb-2">
                <CustomDate @setDataTime="setDataTime" :dataType="dateType" />
            </n-space>
            <CustomdataTable :loading="tableLoading" :columns="columns" :pagination="pagination" :data="dataList" class="h-[calc(100%-140px)]" />
        </n-drawer-content>
    </n-drawer>
</template>
