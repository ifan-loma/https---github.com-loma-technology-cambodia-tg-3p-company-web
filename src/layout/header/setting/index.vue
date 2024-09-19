<script lang="ts" setup>
    import { useThemeStore } from '@/store';
    import { ToggleTheme } from '@/views/login/component';
    const themeStore = useThemeStore();

    const changeColor = (color: string) => {
        themeStore.toggleMenuBgColor(color);
        window.location.reload();
    };
</script>

<template>
    <n-divider title-placement="center">{{ $t('Overall_style') }}</n-divider>
    <ToggleTheme />
    <n-divider title-placement="center">{{ $t('Menu_background_color') }}</n-divider>
    <div class="flex justify-between">
        <n-color-picker show-preview :actions="['confirm']" @confirm="(color:any)=>changeColor(color)" />
    </div>
</template>

<style lang="scss" scoped>
    .border-class-active {
        border: 1px solid #0b79ee;
    }
</style>
