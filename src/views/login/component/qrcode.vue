<script setup lang="ts">
    import type { FormRules, FormInst } from 'naive-ui';

    import { useLoading } from '@/hooks';

    import { addDynamicRoutes } from '@/router';

    import { useUserStore, usePermissionStore } from '@/store';

    interface Emits {
        (e: 'switchComponent', val: number): void;
    }

    const emit = defineEmits<Emits>();

    const router = useRouter();
    const { t } = useI18n();
    const { loading, setLoading } = useLoading();

    const userStore = useUserStore();
    const permissionStore = usePermissionStore();
    const route = useRoute();
    const query = route.query;
    const params = ref<any>({
        googleCode: '',
        username: userStore.username,
        password: userStore.password,
        grant_type: 'password',
        account_type: 'MERCHANT',
        deviceId: userStore.deviceId,
        merchant_code: userStore.merchant_code,
    });

    const formRef = ref<FormInst | null>(null);

    const rules = computed<FormRules>(() => {
        return {
            googleCode: [
                { required: true, message: t('请输入验证码'), trigger: ['blur', 'input'] },
                { pattern: /^\d{6}$/, message: t('验证码应为 6 位数字'), trigger: 'blur' },
            ],
        };
    });

    const login = async () => {
        setLoading(true);
        try {
            await userStore.twoWayLogin(params.value);
            await addDynamicRoutes();
            window.$notification?.success({ title: t('登录成功'), duration: 1000 });
            if (query.redirect) {
                const path = query.redirect as string;
                Reflect.deleteProperty(query, 'redirect');
                router.push({ path, query });
            } else {
                router.push(permissionStore.menus[0].path);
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

    const handleBack = () => {
        emit('switchComponent', 0);
        userStore.logout();
    };
</script>

<template>
    <n-form ref="formRef" label-placement="left" :rules="rules" :model="params">
        <n-form-item class="f-c-c mb-30" v-show="userStore.qrcode">
            <n-image color="#18a058" width="150" height="150" :src="userStore.qrcode" />
        </n-form-item>
        <n-form-item path="googleCode">
            <CustomInput
                v-model:value="params.googleCode"
                class="text-16 items-center h-45 pl-5"
                :placeholder="$t('请输入6位谷歌验证码')"
                :maxlength="6"
                @keydown.enter="handleLogin">
                <template #prefix>
                    <TheIcon icon="ant-design:google-outlined" :size="18" />
                </template>
            </CustomInput>
        </n-form-item>
        <div class="flex justify-between">
            <n-button class="w-48%" @click="handleBack">
                {{ $t('返回登录') }}
            </n-button>
            <n-button class="w-48%" :loading="loading" type="primary" @click="handleLogin">
                {{ $t('登录') }}
            </n-button>
        </div>
    </n-form>
</template>
