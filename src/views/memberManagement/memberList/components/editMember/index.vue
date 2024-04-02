<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-04-02 12:26:43
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberList\components\editMember\index.vue
-->
<script setup lang="ts">
    import { updateMember } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import type { FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
        phoneList: any[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = withDefaults(defineProps<Props>(), {
        show: false,
        curItemdetail: {} as any,
        phoneList: [] as any,
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('编辑会员')],
    });

    const PARAMS = {
        memberId: '',
        phoneCode: '', //手机区号
        phoneNumber: '', //手机号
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
            await updateMember({
                params: params.value,
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    //获取手机区号
    const phoneCodeList = computed(() => {
        return props.phoneList.map((item: any) => {
            return {
                label: `${item.country}（+${item.code}）`,
                value: item.code,
            };
        });
    });

    const handleInit = () => {
        params.value.memberId = props.curItemdetail.memberId.toString();
        params.value.phoneCode = props.curItemdetail.phoneCode;
        params.value.phoneNumber = props.curItemdetail.phoneNumber;
    };
</script>

<template>
    <CustomModal
        v-model:show="showModal"
        :loading="modalLoading"
        :title="title"
        :handleInit="handleInit"
        :on-after-leave="close"
        @submit="submit"
        class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" require-mark-placement="left" @handle="createAgent">
            <n-form-item :label="$t('会员账号')" path="memberAccount">{{ curItemdetail?.memberAccount }}</n-form-item>
            <n-form-item :label="$t('手机号码')" required class="-mb-22">
                <n-form-item path="phoneCode">
                    <n-select v-model:value="params.phoneCode" :options="phoneCodeList" class="min-w-140" />
                </n-form-item>
                <n-form-item path="phoneNumber">
                    <CustomInput v-model:value="params.phoneNumber" :placeholder="$t('请输入手机号码')" class="!min-w-200" />
                </n-form-item>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
