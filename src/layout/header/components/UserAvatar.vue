<script setup lang="ts">
    import { useUserStore } from '@/store';

    import { renderIcon } from '@/utils';

    import resetPassword from './resetPassword.vue';

    const userStore = useUserStore();

    const { t } = useI18n();

    const show = ref(false);

    const options = computed(() => [
        {
            label: t('change_password'),
            key: 'reset',
            icon: renderIcon('ant-design:security-scan-outlined', { size: 18 }),
        },
        {
            label: t('logout'),
            key: 'logout',
            icon: renderIcon('ant-design:login-outlined', { size: 18 }),
        },
    ]);

    function handleSelect(key: string) {
        if (key === 'logout') {
            window.$dialog?.error({
                content: t('confirm_logout') + '?',
                title: t('prompt'),
                positiveText: t('confirm'),
                negativeText: t('cancel'),
                async onPositiveClick() {
                    userStore.logout();
                    window.$notification?.success({ title: `${t('logged_out')}!`, duration: 1000 });
                },
            });
        } else show.value = true;
    }
</script>

<template>
    <n-dropdown :options="options" @select="handleSelect">
        <div flex items-center cursor-pointer class="ml-10">
            <SvgIcon name="avatar" size="30" class="mr-10 ml-10"></SvgIcon>
            <span hidden sm:block>{{ userStore.getUserName }}</span>
        </div>
    </n-dropdown>
    <resetPassword v-model:show="show" />
</template>
