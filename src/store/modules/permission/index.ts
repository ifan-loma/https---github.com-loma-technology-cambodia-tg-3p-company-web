/*
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-04-10 18:43:40
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\store\modules\permission\index.ts
 */
import { asyncRoutes, basicRoutes } from '@/router/routes';
import { defineStore } from 'pinia';
import type { RoutesType } from '~/types/router';

import { useKeepAliveStore } from '@/store';

import { getUserMenus } from '@/api';

export const usePermissionStore = defineStore('permissionStore', {
    state() {
        return {
            accessRoutes: <RoutesType>[],
            userMenus: <Request_API.menuResult[]>[],
        };
    },
    getters: {
        routes(): RoutesType {
            return basicRoutes.concat(this.accessRoutes);
        },
        menus(): RoutesType {
            return this.accessRoutes.filter(item => item.name && item.isHidden !== true);
        },
    },
    actions: {
        async getUserMenus() {
            const { datas } = await getUserMenus();
            this.userMenus = datas.data;
        },
        generateRoutes(route: RoutesType) {
            this.accessRoutes = route;
            console.log(route);
        },

        createAsyncRoutes() {
            const keepAliveStore = useKeepAliveStore();
            const generateRoutes = (list: any[], treeMap: any[]) => {
                return treeMap.reduce((pre, cur, index) => {
                    const item = list.filter(e => e.authorizationId === cur.name)[0];

                    if (item) {
                        if (item.status) {
                            if (item.iconurl) cur.meta.icon = `ant-design:${item.iconurl}`;
                            if (item.sort) cur.meta.order = item.sort;
                            if (cur.keepAlive) keepAliveStore.setkeepAlive(cur.name);
                            if (!item.visible) cur.isHidden = true;
                            if (item.name) {
                                if (cur.name === 'home') {
                                    cur.children[0].meta.title = item.name;
                                } else {
                                    cur.meta.title = item.name;
                                }
                            }
                            if (cur.children && cur.children.length === 1) cur.children[0].meta.icon = cur.meta.icon;
                            if (item.subMenus) {
                                if (treeMap[index].children) {
                                    cur.children = generateRoutes(item.subMenus, treeMap[index].children);
                                } else {
                                    cur.meta.permission = item.subMenus
                                        .filter(i => i.menuType === 'B')
                                        .map(i => i.authorizationId.split(`${cur.name}:`)[1]);
                                }
                            } else {
                                if (item.menuType === 'C' && cur.name !== 'home') {
                                    return pre;
                                }
                            }
                            pre.push(cur);
                        }
                    }

                    return pre;
                }, []);
            };
            this.generateRoutes(generateRoutes(this.userMenus, asyncRoutes));
            // this.generateRoutes(asyncRoutes);
        },
        resetPermission() {
            this.$reset();
        },
    },
});
