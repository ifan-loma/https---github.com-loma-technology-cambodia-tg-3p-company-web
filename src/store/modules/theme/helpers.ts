/*
 * @Description:
 * @Author: Disha
 * @Date: 2024-02-26 10:15:10
 * @LastEditors: Disha
 * @LastEditTime: 2024-06-26 15:46:07
 * @FilePath: \kk-merchant-web-vue\src\store\modules\theme\helpers.ts
 */

import themeSetting from '~/settings/theme.json';
import type { GlobalThemeOverrides } from 'naive-ui';
import { addColorAlpha, getColorPalette } from '@/utils';

type ColorType = 'primary' | 'info' | 'success' | 'warning' | 'error';
type ColorScene = '' | 'Suppl' | 'Hover' | 'Pressed' | 'Active';
type ColorKey = `${ColorType}Color${ColorScene}`;
type ThemeColor = Partial<Record<ColorKey, string>>;

interface ColorAction {
    scene: ColorScene;
    handler: (color: string) => string;
}

export function initThemeSettings(): Theme.Setting {
    const isMobile = themeSetting.isMobile || false;
    const darkMode = themeSetting.darkMode || false;
    const sider = themeSetting.sider || { width: 220, collapsedWidth: 64, collapsed: false };
    const settingSlider = themeSetting.settingSlider || { width: 300, collapsedWidth: 100, collapsed: false };
    const header = themeSetting.header || { visible: true, height: 60 };
    const tab = themeSetting.tab || { visible: true, height: 50 };
    const primaryColor = themeSetting.primaryColor || '#259cd8';
    const otherColor = themeSetting.otherColor || {
        info: '#259cd8',
        success: '#52c41a',
        warning: '#faad14',
        error: '#f5222d',
    };
    const menuBgColor = '#041527';

    return { isMobile, darkMode, sider, header, tab, primaryColor, otherColor, settingSlider, menuBgColor };
}

/** 获取naive的主题颜色 */
export function getNaiveThemeOverrides(colors: Record<ColorType, string>): GlobalThemeOverrides {
    const { primary, info, success, warning, error } = colors;

    const themeColors = getThemeColors([
        ['primary', primary],
        ['info', info],
        ['success', success],
        ['warning', warning],
        ['error', error],
    ]);

    const colorLoading = primary;

    return {
        common: {
            ...themeColors,
        },
        LoadingBar: {
            colorLoading,
        },
    };
}

/** 获取主题颜色的各种场景对应的颜色 */
function getThemeColors(colors: [ColorType, string][]) {
    const colorActions: ColorAction[] = [
        { scene: '', handler: color => color },
        { scene: 'Suppl', handler: color => color },
        { scene: 'Hover', handler: color => getColorPalette(color, 5) },
        { scene: 'Pressed', handler: color => getColorPalette(color, 7) },
        { scene: 'Active', handler: color => addColorAlpha(color, 0.1) },
    ];

    const themeColor: ThemeColor = {};

    colors.forEach(color => {
        colorActions.forEach(action => {
            const [colorType, colorValue] = color;
            const colorKey: ColorKey = `${colorType}Color${action.scene}`;
            themeColor[colorKey] = action.handler(colorValue);
        });
    });

    return themeColor;
}
