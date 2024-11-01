<script setup lang="ts">
    import { useThemeStore } from '@/store';
    import AppMain from './AppMain.vue';
    import AppHeader from './header/index.vue';
    import SideBar from './sidebar/index.vue';
    import AppTab from './tab/index.vue';
    const themeStore = useThemeStore();

    window.addEventListener('resize', (e: any) => {
        themeStore.setCollapsed(e.currentTarget.innerWidth < 998);
    });
</script>

<template>
    <n-layout has-sider wh-full>
        <n-layout-sider
            v-if="!themeStore.isMobile"
            bordered
            collapse-mode="width"
            :collapsed-width="themeStore.sider.collapsedWidth"
            :width="themeStore.sider.width"
            :native-scrollbar="false"
            :style="{ backgroundColor: themeStore.darkMode ? '' : themeStore.menuBgColor }"
            :collapsed="themeStore.sider.collapsed">
            <SideBar />
        </n-layout-sider>
        <n-drawer
            v-else
            :width="themeStore.sider.width"
            :mask-closable="false"
            :auto-focus="false"
            :show="!themeStore.sider.collapsed"
            placement="left"
            display-directive="show"
            :style="{ backgroundColor: themeStore.darkMode ? '' : themeStore.menuBgColor }"
            @mask-click="themeStore.setCollapsed(true)">
            <SideBar />
        </n-drawer>

        <article flex-1 flex-col overflow-hidden>
            <header class="global-header" px-15 border-b flex items-center :style="`height: ${themeStore.header.height}px`">
                <AppHeader />
            </header>
            <section class="mt-5" border-b hidden sm:block>
                <AppTab />
            </section>
            <section flex-1 overflow-hidden>
                <AppMain />
            </section>
        </article>
    </n-layout>
</template>
