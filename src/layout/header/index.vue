<script setup lang="ts">
    import ToggleLang from '@/components/ToggleLang/index.vue';
    import BreadCrumb from './components/BreadCrumb.vue';
    import FullScreen from './components/FullScreen.vue';
    import MenuCollapse from './components/MenuCollapse.vue';
    import Settings from './components/Settings.vue';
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
        <Settings />
        <UserAvatar />
    </div>
</template>
