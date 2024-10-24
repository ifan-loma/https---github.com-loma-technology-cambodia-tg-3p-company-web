<script lang="ts" setup>
    import { getActivityNumber, getactiveDetail, saveTemplate } from '@/api';
    import { cloneDeep } from 'lodash-es';
    import { basicConfig, contentConfig, frontendConfig, ruleConfig } from './components';
    const { t } = useI18n();

    const props = defineProps<{
        languageList: any;
        activeType: string;
        activeId: string;
    }>();
    const $emit = defineEmits(['updateLoading', 'getData']);

    const id = ref(props.activeId || '');

    const tabRef = ref<any>();
    const activityNo = ref('');

    const tabData = ref({
        basic: {
            activityNumber: '',
            id: null,
            activeType: 8,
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
            invitationRule: {
                condition: '', //领奖条件 1-绑定手机号和银行卡 2-无条件 Prize conditions 1-Binding mobile phone number and bank card 2-No condition
                firstDepositAmount: null, //首存金额 Friends First Deposit Amount
                awardRules: [
                    {
                        invitationCstNum: null, //邀请人数≥ Number of invitations
                        invitationAwardAmount: null, //邀请礼金(元) Invitation Gift
                        invitedAwardAmount: null, //被邀请人礼金(元) Invitee Gift
                        multiple: null, //流水(倍) running water
                        cellingReceiveAmount: null, //最高可领取彩金 Maximum jackpot available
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

    const updateData = (data: any, tabName: any) => {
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
                    tabData.value[tabKey].invitationRule = cloneDeep(datas['invitationRule']);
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
    <n-space vertical>
        <n-tabs type="line" animated>
            <n-tab-pane v-for="(tab, index) in tabs" :key="index" :name="index" :tab="tab.label">
                <component
                    ref="tabRef"
                    :is="tab.content"
                    :curItemdetail="tabData[tab.name]"
                    :languageList="languageList"
                    @update:data="updateData"
                    @ruleFormRefValidateResult="ruleFormRefValidateResult"></component>
            </n-tab-pane>
        </n-tabs>
    </n-space>
</template>
