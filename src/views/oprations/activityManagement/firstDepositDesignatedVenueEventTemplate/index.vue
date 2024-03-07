<script lang="ts" setup>
    import { basicConfig, contentConfig, ruleConfig, frontendConfig } from './components';
    import { gettemplateDetail, getGameVenueList } from '@/api';
    const { t } = useI18n();

    const tabs = [
        { name: 'basic', label: t('基础配置'), content: basicConfig },
        { name: 'rule', label: t('财务信息'), content: ruleConfig },
        { name: 'frontend', label: t('前端配置'), content: frontendConfig },
        { name: 'content', label: t('前端配置'), content: contentConfig },
    ];

    const _gettemplateDetail = async () => {
        const data = await gettemplateDetail(1);
        const gameVenueData = await getGameVenueList({ params: { pageNum: 1, pageSize: 20 } });
        console.log('data---', data, gameVenueData);
    };
    _gettemplateDetail();
</script>

<template>
    <n-space vertical class="mb-10">
        <n-space inline>
            <h1 class="text-20">{{ $t('活动模板：首存活动') }}</h1>
            <n-button class="mr-2" type="success">
                <template #icon>
                    <TheIcon icon="ant-design:check-circle-outlined" />
                </template>
                {{ $t('全部保存') }}
            </n-button>
        </n-space>
        <n-tabs type="line" animated>
            <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="tab.name" :tab="tab.label">
                <component :is="tab.content"></component>
            </n-tab-pane>
        </n-tabs>
    </n-space>
</template>
<style scoped>
    /* :deep(.n-tabs .n-tabs-tab-pad) {
        width: 100px;
    } */
</style>
