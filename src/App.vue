<!--
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-03-26 16:18:13
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\App.vue
-->
<script setup lang="ts">
    import { useGlobalEvents } from '@/hooks';

    useGlobalEvents();
</script>

<template>
    <AppProvider>
        <router-view v-slot="{ Component }">
            <component :is="Component" />
        </router-view>
    </AppProvider>
</template>
