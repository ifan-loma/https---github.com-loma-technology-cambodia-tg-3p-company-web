<!--
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-03-26 16:09:03
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\layout\header\index.vue
-->
<script setup lang="ts">
    import MenuCollapse from './components/MenuCollapse.vue';
    import BreadCrumb from './components/BreadCrumb.vue';
    import ToggleLang from './components/ToggleLang.vue';
    import FullScreen from './components/FullScreen.vue';
    import UserAvatar from './components/UserAvatar.vue';
</script>

<template>
    <div flex items-center>
        <MenuCollapse />
        <BreadCrumb ml-15 hidden sm:block />
    </div>
    <div class="ml-auto flex items-center">
        <ToggleLang />
        <FullScreen />
        <UserAvatar />
    </div>
</template>
