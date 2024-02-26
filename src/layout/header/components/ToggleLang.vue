<script lang="ts" setup>
    import { useLangStore } from '@/store';

    import { loadLocaleMessages } from '@/locales';

    const langStore = useLangStore();

    const language = ref(langStore.getLanguage || 'zh');

    const options = [
        {
            label: 'chinese',
            key: 'zh',
        },
        {
            label: 'english',
            key: 'en',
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
        <TheIcon class="cursor-pointer" icon="ant-design:translation-outlined" :size="22" />
    </n-dropdown>
</template>
