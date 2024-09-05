/*
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-03-25 10:16:05
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\views\home\route.ts
 */
import type { RouteType } from '~/types/router';

const Layout = () => import('@/layout/index.vue');

export default {
    name: 'home',
    path: '/',
    component: Layout,
    redirect: '/home',
    meta: {
        title: 'home_page',
        order: 0,
    },
    children: [
        {
            name: 'home',
            path: 'home',
            component: () => import('./index.vue'),
            meta: {
                title: 'home_page',
            },
        },
    ],
} as RouteType;
