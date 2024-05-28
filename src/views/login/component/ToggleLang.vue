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
    <div class="right-40 absolute overflow-hidden">
        <n-dropdown :options="options" trigger="hover" :value="language" :on-select="handleSelect">
            <n-button tertiary circle type="info">
                <template #icon>
                    <TheIcon class="cursor-pointer rounded-50 overflow-hidden" icon="ant-design:translation-outlined" :size="22" />
                </template>
            </n-button>
        </n-dropdown>
    </div>
</template>
