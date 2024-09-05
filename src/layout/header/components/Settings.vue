<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-06-26 15:36:14
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-03 10:01:31
 * @FilePath: \kk-merchant-web-vue\src\layout\header\components\Settings.vue
-->

<script setup lang="ts">
    import SettingBar from '../setting/index.vue';
    import { useThemeStore } from '@/store';

    const themeStore = useThemeStore();
</script>

<template>
    <n-icon class="ml-20 cursor-pointer" size="20" @click="themeStore.toggleCollapsedSetting()">
        <TheIcon icon="ant-design:setting-outlined" :size="20" />
    </n-icon>

    <n-drawer
        :width="themeStore.settingSlider.width"
        :auto-focus="false"
        v-model:show="themeStore.settingSlider.collapsed"
        placement="right"
        display-directive="show"
        @mask-click="themeStore.setCollapsedSetting(false)">
        <n-drawer-content closable>
            <template #header>{{ $t('project_configuration') }}</template>
            <SettingBar />
        </n-drawer-content>
    </n-drawer>
</template>
