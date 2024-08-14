<script setup lang="tsx">
    import { addOrEditMember } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules, SelectRenderLabel } from 'naive-ui';

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = defineProps<{
        show: boolean;
        countryList: any;
        curItemdetail: any;
    }>();

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { showModal, modalLoading, setModalLoading } = useCustomModal(props, emit);

    const PARAMS = {
        id: undefined,
        phoneCode: '', //手机区号 (Phone Area Code)
        phoneNumber: '', //手机号 (Phone Number)
        inviteCode: '', //推广码 inviteCode
        recommender: '', //人人代代理账号(上级会员账号) (Renren proxy account (superior member account))
    };

    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams(PARAMS);

    const rules = computed<FormRules>(() => {
        return {
            phoneCode: [{ required: true, message: t('请选择手机区号'), trigger: ['change'] }],
            phoneNumber: [{ required: true, message: t('请输入手机号'), trigger: ['blur', 'input'] }],
        };
    });

    const close = () => initParams();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            await addOrEditMember({
                params: params.value,
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const init = () => {
        if (props.curItemdetail.memberId) {
            params.value = {
                id: props.curItemdetail.memberId,
                phoneCode: props.curItemdetail.phoneCode, //手机区号 (Phone Area Code)
                phoneNumber: props.curItemdetail.phoneNumber, //手机号 (Phone Number)
                inviteCode: props.curItemdetail.inviteCode, //推广码 inviteCode
                recommender: props.curItemdetail.recommender, //人人代代理账号(上级会员账号) (Renren proxy account (superior member account))
            };
        } else {
            params.value = {
                id: undefined,
                phoneCode: null, //手机区号 (Phone Area Code)
                phoneNumber: '', //手机号 (Phone Number)
                inviteCode: '', //推广码 inviteCode
                recommender: '', //人人代代理账号(上级会员账号) (Renren proxy account (superior member account))
            };
        }
    };

    //自定义区号标签
    const renderLabel: SelectRenderLabel = (option: any) => {
        return (
            <div class="flex items-center">
                <div class="mr-4">{{ default: () => '(+' + option.phoneCode + ')' }}</div>
                <div class="w-100 truncate">{{ default: () => option.countryCnName }}</div>
            </div>
        );
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :title="curItemdetail.id ? $t('编辑会员') : $t('新增会员')"
        :on-after-leave="close"
        @submit="submit"
        class="w-450"
        :handle-init="init">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="createAgent">
            <n-form-item :label="$t('人人代账号')" path="recommender">
                <CustomInput v-model:value="params.recommender" :placeholder="$t('人人代账号')" />
            </n-form-item>
            <n-form-item :label="$t('手机号码')" :show-feedback="false">
                <n-input-group>
                    <n-form-item path="phoneCode" class="!w-180">
                        <n-select
                            v-model:value="params.phoneCode"
                            :options="countryList"
                            filterable
                            :consistent-menu-width="false"
                            :render-label="renderLabel"
                            value-field="phoneCode"
                            :placeholder="$t('手机区号')"></n-select>
                    </n-form-item>
                    <n-form-item path="phoneNumber" class="w-100%">
                        <CustomInput v-model:value="params.phoneNumber" :placeholder="$t('手机号')" />
                    </n-form-item>
                </n-input-group>
            </n-form-item>
            <n-form-item :label="$t('推广码')" path="inviteCode">
                <CustomInput v-model:value="params.inviteCode" :placeholder="$t('推广码')" />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
