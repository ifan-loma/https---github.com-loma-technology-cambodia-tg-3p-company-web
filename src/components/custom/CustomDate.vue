<script setup lang="ts">
    const { t } = useI18n();
    const dataType = ref(1);
    const timeList = [
        {
            name: t('今日'),
            type: 1,
        },
        {
            name: t('昨日'),
            type: 2,
        },
        {
            name: t('前三天'),
            type: 3,
        },
        {
            name: t('本周'),
            type: 4,
        },
        {
            name: t('上周'),
            type: 5,
        },
        {
            name: t('本月'),
            type: 6,
        },
        {
            name: t('上月'),
            type: 7,
        },
    ];

    const getDataList = (type: number) => {
        dataType.value = type;
    };
</script>

<template>
    <n-space>
        <n-button type="info" :secondary="item.type !== dataType" @click="getDataList(item.type)" v-for="(item, index) in timeList" :key="index">
            <template #icon>
                <TheIcon icon="ant-design:contacts-outlined" :size="16" />
            </template>
            {{ item.name }}
        </n-button>
    </n-space>
</template>
