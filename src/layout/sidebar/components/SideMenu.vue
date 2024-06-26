<script setup lang="ts">
    import type { MenuInst, MenuOption, GlobalThemeOverrides } from 'naive-ui';
    import type { Meta, RouteType } from '~/types/router';
    import { darkTheme } from 'naive-ui';
    import { useAppStore, usePermissionStore, useThemeStore } from '@/store';
    import { isUrl, renderCustomIcon, renderIcon } from '@/utils';

    const { t } = useI18n();
    const router = useRouter();
    const currentRoute = useRoute();
    const permissionStore = usePermissionStore();
    const themeStore = useThemeStore();
    const appStore = useAppStore();

    const themeOverrides: GlobalThemeOverrides = {
        common: {
            primaryColor: '#fff',
        },
    };

    const whitethemeOverrides: GlobalThemeOverrides = {
        common: {
            primaryColor: '#0960bd',
        },
    };
    const menu = ref<MenuInst>();
    watch(currentRoute, async () => {
        await nextTick();
        menu.value?.showOption();
    });

    const menuOptions = computed(() => {
        return permissionStore.menus.map(item => getMenuItem(item)).sort((a, b) => a.order - b.order);
    });

    function resolvePath(basePath: string, path: string) {
        if (isUrl(path)) return path;
        return `/${[basePath, path]
            .filter(path => !!path && path !== '/')
            .map(path => path.replace(/(^\/)|(\/$)/g, ''))
            .join('/')}`;
    }

    interface MenuItem {
        label: string;
        key: string;
        path: string;
        icon: (() => import('vue').VNodeChild) | null;
        order: number;
        children?: Array<MenuItem>;
    }

    function getMenuItem(route: RouteType, basePath = ''): MenuItem {
        let menuItem: MenuItem = {
            label: t((route.meta && route.meta.title) || route.name),
            key: route.name,
            path: resolvePath(basePath, route.path),
            icon: getIcon(route.meta),
            order: route.meta?.order || 0,
        };

        const visibleChildren = route.children ? route.children.filter((item: RouteType) => item.name && !item.isHidden) : [];

        if (!visibleChildren.length) return menuItem;

        if (route.name === 'home') {
            // if (visibleChildren.length === 1) {
            const singleRoute = visibleChildren[0];
            menuItem = {
                label: t(singleRoute.meta?.title as string),
                key: singleRoute.name,
                path: resolvePath(menuItem.path, singleRoute.path),
                icon: getIcon(singleRoute.meta),
                order: menuItem.order,
            };
            const visibleItems = singleRoute.children ? singleRoute.children.filter((item: RouteType) => item.name && !item.isHidden) : [];

            if (visibleItems.length === 1) menuItem = getMenuItem(visibleItems[0], menuItem.path);
            else if (visibleItems.length > 1)
                menuItem.children = visibleItems.map(item => getMenuItem(item, menuItem.path)).sort((a, b) => a.order - b.order);
        } else {
            menuItem.children = visibleChildren.map(item => getMenuItem(item, menuItem.path)).sort((a, b) => a.order - b.order);
        }

        return menuItem;
    }

    function getIcon(meta?: Meta): (() => import('vue').VNodeChild) | null {
        if (meta?.customIcon) return renderCustomIcon(meta.customIcon, { size: 18 });
        if (meta?.icon) return renderIcon(meta.icon, { size: 18 });
        return renderIcon('ant-design:account-book-filled', { size: 18 });
    }

    function handleMenuSelect(key: string, item: MenuOption) {
        const menuItem = item as MenuItem & MenuOption;
        if (isUrl(menuItem.path)) {
            window.open(menuItem.path);
            return;
        }
        if (menuItem.path === currentRoute.path && !currentRoute.meta?.keepAlive) appStore.reloadPage();
        else router.push(menuItem.path);

        // 手机端自动收起菜单
        themeStore.isMobile && themeStore.setCollapsed(true);
    }
</script>

<template>
    <n-config-provider
        :theme-overrides="themeStore.menuBgColor !== '#ffffff' ? themeOverrides : whitethemeOverrides"
        :theme="themeStore.darkMode ? darkTheme : themeStore.menuBgColor !== '#ffffff' ? darkTheme : null">
        <n-menu
            ref="menu"
            class="side-menu"
            :class="{ menuBgColor: themeStore.menuBgColor !== '#ffffff' }"
            accordion
            :indent="18"
            :collapsed-icon-size="22"
            :collapsed-width="64"
            :options="(menuOptions as any)"
            :value="(currentRoute.meta && currentRoute.meta.activeMenu) || currentRoute.name"
            @update:value="handleMenuSelect" />
    </n-config-provider>
</template>

<style lang="scss">
    .side-menu:not(.n-menu--collapsed) {
        .n-menu-item-content {
            &::before {
                left: 5px;
                right: 5px;
            }
            &.n-menu-item-content--selected,
            &:hover {
                &::before {
                    border-left: 4px solid #0960bd;
                }
            }
        }
    }

    .menuBgColor {
        .n-menu-item-content {
            &::before {
                left: 5px;
                right: 5px;
            }

            .n-menu-item-content__icon,
            .n-menu-item-content-header {
                color: #ffffffb3;
            }

            .n-menu-item-content-header {
                transition: none !important;
            }
            &.n-menu-item-content--selected {
                &::before {
                    transition: none !important;
                    background-color: #0960bd !important;
                }
            }
            &:hover {
                &::before {
                    border-left: none !important;
                }
            }
        }
    }
</style>
