/*
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-03-23 09:59:33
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
        order: 0,
    },
    children: [
        {
            name: '首页',
            path: 'home',
            component: () => import('./index.vue'),
            meta: {
                title: '首页',
            },
        },
    ],
} as RouteType;
