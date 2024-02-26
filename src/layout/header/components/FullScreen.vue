<script setup lang="ts">
    import { useFullscreen } from '@vueuse/core';

    const { isFullscreen, toggle } = useFullscreen();
</script>

<template>
    <n-icon class="ml-10 cursor-pointer" size="24" @click="toggle">
        <TheIcon icon="ant-design:fullscreen-exit-outlined" :size="24" v-if="isFullscreen" />
        <TheIcon icon="ant-design:fullscreen-outlined" :size="24" v-else />
    </n-icon>
</template>
