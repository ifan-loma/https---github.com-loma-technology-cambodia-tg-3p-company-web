<script lang="ts" setup>
    import { SIDE_BAR_BG_COLOR_LIST } from '@/constant';
    import { useThemeStore } from '@/store';
    import { ToggleTheme } from '@/views/login/component';
    const themeStore = useThemeStore();
</script>

<template>
    <n-divider title-placement="center">{{ $t('Overall_style') }}</n-divider>
    <ToggleTheme />
    <n-divider title-placement="center">{{ $t('Menu_background_color') }}</n-divider>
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
