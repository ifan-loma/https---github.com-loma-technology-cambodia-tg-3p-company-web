/*
 * @Author: your name
 * @Date: 2024-03-01 14:05:50
 * @LastEditors: your name
 * @LastEditTime: 2024-07-27 16:08:48
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\store\modules\permission\index.ts
 */
import { basicRoutes } from '@/router/routes';
import { defineStore } from 'pinia';
import type { RoutesType } from '~/types/router';

import { getUserMenus } from '@/api';
import { cloneDeep } from 'lodash-es';
// import { useKeepAliveStore } from '@/store';
const Layout = () => import('@/layout/index.vue');
const modulesRoutes = import.meta.glob('/src/views/**/index.vue');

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
            return this.accessRoutes;
        },
    },
    actions: {
        async getUserMenus() {
            const { datas } = await getUserMenus({
                params: {
                    platformType: 2,
                },
            });
            console.log(datas);
            this.userMenus = datas as any;
        },
        createAsyncRoutes() {
            const modulesRoutesKeys = Object.keys(modulesRoutes);
            const generateRoutes = (list: any[]) => {
                return list.reduce((pre, cur, index) => {
                    let obj: any = {};
                    obj.meta = {};
                    obj.name = cur.authorizationId;
                    if (cur.menuType === 'C') {
                        obj.path = cur.url;
                        if (cur.subMenus) {
                            obj.redirect = cur.subMenus[0].url;
                        }
                        obj.component = Layout;
                    } else {
                        obj.path = cur.url;
                        const i = modulesRoutesKeys.findIndex(ev => ev.includes((cur.url + '/index.vue') as any));
                        obj.component = modulesRoutes[modulesRoutesKeys[i]];
                    }
                    obj.label = cur.name;
                    obj.key = cur.id;
                    obj.menuType = cur.menuType;
                    obj.isHidden = cur.visible;
                    obj.meta.icon = `ant-design:${cur.iconurl}`;
                    obj.meta.order = cur.sort;
                    obj.meta.title = cur.name;
                    if (cur.subMenus) {
                        if (cur.menuType === 'P') {
                            obj.meta.permission = cur.subMenus.filter((i: any) => i.menuType === 'B').map((i: any) => i.authorizationId);
                        } else {
                            obj.children = generateRoutes(cur.subMenus);
                        }
                    }
                    pre.push(obj);
                    return pre;
                }, []);
            };
            this.accessRoutes = generateRoutes(this.userMenus);
            this.accessRoutes.forEach((item: any) => {
                if (!item.children) {
                    const cloneItem = cloneDeep(item);
                    const i = modulesRoutesKeys.findIndex(ev => ev.includes((cloneItem.path + '/index.vue') as any));
                    const children = {
                        component: modulesRoutes[modulesRoutesKeys[i]],
                        ...cloneItem,
                    };
                    item.children = [children];
                    item.component = Layout;
                    item.path = cloneItem.path + 'layout';
                    item.redirect = cloneItem.path;
                }
            });
            const firstroute = this.accessRoutes[0];
            if (firstroute && firstroute.children) {
                const path = firstroute.children.sort((a: any, b: any) => a.meta.order - b.meta.order)[0].path;
                this.accessRoutes[0].redirect = path;
                this.accessRoutes[0].path = '/';
            }
        },
        resetPermission() {
            this.$reset();
        },
    },
});
