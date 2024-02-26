import themeSetting from '~/settings/theme.json';

export function initThemeSettings(): Theme.Setting {
    const isMobile = themeSetting.isMobile || false;
    const darkMode = themeSetting.darkMode || false;
    const sider = themeSetting.sider || { width: 220, collapsedWidth: 64, collapsed: false };
    const header = themeSetting.header || { visible: true, height: 60 };
    const tab = themeSetting.tab || { visible: true, height: 50 };

    return { isMobile, darkMode, sider, header, tab };
}
