<script setup lang="ts">
    import type { FormInst, FormRules } from 'naive-ui';

    import { useLoading } from '@/hooks';

    import { addDynamicRoutes } from '@/router';

    import { usePermissionStore, useUserStore } from '@/store';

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
        grantType: 'password',
        accountType: 'MERCHANT',
        deviceId: userStore.deviceId,
        merchantCode: userStore.merchantCode,
    });

    const formRef = ref<FormInst | null>(null);

    const rules = computed<FormRules>(() => {
        return {
            googleCode: [
                { required: true, message: t('please_enter_verification'), trigger: ['blur', 'input'] },
                { pattern: /^\d{6}$/, message: t('verification_code'), trigger: 'blur' },
            ],
        };
    });

    const login = async () => {
        setLoading(true);
        try {
            await userStore.twoWayLogin(params.value);
            await addDynamicRoutes();
            window.$notification?.success({ title: t('login_successful'), duration: 1000 });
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
    <div>
        <h2 class="mb-12 text-20 font-bold text-center xl:text-28 enter-x dark:text-#fff">
            {{ $t('google_verification_code') }}
        </h2>
        <n-form ref="formRef" label-placement="left" :rules="rules" :model="params" class="px-16 enter-x w-full">
            <n-form-item class="f-c-c mb-25" v-if="userStore.isQrRequired.toString() === '0'">
                <n-space justify="center">
                    <n-image width="150" height="150" :src="userStore.qrUrl" />
                    <span>{{ userStore.secretCode }}</span>
                </n-space>
            </n-form-item>
            <n-form-item path="googleCode">
                <CustomInput
                    v-model:value="params.googleCode"
                    class="text-16 h-44 f-c-c rounded-8"
                    :placeholder="$t('please_enter_the_6-digit')"
                    :maxlength="6"
                    @keydown.enter="handleLogin">
                    <template #prefix>
                        <TheIcon icon="ant-design:google-outlined" :size="18" />
                    </template>
                </CustomInput>
            </n-form-item>
            <div class="flex justify-between">
                <n-button class="w-48% rounded-8 text-16 h-44 f-c-c" @click="handleBack">
                    {{ $t('return_to') }}
                </n-button>
                <n-button class="w-48% rounded-8 text-16 h-44 f-c-c dark:text-#fff" :loading="loading" type="info" @click="handleLogin">
                    {{ $t('login') }}
                </n-button>
            </div>
        </n-form>
    </div>
</template>
