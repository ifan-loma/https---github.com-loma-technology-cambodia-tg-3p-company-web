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
            {{ $t('kk_management') }}
        </h2>
    </router-link>
</template>
