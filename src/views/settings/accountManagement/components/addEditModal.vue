<script lang="ts" setup>
    import { type FormRules, type FormItemRule, NFormItem, NInput } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { postsaveUpdateUser } from '@/api';

    interface Props {
        curItemdetail: Partial<Request_API.UsersListResult>;
        roleListData: Partial<Request_API.roleResult>[];
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const emit = defineEmits<Emits>();
    const props = withDefaults(defineProps<Props>(), {
        curItemdetail: () => ({}),
        show: false,
    });

    const PARAMS = {
        userName: '',
        password: '',
        confirmPassword: '',
        remark: '',
        roleId: null,
        id: null,
        status: 1,
    };

    const { t } = useI18n();
    const { title, showModal, modalLoading, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增用户'), t('编辑用户')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams, cloneParams, generateParams } = useParams<Request_API.saveUserParams>(PARAMS, props);

    const accountStatus = [
        {
            label: t('启用'),
            value: 1,
        },
        {
            label: t('停用'),
            value: 0,
        },
    ];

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
            roleId: {
                required: true,
                type: 'number',
                trigger: ['blur', 'change'],
                message: t('请选择角色'),
            },
        };
    });

    const validatePasswordSame = (rule: FormItemRule, value: string) => value === params.value.password;

    const _postData = async () => {
        setModalLoading(true);
        try {
            const cloneparams = cloneParams();
            delete cloneparams.confirmPassword;
            await postsaveUpdateUser({
                params: cloneparams,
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
        params.value.status = Number(props.curItemdetail.status);
        params.value.roleId = Number(props.curItemdetail.roleId);
    };

    const handleInit = () => {
        props.curItemdetail.id ? handleParams() : initParams();
    };
</script>

<template>
    <CustomModal class="w-500" v-model:show="showModal" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="_postData">
            <n-form-item :label="$t('用户账号')" path="userName">
                <CustomInput
                    v-model:value="params.userName"
                    :placeholder="$t('5-15个字母和数字组合')"
                    :disabled="isEdit ? true : false"
                    :maxlength="10" />
            </n-form-item>
            <template v-if="!isEdit">
                <n-form-item :label="$t('密码')" path="password">
                    <n-input v-model:value="params.password" type="password" :placeholder="$t('5-15个字母和数字组合')" :maxlength="10" />
                </n-form-item>
                <n-form-item :label="$t('确认密码')" path="confirmPassword">
                    <n-input v-model:value="params.confirmPassword" type="password" :placeholder="$t('5-15个字母和数字组合')" :maxlength="10" />
                </n-form-item>
            </template>
            <n-form-item :label="$t('角色')" path="roleId">
                <n-select v-model:value="params.roleId" :options="roleListData" label-field="name" value-field="id" />
            </n-form-item>
            <n-form-item :label="$t('状态')" path="status">
                <n-radio-group v-model:value="params.status">
                    <n-space>
                        <n-radio v-for="(option, index) in accountStatus" :key="index" :value="option.value">
                            {{ option.label }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('备注')">
                <CustomInput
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
