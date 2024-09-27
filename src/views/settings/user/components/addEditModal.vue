<script lang="ts" setup>
    import { postsaveUpdateUser } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { NFormItem, type FormItemRule, type FormRules } from 'naive-ui';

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
        isEnabled: true,
    };

    const { t } = useI18n();
    const { title, showModal, modalLoading, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_user'), t('edit_user')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams, generateParams } = useParams<Request_API.saveUserParams>(PARAMS, props);

    const accountStatus = [
        {
            label: t('enable'),
            value: true,
        },
        {
            label: t('disable'),
            value: false,
        },
    ];

    const rules = computed<FormRules>(() => {
        return {
            userName: [
                { required: true, message: t('please_enter_account'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('username_must'),
                    trigger: 'blur',
                },
            ],
            password: [
                { required: true, message: t('please_enter_password'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('new_password_must'),
                    trigger: 'blur',
                },
            ],
            confirmPassword: [
                { required: true, message: t('please_confirm'), trigger: ['blur', 'input'] },
                { validator: validatePasswordSame, message: t('the_confirmation'), trigger: 'input' },
            ],
            roleId: {
                required: true,
                type: 'number',
                trigger: ['blur', 'change'],
                message: t('please_select_a'),
            },
        };
    });

    const validatePasswordSame = (rule: FormItemRule, value: string) => value === params.value.password;

    const _postData = async () => {
        setModalLoading(true);
        try {
            await postsaveUpdateUser({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
        params.value.isEnabled = props.curItemdetail.isEnabled as boolean;
        params.value.roleId = Number(props.curItemdetail.roleId);
    };

    const handleInit = () => {
        props.curItemdetail.id ? handleParams() : initParams();
    };
</script>

<template>
    <CustomModal class="w-500" v-model:show="showModal" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="_postData">
            <n-form-item :label="$t('user_account')" path="userName">
                <CustomInput v-model:value="params.userName" :placeholder="$t('5-15_letter')" :disabled="isEdit ? true : false" :maxlength="15" />
            </n-form-item>
            <template v-if="!isEdit">
                <n-form-item :label="$t('password')" path="password">
                    <CustomInput v-model:value="params.password" type="password" :placeholder="$t('5-15_letter')" :maxlength="15" />
                </n-form-item>
                <n-form-item :label="$t('confirmation_password')" path="confirmPassword">
                    <CustomInput v-model:value="params.confirmPassword" type="password" :placeholder="$t('5-15_letter')" :maxlength="15" />
                </n-form-item>
            </template>
            <n-form-item :label="$t('role')" path="roleId">
                <n-select v-model:value="params.roleId" :options="roleListData" label-field="roleName" value-field="roleId" />
            </n-form-item>
            <n-form-item :label="$t('status')" path="isEnabled">
                <n-radio-group v-model:value="params.isEnabled">
                    <n-space>
                        <n-radio v-for="(option, index) in accountStatus" :key="index" :value="option.value">
                            {{ option.label }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('remark')">
                <CustomInput
                    type="textarea"
                    v-model:value="params.remark"
                    :placeholder="$t('within_100')"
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
