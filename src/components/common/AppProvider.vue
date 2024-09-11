<script setup lang="ts">
    import { useThemeStore, useUserStore, useLangStore } from '@/store';
    import FingerprintJS from '@fingerprintjs/fingerprintjs';
    import { useCssVar } from '@vueuse/core';
    import { kebabCase } from 'lodash-es';
    import type { GlobalThemeOverrides } from 'naive-ui';
    import { dateEnUS, dateZhCN, enUS, zhCN } from 'naive-ui';

    type ThemeVars = Exclude<GlobalThemeOverrides['common'], undefined>;
    type ThemeVarsKeys = keyof ThemeVars;
    const themeStore = useThemeStore();
    const userStore = useUserStore();
    const langStore = useLangStore();

    const localeMode = langStore.getLanguage === 'zh-CN' ? zhCN : enUS;
    const dateTimelocaleMode = langStore.getLanguage === 'zh-CN' ? dateZhCN : dateEnUS;

    watch(
        () => themeStore.naiveThemeOverrides.common,
        common => {
            for (const key in common) {
                useCssVar(`--${kebabCase(key)}`, document.documentElement).value = common[key as ThemeVarsKeys] || '';
                if (key === 'primaryColor') window.localStorage.setItem('__THEME_COLOR__', common[key as ThemeVarsKeys] || '');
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
            const fp = await FingerprintJS.load();
            const result = await fp.get();
            userStore.setDeviceId(result.visitorId);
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
