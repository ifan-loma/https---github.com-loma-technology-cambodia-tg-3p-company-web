<script setup lang="ts">
    import { useThemeStore } from '@/store';

    const title = import.meta.env.VITE_APP_TITLE;

    const themeStore = useThemeStore();
</script>

<template>
    <router-link class="h-60 f-c-c" to="/">
        <img src="@/assets/images/logo.png" class="w-42" alt="logo" />
        <h2 v-show="!themeStore.sider.collapsed" class="ml-10 color-primary text-16 font-bold max-w-150 flex-shrink-0">
            {{ title }}
        </h2>
    </router-link>
</template>
