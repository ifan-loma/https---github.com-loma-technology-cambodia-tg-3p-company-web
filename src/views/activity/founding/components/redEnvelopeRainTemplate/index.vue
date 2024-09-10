<script lang="ts" setup>
    import { getActivityNumber, getactiveDetail, saveTemplate } from '@/api';
    import { useLoading } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { basicConfig, contentConfig, frontendConfig, ruleConfig } from './components';
    const { loading, setLoading } = useLoading();
    const { t } = useI18n();
    const router = useRouter();
    const route = useRoute();

    defineProps<{
        languageList: any;
    }>();

    const id = ref(route.query.id || '');
    const tabRef = ref<any>();
    const activityNo = ref('');
    const tabData = ref({
        basic: {
            activityNumber: '',
            id: null,
            activeType: 7,
            activityNames: [] as any,
            mainTitleCns: [] as any,
            detailUrl: '',
            target: 0,
            periodType: 0,
            activityTimeStart: '',
            activityTimeEnd: '',
            showDatetimeStart: '',
            showDatetimeEnd: '',
            status: 1,
            fileKey: '',
        },

        rule: {
            redPackRain: {
                beginTipTime: '', //开始前时间提示 Pre-Start Time Alert
                delayTime: '', //红包雨延迟时长 Red Packet Rain Delay
                perRedPackCeilings: '', //每次可抢红包上限 Maximum number of red packets you can grab each time
                countDownSecond: '', //下发红包雨倒计时 Countdown to the next red packet rain
                redPackCeilings: '', //红包奖池上限 Red Packet Jackpot Limit
                auditMultiplier: '', //auditMultiplier
                redPackRainTimes: [
                    {
                        dataStr: null, //日期 date
                        times: null, //时间 times
                    },
                ],
                vipConfigs: [
                    {
                        index: 1, //	序号 index
                        vipLevel: 1, //抢红包等级 vip level
                        minAmount: '', //最小金额 minimum amount
                        maxAmount: '', //最大金额 maximum amount
                        maxCount: '', //最大数量 maximum number
                        winRatio: '', //中奖概率 probability of winning a prize
                    },
                    {
                        index: 2, //	序号 index
                        vipLevel: 2, //抢红包等级 vip level
                        minAmount: '', //最小金额 minimum amount
                        maxAmount: '', //最大金额 maximum amount
                        maxCount: '', //最大数量 maximum number
                        winRatio: '', //中奖概率 probability of winning a prize
                    },
                    {
                        index: 3, //	序号 index
                        vipLevel: 3, //抢红包等级 vip level
                        minAmount: '', //最小金额 minimum amount
                        maxAmount: '', //最大金额 maximum amount
                        maxCount: '', //最大数量 maximum number
                        winRatio: '', //中奖概率 probability of winning a prize
                    },
                    {
                        index: 4, //	序号 index
                        vipLevel: 4, //抢红包等级 vip level
                        minAmount: '', //最小金额 minimum amount
                        maxAmount: '', //最大金额 maximum amount
                        maxCount: '', //最大数量 maximum number
                        winRatio: '', //中奖概率 probability of winning a prize
                    },
                    {
                        index: 5, //	序号 index
                        vipLevel: 5, //抢红包等级 vip level
                        minAmount: '', //最小金额 minimum amount
                        maxAmount: '', //最大金额 maximum amount
                        maxCount: '', //最大数量 maximum number
                        winRatio: '', //中奖概率 probability of winning a prize
                    },
                    {
                        index: 6, //	序号 index
                        vipLevel: 6, //抢红包等级 vip level
                        minAmount: '', //最小金额 minimum amount
                        maxAmount: '', //最大金额 maximum amount
                        maxCount: '', //最大数量 maximum number
                        winRatio: '', //中奖概率 probability of winning a prize
                    },
                    {
                        index: 7, //	序号 index
                        vipLevel: 7, //抢红包等级 vip level
                        minAmount: '', //最小金额 minimum amount
                        maxAmount: '', //最大金额 maximum amount
                        maxCount: '', //最大数量 maximum number
                        winRatio: '', //中奖概率 probability of winning a prize
                    },
                    {
                        index: 8, //	序号 index
                        vipLevel: 8, //抢红包等级 vip level
                        minAmount: '', //最小金额 minimum amount
                        maxAmount: '', //最大金额 maximum amount
                        maxCount: '', //最大数量 maximum number
                        winRatio: '', //中奖概率 probability of winning a prize
                    },
                    {
                        index: 9, //	序号 index
                        vipLevel: 9, //抢红包等级 vip level
                        minAmount: '', //最小金额 minimum amount
                        maxAmount: '', //最大金额 maximum amount
                        maxCount: '', //最大数量 maximum number
                        winRatio: '', //中奖概率 probability of winning a prize
                    },
                    {
                        index: 10, //	序号 index
                        vipLevel: 10, //抢红包等级 vip level
                        minAmount: '', //最小金额 minimum amount
                        maxAmount: '', //最大金额 maximum amount
                        maxCount: '', //最大数量 maximum number
                        winRatio: '', //中奖概率 probability of winning a prize
                    },
                ],
            },
        },
        frontend: {
            activityImages: [] as any,
        },
        content: {
            activeDetails: [] as any,
        },
    });

    const tabs = [
        { name: 'basic', label: t('basic_configuration'), content: basicConfig },
        { name: 'rule', label: t('rules_configuration'), content: ruleConfig },
        { name: 'frontend', label: t('frontend_configuration'), content: frontendConfig },
        { name: 'content', label: t('content_configuration'), content: contentConfig },
    ];

    const updateData = (data, tabName) => {
        tabData.value[tabName] = data;
    };

    const vali = async () => {
        try {
            if (tabRef.value[0].validate) {
                await tabRef.value[0].validate();
            }
            return true;
        } catch (error) {
            return false;
        }
    };

    const saveAll = async () => {
        const isVali = await vali();

        if (isVali) {
            setLoading(true);
            try {
                const allData = Object.values(tabData.value).reduce((acc, tab) => {
                    return { ...acc, ...tab };
                }, {});
                await saveTemplate({ params: allData });
                window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                router.push({ name: 'ActivityList' });
            } finally {
                setLoading(false);
            }
        }
    };
    const _getActivityNumber = async () => {
        const { message } = await getActivityNumber();
        activityNo.value = message;
        tabData.value['basic'].activityNumber = activityNo.value;
    };
    const getData = async () => {
        if (id.value) {
            const { datas } = await getactiveDetail(id.value as string);
            for (const tabKey in tabData.value) {
                if (tabKey === 'rule') {
                    tabData.value[tabKey].redPackRain = cloneDeep(datas['redPackRain']);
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
        } else {
            _getActivityNumber();
        }
    };

    getData();
</script>

<template>
    <n-space vertical class="mb-10">
        <n-button class="mr-2" type="success" @click="saveAll" :loading="loading">
            <template #icon>
                <TheIcon icon="ant-design:check-circle-outlined" />
            </template>
            {{ $t('save_all') }}
        </n-button>
        <n-tabs type="line" animated>
            <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="index" :tab="tab.label" class="mb-80">
                <component
                    ref="tabRef"
                    :is="tab.content"
                    :curItemdetail="tabData[tab.name]"
                    :languageList="languageList"
                    @update:data="updateData"></component>
            </n-tab-pane>
        </n-tabs>
    </n-space>
</template>
