/*
 * @Description:
 * @Author: Disha
 * @Date: 2024-02-26 10:15:10
 * @LastEditors: Disha
 * @LastEditTime: 2024-06-26 15:44:43
 * @FilePath: \kk-merchant-web-vue\src\store\modules\theme\index.ts
 */

import type { GlobalThemeOverrides } from 'naive-ui';
import { darkTheme } from 'naive-ui';
import type { BuiltInGlobalTheme } from 'naive-ui/es/themes/interface';
import { defineStore } from 'pinia';
import { getNaiveThemeOverrides, initThemeSettings } from './helpers';

type ThemeState = Theme.Setting;

export const useThemeStore = defineStore('themeStore', {
    state: (): ThemeState => initThemeSettings(),
    getters: {
        naiveThemeOverrides(): GlobalThemeOverrides {
            return getNaiveThemeOverrides({ primary: this.primaryColor, ...this.otherColor });
        },
        naiveTheme(): BuiltInGlobalTheme | undefined {
            return this.darkMode ? darkTheme : undefined;
        },
    },
    persist: {
        paths: ['darkMode', 'menuBgColor'],
    },
    actions: {
        setIsMobile(isMobile: boolean) {
            this.isMobile = isMobile;
        },
        /** 切换/关闭 折叠侧边栏 */
        toggleCollapsed() {
            this.sider.collapsed = !this.sider.collapsed;
        },
        /** 设置 折叠侧边栏 */
        setCollapsed(collapsed: boolean) {
            this.sider.collapsed = collapsed;
        },
        toggleDarkMode() {
            this.darkMode = !this.darkMode;
        },
        toggleCollapsedSetting() {
            this.settingSlider.collapsed = !this.settingSlider.collapsed;
        },
        /** 配置折叠式侧边栏 */
        setCollapsedSetting(collapsed: boolean) {
            this.settingSlider.collapsed = collapsed;
        },

        toggleMenuBgColor(color: string) {
            this.menuBgColor = color;
        },
    },
});
