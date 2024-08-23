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
