<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-02-26 10:15:10
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-03 10:42:49
 * @FilePath: \kk-merchant-web-vue\src\layout\sidebar\components\SideLogo.vue
-->
<script setup lang="ts">
    import { useThemeStore } from '@/store';

    const title = import.meta.env.VITE_APP_TITLE;

    const themeStore = useThemeStore();
</script>

<template>
    <router-link class="h-60 f-c-c" to="/">
        <img src="@/assets/images/logo.png" class="w-42" alt="logo" />
        <h2
            v-show="!themeStore.sider.collapsed"
            class="ml-10 color-primary text-16 font-bold max-w-150 flex-shrink-0"
            :class="{ 'color-#ffffff': themeStore.menuBgColor !== '#ffffff' }">
            {{ title }}
        </h2>
    </router-link>
</template>
