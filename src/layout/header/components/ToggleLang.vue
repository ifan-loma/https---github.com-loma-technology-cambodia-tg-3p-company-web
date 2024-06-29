<!--
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: Disha
 * @LastEditTime: 2024-06-26 15:35:50
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\layout\header\components\ToggleLang.vue
-->
<script lang="tsx" setup>
    import { useLangStore } from '@/store';

    import { TheIcon } from '@/components/custom';
    import { loadLocaleMessages } from '@/locales';

    const langStore = useLangStore();

    const language = ref(langStore.getLanguage || 'zh');

    const options = [
        {
            label: '中文',
            key: 'zh',
            icon: () => {
                return <TheIcon class="cursor-pointer" icon="flagpack:cn" size={22} />;
            },
        },
        {
            label: 'English',
            key: 'en',
            icon: () => {
                return <TheIcon class="cursor-pointer" icon="flagpack:gb-nir" size={22} />;
            },
        },
    ];

    const handleSelect = (key: string) => {
        language.value = key;
        loadLocaleMessages(key);
        location.reload();
    };
</script>
<template>
    <n-dropdown :options="options" trigger="hover" :value="language" :on-select="handleSelect">
        <TheIcon class="cursor-pointer" icon="ant-design:translation-outlined" :size="220" />
    </n-dropdown>
</template>
