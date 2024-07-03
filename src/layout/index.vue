<!--
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-03 10:04:32
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\layout\index.vue
-->
<script setup lang="ts">
    import AppMain from './AppMain.vue';
    import AppHeader from './header/index.vue';
    import SideBar from './sidebar/index.vue';
    import AppTab from './tab/index.vue';

    import { useThemeStore } from '@/store';

    const themeStore = useThemeStore();
</script>

<template>
    <n-layout has-sider wh-full>
        <n-layout-sider
            v-if="!themeStore.isMobile"
            :style="{ background: themeStore.menuBgColor !== '#ffffff' ? themeStore.menuBgColor : undefined }"
            bordered
            collapse-mode="width"
            :collapsed-width="themeStore.sider.collapsedWidth"
            :width="themeStore.sider.width"
            :native-scrollbar="false"
            :collapsed="themeStore.sider.collapsed">
            <SideBar />
        </n-layout-sider>
        <n-drawer
            v-else
            :width="themeStore.sider.width"
            :auto-focus="false"
            :show="!themeStore.sider.collapsed"
            placement="left"
            display-directive="show"
            @mask-click="themeStore.setCollapsed(true)">
            <SideBar />
        </n-drawer>
        <article flex-1 flex-col overflow-hidden>
            <header
                class="global-header"
                bg-white
                px-15
                border-b
                bc-eee
                flex
                items-center
                dark="bg-dark border-0"
                :style="`height: ${themeStore.header.height}px`">
                <AppHeader />
            </header>
            <section class="mt-5" border-b bc-eee hidden sm:block dark:border-0>
                <AppTab />
            </section>
            <section flex-1 overflow-hidden bg="#f6f9f8" dark:bg-hex-101014>
                <AppMain />
            </section>
        </article>
    </n-layout>
</template>

<style scoped lang="scss">
    .global-header {
        box-shadow: 0 1px 2px rgb(0 21 41 / 8%);
    }
</style>
