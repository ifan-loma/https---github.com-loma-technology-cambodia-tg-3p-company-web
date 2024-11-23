import type { App } from 'vue';

import type { Composer } from 'vue-i18n';

import { useLangStore } from '@/store';
import { createI18n } from 'vue-i18n';

import { getLocal } from '@/utils';

import enUS from './lang/en-US.json';
import filPH from './lang/fil-PH.json';
import jaJP from './lang/ja-JP.json';
import kmKH from './lang/km-KH.json';
import koKR from './lang/ko-KR.json';
import msMY from './lang/ms-MY.json';
import ruRU from './lang/ru-RU.json';
import thTH from './lang/th-TH.json';
import viVN from './lang/vi-VN.json';
import zhCN from './lang/zh-CN.json';
import zhTW from './lang/zh-TW.json';

const getInitLanguage = () => {
    const lang = getLocal('language') as string;
    if (lang) {
        return lang;
    }

    return lang || 'zh-CN';
};

const initLang = getInitLanguage();

const messages = {
    'zh-CN': {
        ...zhCN,
    },
    'en-US': {
        ...enUS,
    },
    'km-KH': {
        ...kmKH,
    },
    'ja-JP': {
        ...jaJP,
    },
    'zh-TW': {
        ...zhTW,
    },
    'fil-PH': {
        ...filPH,
    },
    'ms-MY': {
        ...msMY,
    },
    'ru-RU': {
        ...ruRU,
    },
    'th-TH': {
        ...thTH,
    },
    'ko-KR': {
        ...koKR,
    },
    'vi-VN': {
        ...viVN,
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
