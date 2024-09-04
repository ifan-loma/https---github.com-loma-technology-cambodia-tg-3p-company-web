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
                { required: true, message: t('please_enter_password'), trigger: ['blur', 'input'] },
                {
                    pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,15}$/,
                    message: t('the_new_password'),
                    trigger: 'blur',
                },
            ],
            confirmPassword: [
                { required: true, message: t('please_confirm'), trigger: ['blur', 'input'] },
                {
                    validator: (rule: FormItemRule, value: string) => value === params.value.newPassword,
                    message: t('the_confirmation'),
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
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
    <CustomModal :title="$t('change_password')" v-model:show="showModal" :on-after-leave="hide" class="w-500">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="resetPassword">
            <div class="flex w-100% justify-center items-center mb-10 color-#d03030">
                {{ $t('first_login') }}
            </div>
            <n-form-item :label="$t('new_password')" path="newPassword">
                <n-input
                    type="password"
                    v-model:value="params.newPassword"
                    :placeholder="$t('5-15_letters')"
                    show-password-on="click"
                    @keydown.enter="submit"
                    :maxlength="15">
                    <template #prefix>
                        <TheIcon icon="ant-design:lock-outlined" :size="18" />
                    </template>
                </n-input>
            </n-form-item>
            <n-form-item :label="$t('confirmation_password')" path="confirmPassword">
                <n-input
                    type="password"
                    v-model:value="params.confirmPassword"
                    :placeholder="$t('5-15_letters')"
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
                    {{ $t('confirm_') }}
                </n-button>
            </n-space>
        </template>
    </CustomModal>
</template>

<style lang="scss" scoped></style>
