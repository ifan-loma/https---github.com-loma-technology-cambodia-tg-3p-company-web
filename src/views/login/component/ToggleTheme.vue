<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-06-26 15:49:10
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-01 11:13:29
 * @FilePath: \kk-merchant-web-vue\src\views\login\component\ToggleTheme.vue
-->
<script lang="ts" setup>
    import { useThemeStore } from '@/store';
    import SvgIcon from '@/components/custom/SvgIcon.vue';
    const theme = useThemeStore();
</script>

<template>
    <div :class="theme.darkMode ? 'toogle-theme-dark' : ''" class="toogle-theme m-auto" @click="theme.toggleDarkMode()">
        <div :class="`toogle-theme-inner`"></div>
        <SvgIcon size="14" name="sun" />
        <SvgIcon size="14" name="moon" />
    </div>
</template>

<style lang="scss" scoped>
    .toogle-theme {
        display: flex;
        position: relative;
        align-items: center;
        justify-content: space-between;
        width: 50px;
        height: 26px;
        margin-left: auto;
        padding: 0 6px;
        border-radius: 30px;
        background-color: #151515;
        cursor: pointer;

        .toogle-theme-inner {
            position: absolute;
            z-index: 1;
            width: 18px;
            height: 18px;
            transition: transform 0.5s, background-color 0.5s;
            border-radius: 50%;
            background-color: #fff;
            will-change: transform;
        }
    }
    .toogle-theme-dark {
        border: 1px solid rgb(196 188 188);
        .toogle-theme-inner {
            transform: translateX(calc(100% + 2px));
        }
    }
</style>
