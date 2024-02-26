<script setup lang="ts">
    import { useThemeStore } from '@/store';

    const themeStore = useThemeStore();
</script>

<template>
    <n-icon size="20" cursor-pointer @click="themeStore.toggleCollapsed()" class="cursor-pointer">
        <TheIcon icon="ant-design:menu-fold-outlined" :size="22" v-if="themeStore.sider.collapsed" />
        <TheIcon icon="ant-design:menu-unfold-outlined" :size="22" v-else />
    </n-icon>
</template>
