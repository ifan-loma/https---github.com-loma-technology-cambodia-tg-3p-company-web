<script setup lang="ts">
    const { t } = useI18n();
    const timeData = ref<any[]>([]);
    const timestampData = ref<any[]>([]);

    import { getFirstThreeDay, getLastMonth, getLastWeek, getMonth, getToday, getWeek, getYesterday } from '@/utils';

    const props = defineProps<{
        dataType: number;
    }>();
    const $emit = defineEmits(['setDataTime']);
    const timeList = [
        {
            name: t('today'),
            type: 1,
        },
        {
            name: t('yesterday'),
            type: 2,
        },
        {
            name: t('The_first_three_days'),
            type: 3,
        },
        {
            name: t('this_week'),
            type: 4,
        },
        {
            name: t('last_week'),
            type: 5,
        },
        {
            name: t('this_month'),
            type: 6,
        },
        {
            name: t('last_month'),
            type: 7,
        },
    ];

    const getDataList = (type: number) => {
        if (props.dataType === type) return;
        if (type === 1) {
            timeData.value[0] = getToday().startDate;
            timeData.value[1] = getToday().endDate;
            timestampData.value[0] = getToday().startTime;
            timestampData.value[1] = getToday().endTime;
        } else if (type === 2) {
            timeData.value[0] = getYesterday().startDate;
            timeData.value[1] = getYesterday().endDate;
            timestampData.value[0] = getYesterday().startTime;
            timestampData.value[1] = getYesterday().endTime;
        } else if (type === 3) {
            timeData.value[0] = getFirstThreeDay().startDate;
            timeData.value[1] = getFirstThreeDay().endDate;
            timestampData.value[0] = getFirstThreeDay().startTime;
            timestampData.value[1] = getFirstThreeDay().endTime;
        } else if (type === 4) {
            timeData.value[0] = getWeek().startDate;
            timeData.value[1] = getWeek().endDate;
            timestampData.value[0] = getWeek().startTime;
            timestampData.value[1] = getWeek().endTime;
        } else if (type === 5) {
            timeData.value[0] = getLastWeek().startDate;
            timeData.value[1] = getLastWeek().endDate;
            timestampData.value[0] = getLastWeek().startTime;
            timestampData.value[1] = getLastWeek().endTime;
        } else if (type === 6) {
            timeData.value[0] = getMonth().startDate;
            timeData.value[1] = getMonth().endDate;
            timestampData.value[0] = getMonth().startTime;
            timestampData.value[1] = getMonth().endTime;
        } else if (type === 7) {
            timeData.value[0] = getLastMonth().startDate;
            timeData.value[1] = getLastMonth().endDate;
            timestampData.value[0] = getLastMonth().startTime;
            timestampData.value[1] = getLastMonth().endTime;
        }
        $emit('setDataTime', timeData.value, timestampData.value, type);
    };
</script>

<template>
    <n-space>
        <n-button-group>
            <n-button
                type="primary"
                :secondary="item.type !== dataType"
                @click="getDataList(item.type)"
                v-for="(item, index) in timeList"
                :key="index">
                <template #icon>
                    <TheIcon icon="ant-design:contacts-outlined" :size="16" />
                </template>
                {{ item.name }}
            </n-button>
        </n-button-group>
    </n-space>
</template>
