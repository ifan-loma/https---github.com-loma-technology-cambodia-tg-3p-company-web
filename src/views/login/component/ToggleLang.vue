<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-07-29 19:33:31
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\login\component\ToggleLang.vue
-->
<script lang="tsx" setup>
    import { useLangStore } from '@/store';

    import { loadLocaleMessages } from '@/locales';
    import { TheIcon } from '~/src/components/custom';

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
        if (langStore.getLanguage !== key) {
            language.value = key;
            loadLocaleMessages(key);
            location.reload();
        }
    };
</script>
<template>
    <n-dropdown :options="options" trigger="hover" :value="language" :on-select="handleSelect">
        <TheIcon class="cursor-pointer" icon="ant-design:translation-outlined" :size="24" />
    </n-dropdown>
</template>
