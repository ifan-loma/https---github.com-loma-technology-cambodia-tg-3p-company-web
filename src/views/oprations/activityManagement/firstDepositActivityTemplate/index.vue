<script lang="ts" setup>
    import { basicConfig, contentConfig, ruleConfig, frontendConfig } from './components';
    import { saveTemplate, getactiveDetail } from '@/api';
    import { cloneDeep } from 'lodash-es';
    import { useGameVenueList } from '@/hooks';

    const { gameVenueList } = useGameVenueList();
    const { t } = useI18n();
    const router = useRoute();
    const id = ref(router.query.id ? parseInt(router.query.id as string) : '');

    const tabData = ref({
        basic: {
            id: null,
            activeType: 1,
            activityName: '',
            mainTitleCn: '',
            detailUrl: '',
            target: 0,
            periodType: 0,
            activityTimeStart: '',
            activityTimeEnd: '',
            showDatetimeStart: '',
            showDatetimeEnd: '',
            status: 1,
        },
        rule: {
            activeTemplateRule: {
                activeVenues: [],
                incentives: [
                    { vipLevel: 1, ratio: 1, magnification: 1, amount: 1000, entryFee: 10 },
                    { vipLevel: 2, ratio: 2, magnification: 2, amount: 2000, entryFee: 20 },
                    { vipLevel: 3, ratio: 3, magnification: 3, amount: 3000, entryFee: 30 },
                ],
                incentiveMethods: 0,
                vipLevel: 1,
            },
        },
        frontend: { appMainPic: '', appListPic: '', pcMainPic: '', pcListPic: '' },
        content: { activeDetails: null },
    });

    // watch(
    //     id,
    //     async n => {
    //         if (n) {
    //             const { datas } = await getactiveDetail(n);
    //             for (const tabKey in tabData.value) {
    //                 if (tabKey === 'rule') {
    //                     tabData.value[tabKey].activeTemplateRule = datas['activeTemplateRuleVo'];
    //                     continue;
    //                 }
    //                 for (const subKey in tabData.value[tabKey]) {
    //                     if (datas.hasOwnProperty(subKey)) {
    //                         tabData.value[tabKey][subKey] = datas[subKey];
    //                     } else {
    //                         tabData.value[tabKey][subKey] = '';
    //                     }
    //                 }
    //             }

    //             console.log('tabData', tabData.value);
    //         }
    //     },
    //     { immediate: true },
    // );
    watchEffect(() => {
        if (id.value) {
            (async () => {
                const { datas } = await getactiveDetail(id.value);
                for (const tabKey in tabData.value) {
                    if (tabKey === 'rule') {
                        tabData.value[tabKey].activeTemplateRule = cloneDeep(datas['activeTemplateRule']);
                        continue;
                    }
                    for (const subKey in tabData.value[tabKey]) {
                        if (datas.hasOwnProperty(subKey)) {
                            tabData.value[tabKey][subKey] = cloneDeep(datas[subKey]);
                        } else {
                            tabData.value[tabKey][subKey] = '';
                        }
                    }
                }

                console.log('tabData', tabData.value);
            })();
        }
    });
    const tabs = [
        { name: 'basic', label: t('基础配置'), content: basicConfig },
        { name: 'rule', label: t('财务信息'), content: ruleConfig },
        { name: 'frontend', label: t('前端配置'), content: frontendConfig },
        { name: 'content', label: t('前端配置'), content: contentConfig },
    ];

    const updateData = (data, tabName) => {
        tabData.value[tabName] = data;
    };

    const saveAll = async () => {
        const allData = Object.values(tabData.value).reduce((acc, tab) => {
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
                <component :is="tab.content" :curItemdetail="tabData[tab.name]" @update:data="updateData" :gameVenueList="gameVenueList"></component>
            </n-tab-pane>
        </n-tabs>
    </n-space>
</template>
<style scoped></style>
