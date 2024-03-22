<!-- <script lang="ts" setup>
    import { basicConfig, contentConfig, ruleConfig, frontendConfig } from './components';
    const { t } = useI18n();

    const tabs = [
        { name: 'basic', label: t('基础配置'), content: basicConfig },
        { name: 'rule', label: t('财务信息'), content: ruleConfig },
        { name: 'frontend', label: t('前端配置'), content: frontendConfig },
        { name: 'content', label: t('前端配置'), content: contentConfig },
    ];
</script>

<template>
    <n-space vertical class="mb-10">
        <n-space inline>
            <h1 class="text-20">{{ $t('活动模板：比赛活动') }}</h1>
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
</style> -->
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
            activeType: 4,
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
            hotWheelRule: {
                awardCos: {},
                loginCnt: 0,
                costAmount: 0,
                freeLotteryRatio: 0,
            },
        },
        frontend: { appMainPic: '', appListPic: '', pcMainPic: '', pcListPic: '' },
        content: { activeDetails: null },
    });
    watchEffect(() => {
        if (id.value) {
            (async () => {
                const { datas } = await getactiveDetail(id.value);
                for (const tabKey in tabData.value) {
                    if (tabKey === 'rule') {
                        tabData.value[tabKey].hotWheelRule = cloneDeep(datas['hotWheelRule']);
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
        window.$notification?.success({ title: t('操作成功'), duration: 1000 });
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
<style scoped></style>
