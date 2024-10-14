<script lang="ts" setup>
    import type { FormInst } from 'naive-ui';

    import { usePermissionStore, useUserStore } from '@/store';

    import TypeIt from '@/components/ReTypeit';
    import { addDynamicRoutes } from '@/router';

    import { useLoading } from '@/hooks';
    import Motion from '../motion';

    interface Emits {
        (e: 'switchComponent', val: number): void;
    }

    const emit = defineEmits<Emits>();

    const userStore = useUserStore();
    const permissionStore = usePermissionStore();

    const { t } = useI18n();

    const { loading, setLoading } = useLoading();

    const route = useRoute();
    const router = useRouter();
    const query = route.query;

    const loginInfo = ref<Request_API.loginParams>({
        username: 'mchezai01',
        password: 'y20a5g1p',
        merchantCode: 'M54452',
        grantType: 'password',
        accountType: 'MERCHANT',
        deviceId: userStore.deviceId,
    });

    const formRef = ref<FormInst | null>(null);

    const rules = {
        username: [{ required: true, message: t('please_enter_account'), trigger: ['blur', 'input'] }],
        merchantCode: [
            {
                required: true,
                message: t('please_enter_merchant'),
                trigger: ['blur', 'input'],
            },
            {
                pattern: /^.{6}$/,
                message: t('merchant_code_should'),
                trigger: 'input',
            },
        ],
        password: [
            { required: true, message: t('please_enter_password'), trigger: ['blur', 'input'] },
            { min: 5, message: t('password_length'), trigger: 'blur' },
            { max: 15, message: t('password_length_cannot'), trigger: 'blur' },
        ],
    };

    const login = async () => {
        setLoading(true);
        try {
            const res = await userStore.login(loginInfo.value);
            if (!res) {
                await addDynamicRoutes();
                window.$notification?.success({ title: t('login_successful'), duration: 1000 });

                if (query.redirect) {
                    const path = query.redirect as string;
                    Reflect.deleteProperty(query, 'redirect');
                    router.push({ path, query });
                } else {
                    router.push(permissionStore.menus[0].path);
                }
            } else {
                emit('switchComponent', 1);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = () => {
        formRef.value?.validate(errors => {
            if (!errors) login();
        });
    };

    watch([() => userStore.deviceId], () => {
        loginInfo.value.deviceId = userStore.deviceId;
    });
</script>

<template>
    <div>
        <div class="flex-col items-center">
            <img src="@/assets/images/logo.png" class="w-75" alt="logo" />
            <Motion>
                <h2 class="text-#999 font-700 my-15">
                    <TypeIt :options="{ strings: [$t('kk_merchant')], cursor: false, speed: 100 }" />
                </h2>
            </Motion>
        </div>
        <n-form ref="formRef" :rules="rules" :model="loginInfo" label-placement="left" size="large">
            <Motion :delay="100">
                <n-form-item path="username">
                    <n-input
                        v-model:value="loginInfo.username"
                        autofocus
                        :placeholder="$t('account')"
                        :minlength="5"
                        :maxlength="32"
                        @keydown.enter="handleLogin">
                        <template #prefix>
                            <TheIcon icon="ant-design:user-outlined" :size="18" />
                        </template>
                    </n-input>
                </n-form-item>
            </Motion>
            <Motion :delay="150">
                <n-form-item path="password">
                    <n-input
                        v-model:value="loginInfo.password"
                        type="password"
                        show-password-on="click"
                        :placeholder="$t('password')"
                        :minlength="5"
                        :maxlength="15"
                        @keydown.enter="handleLogin">
                        <template #prefix>
                            <TheIcon icon="ant-design:lock-outlined" :size="18" />
                        </template>
                    </n-input>
                </n-form-item>
            </Motion>
            <Motion :delay="200">
                <n-form-item path="merchantCode">
                    <n-input
                        v-model:value="loginInfo.merchantCode"
                        autofocus
                        :placeholder="$t('merchant_code')"
                        :maxlength="6"
                        @keydown.enter="handleLogin">
                        <template #prefix>
                            <TheIcon icon="ant-design:safety-certificate-twotone" :size="18" />
                        </template>
                    </n-input>
                </n-form-item>
            </Motion>
            <Motion :delay="250">
                <n-button class="w-full dark:text-#fff" size="large" type="info" :loading="loading" @click="handleLogin">
                    {{ $t('login') }}
                </n-button>
            </Motion>
        </n-form>
    </div>
</template>

<style lang="scss" scoped></style>
