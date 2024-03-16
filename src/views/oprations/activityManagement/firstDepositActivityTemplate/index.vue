<script lang="ts" setup>
    import { basicConfig, contentConfig, ruleConfig, frontendConfig } from './components';
    import { postquerygameVenuDropDown, saveTemplate } from '@/api';
    const { t } = useI18n();
    const tabData = {
        basic: {
            activeTemplateType: 1,
            activityName: '',
            mainTitleCn: '',
            detailUrl: '',
            targetType: 0,
            periodType: 0,
            // activityTimeStart: '2024-03-08 23:59:59',
            // activityTimeEnd: '',
            // showDatetimeStart: '2024-04-08 00:00:00',
            // showDatetimeEnd: '',
            activityTimeStart: '',
            activityTimeEnd: '',
            showDatetimeStart: '',
            showDatetimeEnd: '',
        },
        rule: {
            activeVenues: [
                {
                    activityPlatformId: 1,
                    platformName: 'vip01',
                },
            ],
            incentives: [
                { vipLevel: 1, ratio: 1, magnification: 1, amount: 222222 },
                { vipLevel: 2, ratio: 1, magnification: 1, amount: 222222 },
                { vipLevel: 3, ratio: 1, magnification: 1, amount: 222222 },
                { vipLevel: 4, ratio: 1, magnification: 1, amount: 222222 },
                { vipLevel: 5, ratio: 1, magnification: 1, amount: 222222 },
            ],
            incentiveMethods: 0,
            vipLevelId: 1,
            vipLevel: 'name',
            activeDetails: [{ language: 'zh', details: 'textt' }],
        },
        frontend: {},
        content: {},
    };
    const tabs = [
        { name: 'basic', label: t('基础配置'), content: basicConfig },
        { name: 'rule', label: t('财务信息'), content: ruleConfig },
        // { name: 'frontend', label: t('前端配置'), content: frontendConfig },
        // { name: 'content', label: t('前端配置'), content: contentConfig },
    ];

    const updateData = (data, tabName) => {
        console.log('55555555555', data, tabName);
        tabData[tabName] = data;
    };

    const saveAll = async () => {
        const allData = Object.values(tabData).reduce((acc, tab) => {
            return { ...acc, ...tab };
        }, {});
        await saveTemplate({ params: allData });
    };
</script>

<template>
    <n-space vertical class="mb-10">
        <n-space inline>
            <h1 class="text-20">{{ $t('活动模板：首存活动') }}</h1>
            <n-button class="mr-2" type="success" @click="saveAll">
                <template #icon>
                    <TheIcon icon="ant-design:check-circle-outlined" />
                </template>
                {{ $t('全部保存') }}
            </n-button>
        </n-space>
        <n-tabs type="line" animated>
            <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="tab.name" :tab="tab.label" class="mb-80">
                <component :is="tab.content" :curItemdetail="tabData[tab.name]" @update:data="updateData"></component>
            </n-tab-pane>
        </n-tabs>
    </n-space>
</template>
<style scoped>
    /* :deep(.n-tabs .n-tabs-tab-pad) {
        width: 100px;
    } */
</style>
