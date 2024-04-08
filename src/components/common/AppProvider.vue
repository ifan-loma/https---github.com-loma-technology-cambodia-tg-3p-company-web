<script setup lang="ts">
    import { zhCN, dateZhCN, enUS, dateEnUS } from 'naive-ui';

    import { useThemeStore, useLangStore, useUserStore } from '@/store';
    import { useDevice } from '@/hooks';

    const themeStore = useThemeStore();
    const langStore = useLangStore();
    const userStore = useUserStore();
    const route = useRoute();

    const localeMode = langStore.getLanguage === 'zh' ? zhCN : enUS;
    const dateTimelocaleMode = langStore.getLanguage === 'zh' ? dateZhCN : dateEnUS;

    function handleWindowResize() {
        themeStore.setIsMobile(document.body.offsetWidth <= 640);
    }

    const setUserDeviceId = async () => {
        try {
            const deviceId = await useDevice();
            userStore.setDeviceId(deviceId as string);
        } catch (error) {
            console.error('Error setting device ID:', error);
        }
    };

    onMounted(() => {
        handleWindowResize();
        setUserDeviceId();
        window.addEventListener('resize', handleWindowResize);
    });

    onBeforeUnmount(() => {
        window.removeEventListener('resize', handleWindowResize);
    });

    watch(
        () => route.path,
        n => {
            if (n === '/login') window.$dialog?.destroyAll();
        },
    );
</script>

<template>
    <n-config-provider wh-full :locale="localeMode" :date-locale="dateTimelocaleMode">
        <slot />
    </n-config-provider>
</template>
