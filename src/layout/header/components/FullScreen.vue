<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-02-26 10:15:10
 * @LastEditors: Disha
 * @LastEditTime: 2024-06-26 15:36:59
 * @FilePath: \kk-merchant-web-vue\src\layout\header\components\FullScreen.vue
-->
<script setup lang="ts">
    import { useFullscreen } from '@vueuse/core';

    const { isFullscreen, toggle } = useFullscreen();
</script>

<template>
    <n-icon class="ml-10 cursor-pointer" size="20" @click="toggle">
        <TheIcon icon="ant-design:fullscreen-exit-outlined" :size="20" v-if="isFullscreen" />
        <TheIcon icon="ant-design:fullscreen-outlined" :size="20" v-else />
    </n-icon>
</template>
