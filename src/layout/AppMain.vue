<!--
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-04-15 09:35:20
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\layout\AppMain.vue
-->
<script setup lang="ts">
    import { useAppStore, useKeepAliveStore } from '@/store';

    import { isDevelopment } from '@/utils';

    const appStore = useAppStore();
    const keepAliveStore = useKeepAliveStore();
</script>

<template>
    <router-view v-slot="{ Component, route }">
        <transition name="scale" :mode="isDevelopment() ? undefined : 'out-in'" appear>
            <keep-alive :include="keepAliveStore.getkeepAliveList" v-if="appStore.reloadFlag">
                <component :is="Component" :key="route.path" :class="`${route.name?.toString()}page`" />
            </keep-alive>
        </transition>
    </router-view>
</template>
