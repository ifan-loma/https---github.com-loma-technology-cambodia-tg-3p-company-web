<script setup lang="ts">
    import BreadCrumb from './components/BreadCrumb.vue';
    import FullScreen from './components/FullScreen.vue';
    import Lang from './components/Lang.vue';
    import MenuCollapse from './components/MenuCollapse.vue';
    import Settings from './components/Settings.vue';
    import UserAvatar from './components/UserAvatar.vue';
    import Notice from './components/notice.vue';
</script>

<template>
    <div flex items-center>
        <MenuCollapse />
        <BreadCrumb ml-15 hidden sm:block />
    </div>
    <div class="ml-auto flex items-center">
        <Notice />
        <Lang />
        <FullScreen />
        <UserAvatar />
        <Settings />
    </div>
</template>
