<script setup lang="tsx">
    import { useAppStore, usePermissionStore, useThemeStore } from '@/store';
    import { isUrl } from '@/utils';
    import { MenuInst, MenuOption, NEllipsis, darkTheme } from 'naive-ui';
    import { getCmsLink } from '~/src/api';

    import { useLangStore } from '@/store';
    const langStore = useLangStore();

    const { t } = useI18n();
    const router = useRouter();
    const currentRoute = useRoute();
    const permissionStore = usePermissionStore();
    const themeStore = useThemeStore();
    const appStore = useAppStore();

    const menu = ref<MenuInst>();

    watch(currentRoute, async () => {
        await nextTick();
        menu.value?.showOption();
    });

    let menuItem = ref<any[]>([]);
    const menuOptions = computed(() => {
        return getMenuItem(permissionStore.menus || [], menuItem.value);
    });

    interface MenuItem {
        label: string;
        key: string;
        path: string;
        show?: boolean;
        icon: (() => import('vue').VNodeChild) | null;
        order: number;
        children?: Array<MenuItem>;
    }

    interface MenuItem {
        label: string;
        key: string;
        path: string;
        show?: boolean;
        icon: (() => import('vue').VNodeChild) | null;
        order: number;
        children?: Array<MenuItem>;
    }

    function getMenuItem(routes: any, menuItem: any): MenuItem {
        routes.forEach((route: any, index: number) => {
            if (route.menuType === 'P') {
                menuItem.push({
                    label: () => <NEllipsis>{{ default: () => t(route.meta?.title as string) }}</NEllipsis>,
                    key: route.name,
                    show: route.show,
                    path: route.path,
                    icon: route.icon,
                    order: route.meta?.order,
                });
            } else {
                menuItem.push({
                    label: () => <NEllipsis>{{ default: () => t(route.meta?.title as string) }}</NEllipsis>,
                    key: route.name,
                    show: route.show,
                    path: route.path,
                    icon: route.icon,
                    order: route.meta?.order,
                    children: [],
                });
                getMenuItem(route.children || [], menuItem[index].children);
            }
        });
        return menuItem.sort((a: any, b: any) => a.order - b.order);
    }

    const src = ref('');
    const handleMenuSelect = async (key: string, item: MenuOption) => {
        if (key === '/cmslayout') {
            window.$loadingBar?.start();
            try {
                src.value = '';
                const { message } = await getCmsLink();
                window.$loadingBar?.finish();
                src.value = message ? `${message}&language=${langStore.language}` : '';
                window.open(src.value);
            } catch (err) {
                window.$loadingBar?.finish();
                console.log(err);
            }
            return;
        }
        const menuItem = item as MenuItem & MenuOption;
        if (isUrl(menuItem.path)) {
            window.open(menuItem.path);
            return;
        }
        if (menuItem.path === currentRoute.path && !currentRoute.meta?.keepAlive) appStore.reloadPage();
        else router.push(menuItem.path);

        // 手机端自动收起菜单
        themeStore.isMobile && themeStore.setCollapsed(true);
    };
</script>

<template>
    <n-config-provider :theme="themeStore.darkMode ? darkTheme : themeStore.menuBgColor !== '#ffffff' ? darkTheme : null">
        <n-menu
            ref="menu"
            accordion
            :indent="18"
            :collapsed-icon-size="22"
            :collapsed-width="64"
            :options="(menuOptions as any)"
            :value="(currentRoute.name as any)"
            @update:value="handleMenuSelect" />
    </n-config-provider>
</template>
