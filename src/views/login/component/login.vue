<script lang="ts" setup>
    import type { FormInst, FormRules } from 'naive-ui';

    import { useUserStore } from '@/store';

    import { addDynamicRoutes } from '@/router';

    import { useLoading } from '@/hooks';

    interface Emits {
        (e: 'switchComponent', val: number): void;
    }

    const emit = defineEmits<Emits>();

    const userStore = useUserStore();

    const { t } = useI18n();

    const { loading, setLoading } = useLoading();

    const route = useRoute();
    const router = useRouter();
    const query = route.query;

    const loginInfo = ref<Request_API.loginParams>({
        username: '',
        password: '',
        merchant_code: '',
        grant_type: 'password',
        account_type: 'MERCHANT',
        deviceId: userStore.deviceId,
        login_area: userStore.region,
    });

    const formRef = ref<FormInst | null>(null);

    const rules = {
        username: [{ required: true, message: t('请输入账号'), trigger: ['blur', 'input'] }],
        merchant_code: [
            {
                required: true,
                message: t('请输入商户代码'),
                trigger: ['blur', 'input'],
            },
            {
                pattern: /^.{6}$/,
                message: t('商户代码应为6位数字'),
                trigger: 'input',
            },
        ],
        password: [
            { required: true, message: t('请输入密码'), trigger: ['blur', 'input'] },
            { min: 5, message: t('密码长度不能小于5'), trigger: 'blur' },
            { max: 15, message: t('密码长度不能大于15'), trigger: 'blur' },
        ],
    };

    const login = async () => {
        setLoading(true);
        try {
            const res = await userStore.login(loginInfo.value);
            if (!res) {
                await addDynamicRoutes();
                window.$notification?.success({ title: t('登录成功'), duration: 1000 });
                if (query.redirect) {
                    const path = query.redirect as string;
                    Reflect.deleteProperty(query, 'redirect');
                    router.push({ path, query });
                } else {
                    router.push('/');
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

    watch([() => userStore.region, () => userStore.deviceId], () => {
        loginInfo.value.login_area = userStore.region;
        loginInfo.value.deviceId = userStore.deviceId;
    });
</script>

<template>
    <n-form ref="formRef" :rules="rules" :model="loginInfo" label-placement="left" class="mt-20">
        <n-form-item path="username">
            <CustomInput
                v-model:value="loginInfo.username"
                autofocus
                class="text-16 items-center h-45 pl-5"
                :placeholder="$t('请输入账号')"
                :minlength="5"
                :maxlength="15"
                @keydown.enter="handleLogin">
                <template #prefix>
                    <TheIcon icon="ant-design:user-outlined" :size="18" />
                </template>
            </CustomInput>
        </n-form-item>
        <n-form-item path="password">
            <CustomInput
                v-model:value="loginInfo.password"
                class="text-16 items-center h-45 pl-5"
                type="password"
                show-password-on="click"
                :placeholder="$t('请输入密码')"
                :minlength="5"
                :maxlength="15"
                @keydown.enter="handleLogin">
                <template #prefix>
                    <TheIcon icon="ant-design:lock-outlined" :size="18" />
                </template>
            </CustomInput>
        </n-form-item>
        <n-form-item path="merchant_code">
            <CustomInput
                v-model:value="loginInfo.merchant_code"
                autofocus
                class="text-16 items-center h-45 pl-5"
                :placeholder="$t('6位数字代码')"
                :maxlength="6"
                @keydown.enter="handleLogin">
                <template #prefix>
                    <TheIcon icon="ant-design:safety-certificate-twotone" :size="18" />
                </template>
            </CustomInput>
        </n-form-item>
        <n-button class="w-full h-44 text-16" type="primary" :loading="loading" @click="handleLogin">{{ $t('登录') }}</n-button>
    </n-form>
</template>

<style lang="scss" scoped></style>
