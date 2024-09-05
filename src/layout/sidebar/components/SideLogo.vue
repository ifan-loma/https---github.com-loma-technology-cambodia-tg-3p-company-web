<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-02-26 10:15:10
 * @LastEditors: your name
 * @LastEditTime: 2024-07-29 19:43:59
 * @FilePath: \kk-merchant-web-vue\src\layout\sidebar\components\SideLogo.vue
-->
<script setup lang="ts">
    import { useThemeStore } from '@/store';

    const themeStore = useThemeStore();
</script>

<template>
    <router-link class="h-60 f-c-c flex-col mt-15" to="/">
        <img src="@/assets/images/logo.png" class="w-42" alt="logo" />
        <h2
            v-show="!themeStore.sider.collapsed"
            class="ml-4 color-primary text-16 font-bold max-w-150 flex-shrink-0 line-clamp-1"
            :class="{ 'color-#ffffff': themeStore.menuBgColor !== '#ffffff' }">
            {{ $t('kk_merchant') }}
        </h2>
    </router-link>
</template>
