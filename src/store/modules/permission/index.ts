/*
 * @Author: your name
 * @Date: 2024-03-01 14:05:50
 * @LastEditors: your name
 * @LastEditTime: 2024-07-29 18:47:55
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\store\modules\permission\index.ts
 */
import { getUserMenus } from '@/api';
import { basicRoutes } from '@/router/routes';
import { getIcon, resolvePath } from '@/utils';
import { cloneDeep } from 'lodash-es';
import { defineStore } from 'pinia';
import { i18n } from '~/src/locales';
import type { RoutesType } from '~/types/router';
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
                        if (cur.parentId === 0) {
                            obj.path = resolvePath('', cur.url);
                            if (cur.subMenus) {
                                obj.redirect = resolvePath('', cur.subMenus[0].url);
                            }
                            obj.component = Layout;
                        } else {
                            obj.path = resolvePath('', cur.url);
                        }
                    } else {
                        obj.path = resolvePath('', cur.url);
                        const i = modulesRoutesKeys.findIndex(ev => ev.includes((resolvePath('', cur.url) + '/index.vue') as any));
                        obj.component = modulesRoutes[modulesRoutesKeys[i]];
                    }
                    obj.label = (i18n.global.t as unknown as (key: string) => string)(cur.name);
                    obj.key = cur.authorizationId;
                    obj.menuType = cur.menuType;
                    obj.show = cur.visible;
                    obj.icon = getIcon(`ant-design:${cur.iconurl}`);
                    obj.meta.order = cur.sort;
                    obj.meta.title = (i18n.global.t as unknown as (key: string) => string)(cur.name);
                    if (cur.subMenus) {
                        if (cur.menuType === 'P') {
                            obj.meta.permission = cur.subMenus.filter((i: any) => i.menuType === 'B').map((i: any) => i.authorizationId);
                        } else {
                            obj.children = generateRoutes(cur.subMenus).sort((a: any, b: any) => a.meta.order - b.meta.order);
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
            this.accessRoutes.sort((a, b) => (a.meta?.order || 0) - (b.meta?.order || 0));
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
