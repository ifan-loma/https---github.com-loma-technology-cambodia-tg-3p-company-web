<script lang="ts" setup>
    import type { FormRules, FormItemRule } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { postsaveUpdateMerchantAdmin } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.MerchantAdminListResult>;
        merchantList: any[];
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const PARAMS: Request_API.saveMerchantAdminParams = {
        id: null,
        userName: '',
        password: '',
        confirmPassword: '',
        merchantId: null,
        status: 1,
        remark: '',
    };

    const accountStatus = [
        {
            label: t('正常'),
            value: 1,
        },
        {
            label: t('禁用'),
            value: 0,
        },
    ];

    const { modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, initParams, generateParams } = useParams(PARAMS, props);

    const title = computed(() => (!isEdit.value ? t('新增用户') : t('编辑用户')));

    const rules = computed<FormRules>(() => {
        return {
            userName: [
                { required: true, message: t('请输入账号'), trigger: ['blur', 'input'] },

                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,10}$/,
                    message: t('用户名必须包含5至10个字母和数字的组合'),
                    trigger: 'blur',
                },
            ],
            password: [
                { required: true, message: t('请输入密码'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,10}$/,
                    message: t('新密码必须包含5至10位字母和数字的组合'),
                    trigger: 'blur',
                },
            ],
            confirmPassword: [
                { required: true, message: t('请确认密码'), trigger: ['blur', 'input'] },
                { validator: validatePasswordSame, message: t('确认密码必须与新密码保持一致'), trigger: 'input' },
            ],
            merchantId: {
                required: true,
                type: 'number',
                trigger: ['blur', 'change'],
                message: t('请选择所属商户'),
            },
        };
    });

    const validatePasswordSame = (rule: FormItemRule, value: string) => value === params.value.password;

    const _postData = async () => {
        setModalLoading(true);
        try {
            const cloneParams = { ...params.value };
            !isEdit.value ? delete cloneParams.id : cloneParams;
            await postsaveUpdateMerchantAdmin({
                params: cloneParams,
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
        params.value.status = Number(params.value.status);
    };

    const handleInit = () => (props.curItemdetail.id ? handleParams() : initParams());
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" class="w-500" :title="title" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="_postData">
            <n-form-item :label="$t('用户账号')" path="userName">
                <n-input
                    v-model:value="params.userName"
                    :placeholder="$t('5-10个字母和数字组合')"
                    :disabled="isEdit ? true : false"
                    :maxlength="10" />
            </n-form-item>
            <template v-if="!isEdit">
                <n-form-item :label="$t('密码')" path="password">
                    <n-input v-model:value="params.password" type="password" :placeholder="$t('5-10个字母和数字组合')" :maxlength="10" />
                </n-form-item>
                <n-form-item :label="$t('确认密码')" path="confirmPassword">
                    <n-input v-model:value="params.confirmPassword" type="password" :placeholder="$t('5-10个字母和数字组合')" :maxlength="10" />
                </n-form-item>
                <n-form-item :label="$t('所属商户')" path="merchantId">
                    <n-select v-model:value="params.merchantId" :options="merchantList" label-field="merchantName" value-field="id" />
                </n-form-item>
            </template>
            <template v-else>
                <n-form-item :label="$t('所属商户')" path="merchantId">
                    <n-select
                        v-model:value="params.merchantId"
                        :options="merchantList"
                        label-field="merchantName"
                        value-field="id"
                        :disabled="true" />
                </n-form-item>
            </template>
            <n-form-item :label="$t('状态')" path="status">
                <n-radio-group v-model:value="params.status">
                    <n-space>
                        <n-radio v-for="(option, index) in accountStatus" :key="index" :value="option.value">
                            {{ option.label }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('备注')" path="remark">
                <n-input
                    type="textarea"
                    v-model:value="params.remark"
                    :placeholder="$t('100字以内')"
                    :maxlength="100"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
