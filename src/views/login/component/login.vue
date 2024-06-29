<script lang="ts" setup>
    import type { FormInst } from 'naive-ui';

    import { useUserStore, usePermissionStore } from '@/store';

    import { addDynamicRoutes } from '@/router';

    import { useLoading } from '@/hooks';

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
        username: '',
        password: '',
        merchant_code: '',
        grant_type: 'password',
        account_type: 'MERCHANT',
        deviceId: userStore.deviceId,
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
        <h2 class="mb-12 text-20 font-bold text-center xl:text-28 enter-x dark:text-#fff">
            {{ $t('登录') }}
        </h2>
        <n-form ref="formRef" :rules="rules" :model="loginInfo" label-placement="left" class="px-16 enter-x w-full">
            <n-form-item path="username">
                <n-input
                    v-model:value="loginInfo.username"
                    autofocus
                    class="text-16 h-44 f-c-c rounded-8"
    <n-config-provider :theme="null">
        <n-form ref="formRef" :rules="rules" :model="loginInfo" label-placement="left" class="mt-10">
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
                </n-input>
            </n-form-item>
            <n-form-item path="password">
                <n-input
                    v-model:value="loginInfo.password"
                    class="text-16 h-44 f-c-c rounded-8"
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
                </n-input>
            </n-form-item>
            <n-form-item path="merchant_code">
                <n-input
                    v-model:value="loginInfo.merchant_code"
                    autofocus
                    class="text-16 h-44 f-c-c rounded-8"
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
                </n-input>
            </n-form-item>
            <n-button class="w-full h-44 text-16 rounded-8 dark:text-#fff" type="info" :loading="loading" @click="handleLogin">
                {{ $t('登录') }}
            </n-button>
        </n-form>
    </div>
                </CustomInput>
            </n-form-item>
            <n-button class="w-full h-44 text-16" type="info" :loading="loading" @click="handleLogin">{{ $t('登录') }}</n-button>
        </n-form>
    </n-config-provider>
</template>

<style lang="scss" scoped></style>
