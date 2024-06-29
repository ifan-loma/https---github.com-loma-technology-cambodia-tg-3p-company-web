<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-06-26 15:49:10
 * @LastEditors: Disha
 * @LastEditTime: 2024-06-26 15:49:13
 * @FilePath: \kk-merchant-web-vue\src\views\login\component\ToggleTheme.vue
-->

<script lang="ts" setup>
    import { CSSProperties } from 'vue';
    import { useThemeStore } from '@/store';
    const theme = useThemeStore();
    const railStyle = ({ focused, checked }: { focused: boolean; checked: boolean }) => {
        const style: CSSProperties = {
            background: checked ? '#000000' : '#18a058',
            boxShadow: focused ? `0 0 0 2px ${checked ? '#00000040' : '#18a05840'}` : undefined,
        };
        return style;
    };
</script>

<template>
    <n-switch :value="theme.darkMode" class="f-c-c" @update:value="theme.toggleDarkMode()" :rail-style="railStyle" size="medium">
        <template #checked-icon>
            <TheIcon icon="ant-design:moon-outlined" :size="18" />
        </template>
        <template #unchecked-icon>
            <TheIcon icon="ant-design:sun-outlined" :size="18" />
        </template>
    </n-switch>
</template>

<style lang="scss" scoped></style>
