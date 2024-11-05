<script lang="ts" setup>
    import { getActivityNumber, getactiveDetail, saveTemplate } from '@/api';
    import { useAllGameVenueList } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { basicConfig, contentConfig, frontendConfig, ruleConfig } from './components';
    const { gameVenueList } = useAllGameVenueList();
    const { t } = useI18n();

    const props = defineProps<{
        languageList: any;
        levelList: any;
        activeType: string;
        activeId: string;
    }>();
    const $emit = defineEmits(['updateLoading', 'getData']);
    const id = ref(props.activeId || '');
    const activityNo = ref('');
    const tabData = ref({
        basic: {
            activityNumber: '',
            id: null,
            activeType: 2,
            activityNames: [] as any,
            mainTitleCns: [] as any,
            detailUrl: '',
            target: 0,
            periodType: 1,
            activityTimeStart: '',
            activityTimeEnd: '',
            showDatetimeStart: '',
            showDatetimeEnd: '',
            status: 1,
            fileKey: '',
            showDevice: [] as number[],
        },
        rule: {
            activeTemplateRule: {
                activeVenues: [],
                incentives: [
                    { level: 1, magnification: 1, amount: 1000111, entryFee: 10, enrolmentRewards: 20, numberOfPrizewinners: 3 },
                    { level: 2, magnification: 2, amount: 2000, entryFee: 20, enrolmentRewards: 20, numberOfPrizewinners: 3 },
                    { level: 3, magnification: 3, amount: 3000, entryFee: 30, enrolmentRewards: 20, numberOfPrizewinners: 3 },
                ],
                vipLevel: null,
                openConditionType: 1,
                openConditionValue: undefined,
            },
        },
        frontend: {
            activityImages: [] as any,
        },
        content: {
            activeDetails: [] as any,
        },
    });

    const tabRef = ref<any>();

    const tabs = [
        { name: 'basic', label: t('basic_configuration'), content: basicConfig },
        { name: 'rule', label: t('rules_configuration'), content: ruleConfig },
        { name: 'frontend', label: t('frontend_configuration'), content: frontendConfig },
        { name: 'content', label: t('content_configuration'), content: contentConfig },
    ];

    const updateData = (data, tabName) => {
        tabData.value[tabName] = data;
    };

    const childFormResult = ref({
        basic: false,
        rule: false,
        frontend: false,
        content: false,
    });

    const ruleFormRefValidateResult = (result: any) => {
        const { validResult, typeKey } = result;
        childFormResult.value[typeKey] = validResult;
    };

    const saveAll = async () => {
        await tabRef.value[0].exposeFormRefValidateResult();
        if (!childFormResult.value.basic) {
            window.$notification?.error({ title: t('Basic_configuration_verification_failure'), duration: 1000 });
            return;
        }
        if (!childFormResult.value.rule) {
            window.$notification?.error({ title: t('Rules_configuration_verification_failure'), duration: 1000 });
            return;
        }

        if (!childFormResult.value.frontend) {
            window.$notification?.error({ title: t('The_front_end_configuration_verification_failed'), duration: 1000 });
            return;
        }
        if (!childFormResult.value.content) {
            window.$notification?.error({ title: t('Content_configuration_verification_failure'), duration: 1000 });
            return;
        }
        $emit('updateLoading', true);
        try {
            const allData = Object.values(tabData.value).reduce((acc, tab) => {
                if (tab['showDevice']) tab['showDevice'] = tab['showDevice'].toString();
                return { ...acc, ...tab };
            }, {});
            await saveTemplate({ params: allData });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            $emit('getData');
        } finally {
            $emit('updateLoading', false);
        }
    };

    const _getActivityNumber = async () => {
        const { message } = await getActivityNumber();
        activityNo.value = message;
        tabData.value['basic'].activityNumber = activityNo.value;
    };
    const getData = async () => {
        if (id.value) {
            childFormResult.value = {
                basic: true,
                rule: true,
                frontend: true,
                content: true,
            };
            const { datas } = await getactiveDetail(id.value as string);
            for (const tabKey in tabData.value) {
                if (tabKey === 'rule') {
                    tabData.value[tabKey].activeTemplateRule = cloneDeep(datas['activeTemplateRule']);
                    continue;
                }
                for (const subKey in tabData.value[tabKey]) {
                    if (Object.prototype.hasOwnProperty.call(datas, subKey)) {
                        tabData.value[tabKey][subKey] = cloneDeep(datas[subKey]);
                    } else {
                        tabData.value[tabKey][subKey] = '';
                    }
                }
            }
        } else {
            childFormResult.value = {
                basic: false,
                rule: false,
                frontend: false,
                content: true,
            };
            _getActivityNumber();
        }
    };

    getData();
    defineExpose({
        saveAll,
    });
</script>

<template>
    <n-space vertical class="mb-10">
        <n-tabs type="line" animated>
            <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="index" :tab="tab.label" class="mb-80">
                <component
                    ref="tabRef"
                    :is="tab.content"
                    :curItemdetail="tabData[tab.name]"
                    @update:data="updateData"
                    :languageList="languageList"
                    :levelList="levelList"
                    :gameVenueList="gameVenueList"
                    @ruleFormRefValidateResult="ruleFormRefValidateResult"></component>
            </n-tab-pane>
        </n-tabs>
    </n-space>
</template>
<style scoped></style>
