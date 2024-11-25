<script setup lang="ts">
    import { useLangStore, useThemeStore, useUserStore } from '@/store';
    import FingerprintJS from '@fingerprintjs/fingerprintjs';
    import {
        darkTheme,
        dateEnUS,
        dateJaJP,
        dateKoKR,
        dateRuRU,
        dateThTH,
        dateViVN,
        dateZhCN,
        dateZhTW,
        enUS,
        jaJP,
        koKR,
        ruRU,
        thTH,
        viVN,
        zhCN,
        zhTW,
    } from 'naive-ui';

    const themeStore = useThemeStore();
    const userStore = useUserStore();
    const langStore = useLangStore();

    const LOCALMODE = {
        'zh-CN': zhCN,
        'en-US': enUS,
        'ko-KR': koKR,
        'km-KH': enUS,
        'ja-JP': jaJP,
        'zh-TW': zhTW,
        'fil-PH': enUS,
        'ru-RU': ruRU,
        'th-TH': thTH,
        'vi-VN': viVN,
        'ms-MY': enUS,
    };

    const DATETIMELOCALEMODE = {
        'zh-CN': dateZhCN,
        'en-US': dateEnUS,
        'ko-KR': dateKoKR,
        'km-KH': dateEnUS,
        'ja-JP': dateJaJP,
        'zh-TW': dateZhTW,
        'fil-PH': dateEnUS,
        'ru-RU': dateRuRU,
        'th-TH': dateThTH,
        'vi-VN': dateViVN,
        'ms-MY': dateEnUS,
    };

    const localeMode = LOCALMODE[langStore.getLanguage];
    const dateTimelocaleMode = DATETIMELOCALEMODE[langStore.getLanguage];

    const theme = ref(themeStore.darkMode);

    watch(
        () => themeStore.darkMode,
        newValue => {
            theme.value = newValue;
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

    const lightThemeOverrides = computed(() => {
        return {
            common: {
                ...themeStore.naiveThemeOverrides.common,
                baseColor: '#ffffff',
            },
        };
    });

    const darkThemeOverrides = computed(() => {
        return {
            common: {
                baseColor: '#ffffff',
                ...themeStore.naiveThemeOverrides.common,
            },
        };
    });
</script>

<template>
    <n-config-provider
        wh-full
        :locale="localeMode"
        :date-locale="dateTimelocaleMode"
        :theme="theme ? darkTheme : null"
        :theme-overrides="!theme ? lightThemeOverrides : darkThemeOverrides">
        <slot />
    </n-config-provider>
</template>
