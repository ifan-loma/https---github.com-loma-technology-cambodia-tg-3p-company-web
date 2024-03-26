<script setup lang="ts">
    import { useAppStore, useKeepAliveStore } from '@/store';

    import { isDevelopment } from '@/utils';

    console.log(isDevelopment());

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
