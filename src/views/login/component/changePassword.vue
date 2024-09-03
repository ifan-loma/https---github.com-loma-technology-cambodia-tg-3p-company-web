<script lang="ts" setup>
    import { putchangePassword } from '@/api';
    import { useCustomForm, useLoading, useParams } from '@/hooks';
    import { addDynamicRoutes } from '@/router';
    import { useUserStore } from '@/store';
    import type { FormItemRule, FormRules } from 'naive-ui';

    const PARMAS = {
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
    };

    const router = useRouter();
    const route = useRoute();
    const { t } = useI18n();
    const userStore = useUserStore();
    const { loading, setLoading } = useLoading();
    const { formRef, submit } = useCustomForm();
    const { params, initParams } = useParams<Request_API.changePasswordParams>(PARMAS);

    const query = route.query;

    const showModal = ref(false);

    const rules = computed<FormRules>(() => {
        return {
            newPassword: [
                { required: true, message: t('请输入密码'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('新密码必须包含5至15位字母和数字的组合'),
                    trigger: 'blur',
                },
            ],
            confirmPassword: [
                { required: true, message: t('请确认密码'), trigger: ['blur', 'input'] },
                {
                    validator: (rule: FormItemRule, value: string) => value === params.value.newPassword,
                    message: t('确认密码必须与新密码保持一致'),
                    trigger: 'input',
                },
            ],
        };
    });

    const resetPassword = async () => {
        setLoading(true);
        try {
            await putchangePassword({ params: params.value });
            await addDynamicRoutes();
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            userStore.setFirstTime(false);
            showModal.value = false;
            if (query.redirect) {
                const path = query.redirect as string;
                Reflect.deleteProperty(query, 'redirect');
                router.push({ path, query });
            } else {
                router.push('/home');
            }
        } finally {
            setLoading(false);
        }
    };

    const hide = () => {
        initParams();
        userStore.setFirstTime(false, true);
    };

    watch(
        () => userStore.getFirstTime,
        n => {
            if (n) {
                showModal.value = true;
                params.value.oldPassword = userStore.getOldPassWord;
            }
        },
    );
</script>

<template>
    <CustomModal :title="$t('修改密码')" v-model:show="showModal" :on-after-leave="hide" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="resetPassword">
            <div class="flex w-100% justify-center items-center mb-10 color-#d03030">
                {{ $t('首次登录需要修改密码') }}
            </div>
            <n-form-item :label="$t('新密码')" path="newPassword">
                <n-input
                    type="password"
                    v-model:value="params.newPassword"
                    :placeholder="$t('5-15个字母和数字')"
                    show-password-on="click"
                    @keydown.enter="submit"
                    :maxlength="15">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </n-input>
            </n-form-item>
            <n-form-item :label="$t('确认密码')" path="confirmPassword">
                <n-input
                    type="password"
                    v-model:value="params.confirmPassword"
                    :placeholder="$t('5-15个字母和数字')"
                    @keydown.enter="submit"
                    show-password-on="click"
                    :maxlength="15">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </n-input>
            </n-form-item>
        </CustomForm>
        <template #footer>
            <n-space justify="center">
                <n-button type="success" @click="submit" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('确定') }}
                </n-button>
            </n-space>
        </template>
    </CustomModal>
</template>

<style lang="scss" scoped></style>
