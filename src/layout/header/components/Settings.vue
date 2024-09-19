<script setup lang="ts">
    import { useThemeStore } from '@/store';
    import SettingBar from '../setting/index.vue';

    const themeStore = useThemeStore();
</script>

<template>
    <n-icon class="ml-20 cursor-pointer" size="20" @click="themeStore.toggleCollapsedSetting()">
        <TheIcon icon="ant-design:setting-outlined" :size="20" />
    </n-icon>
    <n-drawer
        width="400"
        :auto-focus="false"
        v-model:show="themeStore.settingSlider.collapsed"
        placement="right"
        display-directive="show"
        @mask-click="themeStore.setCollapsedSetting(false)">
        <n-drawer-content closable>
            <template #header>{{ $t('System_Configs') }}</template>
            <SettingBar />
        </n-drawer-content>
    </n-drawer>
</template>
