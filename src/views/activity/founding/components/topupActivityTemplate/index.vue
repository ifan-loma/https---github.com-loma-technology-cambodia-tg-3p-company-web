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
            activeType: 5,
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
            rechargeAndRegisterRule: {
                awardProgramme: [],
                rechargeAmount: '',
                getAwardSingleRechargeAmount: '',
                getAwardDaySumRechargeAmount: '',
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
                    tabData.value[tabKey].rechargeAndRegisterRule = cloneDeep(datas['rechargeAndRegisterRule']);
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
<style scoped></style>
