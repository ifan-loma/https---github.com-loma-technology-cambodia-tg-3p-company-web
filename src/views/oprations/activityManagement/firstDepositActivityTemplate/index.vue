<script lang="ts" setup>
    import { basicConfig, contentConfig, ruleConfig, frontendConfig } from './components';
    import { saveTemplate, getactiveDetail } from '@/api';
    import { cloneDeep } from 'lodash-es';
    import { useGameVenueList, useLoading } from '@/hooks';

    const { gameVenueList } = useGameVenueList();
    const { loading, setLoading } = useLoading();
    const { t } = useI18n();
    const router = useRoute();
    const id = ref(router.query.id || '');
    const activeIndex = ref(0);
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
                    { vipLevel: 1, ratio: 10, magnification: 1, amount: 1000, entryFee: 10 },
                    { vipLevel: 2, ratio: 20, magnification: 2, amount: 2000, entryFee: 20 },
                    { vipLevel: 3, ratio: 30, magnification: 3, amount: 3000, entryFee: 30 },
                ],
                incentiveMethods: 0,
                vipLevel: '',
            },
        },
        frontend: { appMainPic: '', appListPic: '', pcMainPic: '', pcListPic: '' },
        content: { activeDetails: null },
    });

    const tabRef = ref<any>();

    const tabs = [
        { name: 'basic', label: t('基础配置'), content: basicConfig },
        { name: 'rule', label: t('规则配置'), content: ruleConfig },
        { name: 'frontend', label: t('前端配置'), content: frontendConfig },
        { name: 'content', label: t('内容配置'), content: contentConfig },
    ];

    const updateData = (data, tabName) => {
        console.log('data11111', data, tabName);
        tabData.value[tabName] = data;
    };

    const vali = async index => {
        console.log('tabRef.value[index].validate', tabRef.value, index);
        // console.log('tabRef.value[index].validate', tabRef.value[index].validate, index);

        try {
            if (tabRef.value[index].validate) await tabRef.value[index].validate();
            return true;
        } catch (error) {
            return false;
        }
    };

    const saveAll = async () => {
        // const isVali = (await vali(0))
        const isVali = await vali(activeIndex.value);
        if (isVali) {
            setLoading(true);
            try {
                const allData = Object.values(tabData.value).reduce((acc, tab) => {
                    return { ...acc, ...tab };
                }, {});
                await saveTemplate({ params: allData });
                window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            } finally {
                setLoading(false);
            }
        }
    };

    const getData = async () => {
        if (id.value) {
            const { datas } = await getactiveDetail(id.value as string);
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
        }
    };

    getData();
    const change = (index: number) => {
        activeIndex.value = index;
    };
</script>

<template>
    <n-space vertical class="mb-10">
        <n-space inline>
            <h1 class="text-20">{{ $t('活动模板：首存活动') }}</h1>
            <n-button class="mr-2" type="success" @click="saveAll" :loading="loading">
                <template #icon>
                    <TheIcon icon="ant-design:check-circle-outlined" />
                </template>
                {{ $t('全部保存') }}
            </n-button>
        </n-space>
        <n-tabs type="line" animated :on-update:value="change">
            <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="index" :tab="tab.label" class="mb-80">
                <component
                    ref="tabRef"
                    :is="tab.content"
                    :curItemdetail="tabData[tab.name]"
                    @update:data="updateData"
                    :gameVenueList="gameVenueList"></component>
            </n-tab-pane>
        </n-tabs>
    </n-space>
</template>
<style scoped></style>
