import type { RouteType, RoutesType } from '~/types/router';

export const basicRoutes: RoutesType = [
    {
        name: '404',
        path: '/404',
        component: () => import('@/views/error-page/404.vue'),
        isHidden: true,
        meta: {
            title: '404',
        },
    },
    {
        name: 'Login',
        path: '/login',
        component: () => import('@/views/login/index.vue'),
        isHidden: true,
        meta: {
            title: 'Login_page',
        },
    },
];

export const NOT_FOUND_ROUTE: RouteType = {
    name: 'NotFound',
    path: '/:pathMatch(.*)*',
    redirect: '/home',
    isHidden: true,
};

export const EMPTY_ROUTE: RouteType = {
    name: 'Empty',
    path: '/:pathMatch(.*)*',
    component: () => {},
};
