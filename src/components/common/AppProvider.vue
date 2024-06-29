<script setup lang="ts">
    import { zhCN, dateZhCN, enUS, dateEnUS } from 'naive-ui';
    import type { GlobalThemeOverrides } from 'naive-ui';
    import { useThemeStore, useLangStore, useUserStore } from '@/store';
    import { useDevice } from '@/hooks';
    import { kebabCase } from 'lodash-es';

    type ThemeVars = Exclude<GlobalThemeOverrides['common'], undefined>;
    type ThemeVarsKeys = keyof ThemeVars;

    const themeStore = useThemeStore();
    const langStore = useLangStore();
    const userStore = useUserStore();
    const route = useRoute();

    const localeMode = langStore.getLanguage === 'zh' ? zhCN : enUS;
    const dateTimelocaleMode = langStore.getLanguage === 'zh' ? dateZhCN : dateEnUS;

    watch(
        () => themeStore.naiveThemeOverrides.common,
        common => {
            for (const key in common) {
                useCssVar(`--${kebabCase(key)}`, document.documentElement).value = common[key as ThemeVarsKeys] || '';
                if (key === 'primaryColor') window.localStorage.setItem('__THEME_COLOR__', common[key as ThemeVarsKeys] || '');
                // localStorage.getItem('darkMode') === 'true' ? themeStore.toggleDarkModeDefault(true) : '';
            }
        },
        { immediate: true },
    );

    watch(
        () => themeStore.darkMode,
        newValue => {
            if (newValue) document.documentElement.classList.add('dark');
            else document.documentElement.classList.remove('dark');
        },
        {
            immediate: true,
        },
    );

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
    <n-config-provider
        wh-full
        :theme-overrides="themeStore.naiveThemeOverrides"
        :theme="themeStore.naiveTheme"
        :locale="localeMode"
        :date-locale="dateTimelocaleMode">
        <slot />
    </n-config-provider>
</template>
