<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-06-26 15:47:36
 * @LastEditors: Disha
 * @LastEditTime: 2024-06-26 15:50:17
 * @FilePath: \kk-merchant-web-vue\src\layout\setting\index.vue
-->

<script lang="ts" setup>
    import { ToggleTheme } from '@/views/login/component';
    import { useThemeStore } from '@/store';
    import { SIDE_BAR_BG_COLOR_LIST } from '@/constant';
    const themeStore = useThemeStore();
</script>

<template>
    <n-divider title-placement="center">{{ $t('theme') }}</n-divider>
    <ToggleTheme />
    <n-divider title-placement="center">{{ $t('menu_theme') }}</n-divider>
    <div class="flex justify-between">
        <div
            v-for="color in SIDE_BAR_BG_COLOR_LIST"
            :key="color"
            :style="{ backgroundColor: color }"
            class="w-20 h-20 rounded b-b-s cursor-pointer"
            @click="themeStore.toggleMenuBgColor(color)">
            <TheIcon :icon="themeStore.menuBgColor === color ? 'ant-design:check-outlined' : ''" :size="18" color="#ddd" />
        </div>
    </div>
</template>

<style lang="scss" scoped>
    .border-class-active {
        border: 1px solid #0b79ee;
    }
</style>
