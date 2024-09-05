/*
 * @Author: your name
 * @Date: 2024-03-01 12:02:38
 * @LastEditors: your name
 * @LastEditTime: 2024-06-12 18:52:32
 * @Description:
 * @FilePath: \kk-h5-vue\src\locales\index.ts
 */
import type { App } from 'vue';

import type { Composer } from 'vue-i18n';

import { useLangStore } from '@/store';
import { createI18n } from 'vue-i18n';

import { getLocal } from '@/utils';

import { enlang } from './lang/en';
import { zhlang } from './lang/zh';

// import { getTanslateMessages } from '@/api';

const getInitLanguage = () => {
    const Nav_Lang = navigator.language as string;

    const lang = getLocal('language') as string;

    if (lang) {
        return lang;
    }

    return Nav_Lang || 'zh-CN';
};

const initLang = getInitLanguage();

export let i18n: ReturnType<typeof createI18n>;

const initPageLang = () => {
    i18n = createI18n({
        legacy: false,
        fallbackLocale: 'zh-CN',
        globalInjection: true,
        warnHtmlMessage: false,
        fallbackWarn: false,
        missingWarn: false,
        messages: {
            'zh-CN': zhlang,
            'en-US': enlang,
            en: enlang,
            zh: zhlang,
        },
    });
};

export const loadLocaleMessages = async (lang = initLang) => {
    const langStroe = useLangStore();
    if (Object.keys(i18n.global.messages.value as any).includes(lang)) {
        langStroe.setLanguage(lang);
        (i18n.global as unknown as Composer).locale.value = lang;
        (document.querySelector('html') as HTMLHtmlElement).setAttribute('lang', lang);
        return;
    }
    // const { datas } = await getTanslateMessages({ headers: { 'accept-Language': lang } });
    langStroe.setLanguage(lang);
    (i18n.global as unknown as Composer).locale.value = lang;
    // i18n.global.setLocaleMessage(lang, datas[lang]);
    (document.querySelector('html') as HTMLHtmlElement).setAttribute('lang', lang);
};

export function setupI18n(app: App) {
    initPageLang();
    app.use(i18n);
}
