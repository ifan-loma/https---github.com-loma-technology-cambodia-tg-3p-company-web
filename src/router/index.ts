import type { App } from 'vue';
import type { RouteType, RoutesType } from '~/types/router';

import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router';
import { setupRouterGuard } from './guard';
import { EMPTY_ROUTE, NOT_FOUND_ROUTE, basicRoutes } from './routes';
import { useUserStore, usePermissionStore, useLangStore, useActivityStore, useGameVenueStore } from '@/store';

const isHash = import.meta.env.VITE_USE_HASH === 'true';

export const router = createRouter({
    history: isHash ? createWebHashHistory('/') : createWebHistory('/'),
    routes: basicRoutes,
    scrollBehavior: () => ({ left: 0, top: 0 }),
});

export async function setupRouter(app: App) {
    const userStore = useUserStore();
    try {
        if (userStore.getJWT) await addDynamicRoutes();
    } catch (error) {
        userStore.logout();
    }
    setupRouterGuard(router);
    app.use(router);
}

export async function addDynamicRoutes() {
    try {
        const permissionStore = usePermissionStore();
        const langStore = useLangStore();
        const activityStore = useActivityStore();
        const gameVenueStore = useGameVenueStore();
        await Promise.all([
            permissionStore.getUserMenus(),
            langStore.getLanguageList(),
            activityStore.getMerchantMappedActivities(),
            // gameVenueStore.getMerchantMappedGameVenues(),
        ]);
        permissionStore.createAsyncRoutes();
        permissionStore.menus.forEach((route: RouteType) => {
            router.addRoute(route);
        });
        router.hasRoute(EMPTY_ROUTE.name) && router.removeRoute(EMPTY_ROUTE.name);
        router.addRoute(NOT_FOUND_ROUTE);
    } catch (error) {
        console.error(error);
    }
}

export async function resetRouter() {
    const basicRouteNames = getRouteNames(basicRoutes);
    router.getRoutes().forEach(route => {
        const name = route.name as string;
        if (!basicRouteNames.includes(name)) router.removeRoute(name);
    });
}

export function getRouteNames(routes: RoutesType) {
    return routes.map(route => getRouteName(route)).flat(1);
}

function getRouteName(route: RouteType) {
    const names = [route.name];
    if (route.children && route.children.length) names.push(...route.children.map(item => getRouteName(item as RouteType)).flat(1));
    return names;
}
