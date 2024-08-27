<!--
 * @Author: your name
 * @Date: 2024-03-09 10:52:14
 * @LastEditors: your name
 * @LastEditTime: 2024-08-08 20:13:05
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\merchant\list\components\editModal.vue
-->
<script lang="tsx" setup>
    import { getgenerateMerchantSerialNumber, postaddMerchant, putupdateMerchant } from '@/api';
    import { useAllGameVenueList, useCustomForm, useCustomModal, useLangLabel, useLoading, useParams } from '@/hooks';
    import { noSideSpace } from '@/utils/common';
    import { cloneDeep } from 'lodash-es';
    import { NAvatar, NSpace, SelectRenderLabel, type FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
        currencyList: any;
        roleList: any;
        payerList: any;
        smsChannelList: any;
        activityList: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
        (e: 'setMerchantsList'): void;
        (e: 'showInfo', datas: any): void;
    }

    const LABLE_NAME = 'm';

    const PARAMS = {
        id: null,
        merchantCode: '',
        currency: null, //币种
        roleId: null, //商户角色
        merchantName: '',
        merchantAccount: '',
        languages: [],
        gameVenueCodeList: [],
        providerIds: [],
        smsChannels: [],
        activities: [],
        applicationNotes: '',
        merchantAccountId: '',
    };

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();
    const { groupedByCategory, gameVenueList } = useAllGameVenueList();
    const { isEdit, setModalLoading, modalLoading, showModal } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<any>(PARAMS, props);
    const { languageList } = useLangLabel();
    const { loading, setLoading } = useLoading();

    const selectAllLangStatus = ref(false);
    const selectAllPayStatus = ref(false);
    const selectAllGameStatus = ref(false);

    const rules: FormRules = {
        merchantName: [{ required: true, message: t('商户名称不能为空'), trigger: ['blur', 'input'] }],
        merchantCode: [{ required: true, message: t('商户编码不能为空'), trigger: ['blur', 'input'] }],
        merchantAccount: [{ required: true, message: t('商户初始账号不能为空'), trigger: ['blur', 'input'] }],
        currency: [{ required: true, message: t('币种不能为空'), trigger: ['blur', 'change'], type: 'number' }],
        roleId: [{ required: true, message: t('商户角色不能为空'), trigger: ['blur', 'change'], type: 'number' }],
        languages: [{ required: true, message: t('请至少选择1种语言'), trigger: ['blur', 'change'], type: 'array' }],
        gameVenueCodeList: [{ required: true, message: t('请至少选择1个游戏'), trigger: ['blur', 'change'], type: 'array' }],
        providerIds: [{ required: true, message: t('三方支付不能为空'), trigger: ['blur', 'change'], type: 'array' }],
        smsChannels: [{ required: true, message: t('请至少选择1个短信通道'), trigger: ['blur', 'change'], type: 'array' }],
        activities: [{ required: true, message: t('请至少选择1个活动'), trigger: ['blur', 'change'], type: 'array' }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const cloneParams = cloneDeep(params.value);
            cloneParams.gameVenueCodeList = cloneParams.gameVenueCodeList?.filter((item: any) => typeof item === 'number');
            cloneParams.merchantAccount = LABLE_NAME + cloneParams.merchantAccount;
            const arr = ref<any[]>([]);
            cloneParams.gameVenueCodeList?.map((i: any) => {
                gameVenueList.value.map((j: any) => {
                    if (i === j.id) {
                        arr.value.push({
                            gameCategoryId: j.gameCategoryId,
                            gameVenueCode: j.gameVenueCode,
                        });
                    }
                });
            });
            cloneParams.gameVenueCodeList = arr.value as any;
            const { datas } = !isEdit.value ? await postaddMerchant({ params: cloneParams }) : await putupdateMerchant({ params: cloneParams });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
            showModal.value = false;
            if (isEdit.value) {
                emit('setMerchantsList');
            } else {
                console.log(cloneParams);
                const addInfoRes = {
                    merchantName: cloneParams.merchantName,
                    merchantCode: cloneParams.merchantCode,
                    merchantAccount: datas.merchantAccount,
                    password: datas.merchantPassword,
                    currency: props.currencyList.find((item: any) => item.currencyId === cloneParams.currency)?.currencyName,
                };
                emit('showInfo', addInfoRes);
            }
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        Object.keys(params.value).forEach(key => {
            params.value[key] = props.curItemdetail[key];
        });
        params.value.languages = props.curItemdetail?.languageList?.map(item => item.langId) || [];
        params.value.gameVenueCodeList = props.curItemdetail?.merchantGameVenueVos?.map((item: any) => item.gameVenueId) || [];
        params.value.currency = props.curItemdetail.currencyId;
        params.value.merchantAccount = props.curItemdetail.merchantAccount;
        params.value.roleId = Number(props.curItemdetail.roleId);
        params.value.providerIds = props.curItemdetail?.providerIds || [];
        params.value.activities = props.curItemdetail?.activitiesIds || [];
        params.value.smsChannels = props.curItemdetail?.smsChannel || [];
    };

    const _getgenerateMerchantSerialNumber = async () => {
        setLoading(true);
        try {
            const { datas } = await getgenerateMerchantSerialNumber({ params: {} });
            params.value.merchantCode = datas;
        } finally {
            setLoading(false);
        }
    };

    const handleInit = () => {
        if (Object.getOwnPropertyNames(props.curItemdetail).length !== 0) {
            handleParams();
        } else {
            _getgenerateMerchantSerialNumber();
            initParams();
            //默认支持语言全选
            languageList.value &&
                languageList.value.forEach((item: any) => {
                    params.value.languages.push(item.langId);
                });
            //默认币种种类选择第一个
            params.value.currency = props.currencyList[0].currencyId || null;
            //默认商户角色择第一个
            params.value.roleId = props.roleList[0].roleId || null;
            //默认三方支付
            props.payerList &&
                props.payerList.forEach((item: any) => {
                    params.value.providerIds?.push(item.id);
                });
            //默认接入游戏全选
            gameVenueList.value &&
                gameVenueList.value.forEach((v: any) => {
                    params.value.gameVenueCodeList?.push(v.gameVenueId);
                });
            //默认短信通道全选
            props.smsChannelList &&
                props.smsChannelList.forEach((v: any) => {
                    params.value.smsChannels?.push(v.smsChannelId);
                });
            //默认活动全选
            props.activityList &&
                props.activityList.forEach((v: any) => {
                    params.value.activities?.push(v.activityId);
                });
        }
        selectAllLangStatus.value = false;
        selectAllPayStatus.value = false;
        selectAllGameStatus.value = false;
    };

    const updateCheckedKeys = (keys: number[]) => {
        params.value.gameVenueCodeList = keys;
    };

    //货币种类label自定义
    const renderLabel: SelectRenderLabel = (option: any) => {
        return (
            <div class="flex items-center">
                <NAvatar src={option.currencyIcon} round size={22}></NAvatar>
                <span class="ml-6 text-13">{{ default: () => `${option.currencyName}(${option.currencyCode})` }}</span>
            </div>
        );
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        class="w-850"
        :title="isEdit ? $t('编辑商户') : $t('新增商户')"
        :loading="modalLoading"
        :handleInit="handleInit"
        @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :cols="24" :x-gap="20">
                <n-form-item-gi :span="12" :label="$t('商户名称')" path="merchantName">
                    <CustomInput :disabled="isEdit" v-model:value="params.merchantName" clearable :maxlength="15" :allow-input="noSideSpace" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('商户编码')" path="merchantCode">
                    <n-spin v-if="loading" size="small" />
                    <span v-else>{{ params.merchantCode }}</span>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="20">
                <n-form-item-gi :span="12" :label="$t('货币种类')" path="currency">
                    <n-select
                        :disabled="isEdit"
                        class="w-300"
                        clearable
                        filterable
                        v-model:value="params.currency"
                        :options="currencyList"
                        :render-label="renderLabel"
                        value-field="currencyId" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('商户角色')" path="roleId">
                    <n-select clearable filterable v-model:value="params.roleId" :options="roleList" value-field="roleId" label-field="roleName" />
                </n-form-item-gi>
            </n-grid>
            <n-form-item :label="$t('支持语言')" path="languages" label-placement="top" label-align="left">
                <n-checkbox-group v-model:value="params.languages">
                    <n-grid x-gap="30" y-gap="15" :cols="5">
                        <n-gi v-for="(item, index) in languageList" :key="index">
                            <n-checkbox :value="item.langId">
                                <div class="flex items-center">
                                    <n-avatar :src="item.languageIcon" round :size="18"></n-avatar>
                                    <span class="ml-4">{{ item.languageName }}</span>
                                </div>
                            </n-checkbox>
                        </n-gi>
                    </n-grid>
                </n-checkbox-group>
            </n-form-item>
            <n-form-item :label="$t('接入游戏')" path="gameVenueCodeList" label-placement="top" label-align="left">
                <n-card size="small">
                    <n-scrollbar class="h-160">
                        <n-tree
                            ref="tree"
                            cascade
                            :checked-keys="params.gameVenueCodeList"
                            check-on-click
                            expand-on-click
                            show-line
                            block-line
                            checkable
                            :selectable="false"
                            :data="groupedByCategory"
                            key-field="gameVenueId"
                            @update:checked-keys="updateCheckedKeys" />
                    </n-scrollbar>
                </n-card>
            </n-form-item>
            <n-form-item :label="$t('三方支付')" path="providerIds" label-placement="top" label-align="left">
                <n-checkbox-group v-model:value="params.providerIds">
                    <n-space item-style="display: flex;">
                        <n-checkbox :value="item.id" :label="item.payerName" v-for="(item, index) in payerList" :key="index" />
                    </n-space>
                </n-checkbox-group>
            </n-form-item>
            <n-form-item :label="$t('短信通道配置')" path="smsChannels" label-placement="top" label-align="left">
                <n-checkbox-group v-model:value="params.smsChannels">
                    <n-space item-style="display: flex;">
                        <n-checkbox :value="item.smsChannelId" :label="item.name" v-for="(item, index) in smsChannelList" :key="index" />
                    </n-space>
                </n-checkbox-group>
            </n-form-item>
            <n-form-item :label="$t('活动配置')" path="activities" label-placement="top" label-align="left">
                <n-checkbox-group v-model:value="params.activities">
                    <n-space item-style="display: flex;">
                        <n-checkbox :value="item.activityId" :label="item.activityName" v-for="(item, index) in activityList" :key="index" />
                    </n-space>
                </n-checkbox-group>
            </n-form-item>
            <n-form-item :label="$t('备注')" path="applicationNotes" label-placement="top" label-align="left">
                <CustomInput type="textarea" v-model:value="params.applicationNotes" :maxlength="100" :placeholder="$t('100字以内')" show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
