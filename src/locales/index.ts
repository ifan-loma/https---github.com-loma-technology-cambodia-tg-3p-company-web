import type { App } from 'vue';

import type { Composer } from 'vue-i18n';

import { useLangStore } from '@/store';
import { createI18n } from 'vue-i18n';

import { getLocal } from '@/utils';

import { enlang } from './lang/en';
import { zhlang } from './lang/zh';

const getInitLanguage = () => {
    const Nav_Lang = navigator.language as string;

    const lang = getLocal('language') as string;
    if (lang) {
        return lang;
    }

    return Nav_Lang || 'zh-CN';
};

const initLang = getInitLanguage();

const messages = {
    'zh-CN': {
        ...zhlang,
    },
    'en-US': {
        ...enlang,
    },
};
export const i18n = createI18n({
    legacy: false,
    fallbackLocale: 'zh-CN',
    globalInjection: true,
    warnHtmlMessage: false,
    messages: messages,
});

export const loadLocaleMessages = async (lang = initLang) => {
    const langStroe = useLangStore();
    if (Object.keys(i18n.global.messages.value as any).includes(lang)) {
        langStroe.setLanguage(lang);
        (i18n.global as unknown as Composer).locale.value = lang;
        (document.querySelector('html') as HTMLHtmlElement).setAttribute('lang', lang);
        return;
    }
    langStroe.setLanguage(lang);
    (i18n.global as unknown as Composer).locale.value = lang;
    (document.querySelector('html') as HTMLHtmlElement).setAttribute('lang', lang);
};

export function setupI18n(app: App) {
    app.use(i18n);
}
