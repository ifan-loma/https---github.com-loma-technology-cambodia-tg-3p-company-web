<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { putupdateMerchant } from '@/api';
    import { noSideSpace } from '@/utils/common';
    import { useCustomForm, useCustomModal, useAllGameVenueList, useTopupList, useWithdrawalList } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { useLangStore } from '@/store';
    import { agentModeOptions } from '@/constant';

    interface Props {
        show: boolean;
        curItemdetail: any;
        currencyList: any;
        acitvitiesList: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const langStore = useLangStore();

    const params = ref<Request_API.saveMerchantParams>({
        id: 0,
        merchantCode: '',
        currency: 0,
        merchantName: '',
        agentMode: null,
        languages: [],
        activities: [],
        registrationSms: 1,
        gameVenues: [],
        onlineTopUp: [],
        currencyList: [],
        onlineWithdrawal: [],
        applicationNotes: '',
    });

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t, locale } = useI18n();
    const { gameVenueList } = useAllGameVenueList();
    const { topupList } = useTopupList();
    const { withdrawalList } = useWithdrawalList();
    const { setModalLoading, modalLoading, showModal } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();

    const status = [
        {
            value: 1,
            label: t('开启'),
        },
        {
            value: 0,
            label: t('关闭'),
        },
    ];

    const rules: FormRules = {
        merchantName: [{ required: true, message: t('请输入商户名称'), trigger: ['blur', 'input'] }],
        languages: [{ required: true, message: t('请至少选择1种语言'), trigger: ['blur', 'change'], type: 'array' }],
        activities: [{ required: true, message: t('请至少选择一个活动'), trigger: ['blur', 'change'], type: 'array' }],
        onlineTopUp: [{ required: true, message: t('请至少选择1种支付方式'), trigger: ['blur', 'change'], type: 'array' }],
        onlineWithdrawal: [{ required: true, message: t('请至少选择1种提款方式'), trigger: ['blur', 'change'], type: 'array' }],
        gameVenues: [{ required: true, message: t('请至少选择1个游戏'), trigger: ['blur', 'change'], type: 'array' }],
        applicationNotes: [{ required: true, message: t('请输入备注信息'), trigger: ['blur', 'change'] }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const cloneParams = cloneDeep(params.value);
            delete cloneParams.currencyList;
            delete cloneParams.currency;
            delete cloneParams.merchantCode;
            const datas = await putupdateMerchant({ params: cloneParams });
            window.$notification?.success({ title: datas.message, duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        Object.keys(params.value).forEach(key => {
            params.value[key] = props.curItemdetail[key];
        });
        params.value.languages = props.curItemdetail?.languageList.map(item => item.id);
        params.value.gameVenues = props.curItemdetail.gameVenues.map(item => item.gameVenueId);
        params.value.currency = props.curItemdetail.currencyList?.[0]?.currencyName;
        params.value.activities = props.curItemdetail?.activities.map(item => item.id);
        params.value.onlineTopUp = props.curItemdetail?.onlineTopUp.map(item => item.id);
        params.value.onlineWithdrawal = props.curItemdetail?.onlineWithdrawal.map(item => item.id);
        params.value.registrationSms = Number(props.curItemdetail.registrationSms);
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-700" :title="$t('编辑')" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :cols="24" :x-gap="0">
                <n-form-item-gi :span="12" :label="$t('商户名称')" path="merchantName">
                    <n-input v-model:value="params.merchantName" :maxlength="15" :allow-input="noSideSpace" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('商户编码')" path="merchantCode" :required="true">
                    {{ params.merchantCode }}
                </n-form-item-gi>
            </n-grid>
            <n-form-item :label="$t('支持语言')" :required="true" path="languages">
                <n-checkbox-group v-model:value="params.languages" name="languages">
                    <n-space>
                        <n-checkbox v-for="(option, index) in langStore.getlanguageLabel" :key="index" :value="option.id">
                            {{ option.languageCode }}
                        </n-checkbox>
                    </n-space>
                </n-checkbox-group>
            </n-form-item>
            <n-form-item :label="$t('货币种类')" :show-feedback="false">
                {{ params.currency }}
                <!-- <n-radio-group v-model:value="params.currency">
                    <n-space>
                        <n-radio v-for="(option, index) in props.currencyList" :key="index" :value="option.id">
                            {{ option.currencyName }}
                        </n-radio>
                    </n-space>
                </n-radio-group> -->
            </n-form-item>
            <n-form-item :label="$t('代理模式')" :required="true" :show-feedback="false">
                <n-radio-group v-model:value="params.agentMode">
                    <n-space>
                        <n-radio
                            v-for="(option, index) in agentModeOptions"
                            :key="index"
                            :value="option.value"
                            :disabled="option.value !== params.agentMode">
                            {{ option.label }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('接入游戏')" :required="true" path="gameVenues">
                <n-card size="small">
                    <n-scrollbar class="h-111">
                        <n-space>
                            <n-checkbox-group v-model:value="params.gameVenues">
                                <n-checkbox v-for="(option, index) in gameVenueList" :key="index" :value="(option.id as number)">
                                    {{ locale === 'zh' ? option.gameVenueNameCn : option.gameVenueNameEn }}
                                </n-checkbox>
                            </n-checkbox-group>
                        </n-space>
                    </n-scrollbar>
                </n-card>
            </n-form-item>
            <n-form-item :label="$t('在线充值')" :required="true" path="onlineTopUp">
                <n-checkbox-group v-model:value="params.onlineTopUp">
                    <n-space>
                        <n-checkbox v-for="(option, index) in topupList" :key="index" :value="option.id">
                            {{ option.topUpName }}
                        </n-checkbox>
                    </n-space>
                </n-checkbox-group>
            </n-form-item>
            <n-form-item :label="$t('线上提款')" :required="true" path="onlineWithdrawal">
                <n-checkbox-group v-model:value="params.onlineWithdrawal">
                    <n-space>
                        <n-checkbox v-for="(option, index) in withdrawalList" :key="index" :value="option.id">
                            {{ option.withdrawalsName }}
                        </n-checkbox>
                    </n-space>
                </n-checkbox-group>
            </n-form-item>
            <n-form-item :label="$t('活动配置')" :required="true" path="activities">
                <n-checkbox-group v-model:value="params.activities">
                    <n-space>
                        <n-checkbox v-for="(option, index) in props.acitvitiesList" :key="index" :value="option.id">
                            {{ option.activityName }}
                        </n-checkbox>
                    </n-space>
                </n-checkbox-group>
            </n-form-item>
            <n-form-item :label="$t('注册短信验证码')" :required="true" :show-feedback="false">
                <n-radio-group v-model:value="params.registrationSms">
                    <n-space>
                        <n-radio v-for="(option, index) in status" :key="index" :value="option.value">
                            {{ option.label }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
