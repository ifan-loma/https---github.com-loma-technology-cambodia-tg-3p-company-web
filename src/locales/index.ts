import type { App } from 'vue';

import type { Composer } from 'vue-i18n';

import { createI18n } from 'vue-i18n';

import { useLangStore } from '@/store';
import { enlang } from './lang/en';
import { zhlang } from './lang/zh';

const INIT_LANG = 'zh';

let langStore: ReturnType<typeof useLangStore>;

export let i18n: ReturnType<typeof createI18n>;

const getInitLanguage = (): string => {
    const Nav_Lang = navigator.language.split('-')[0];

    const lang = langStore.getLanguage ?? '';

    return lang || Nav_Lang || INIT_LANG;
};

const initPageLang = () => {
    i18n = createI18n({
        fallbackLocale: 'zh',
        messages: {
            en: enlang,
            zh: zhlang,
        },
        legacy: false,
        silentTranslationWarn: true,
        missingWarn: false,
        silentFallbackWarn: true,
        fallbackWarn: false,
    });

    loadLocaleMessages(getInitLanguage());
};

export const loadLocaleMessages = async (lang: string) => {
    if ((i18n.global as unknown as Composer).locale.value === lang) {
        return;
    }
    langStore.setLanguage(lang);

    (i18n.global as unknown as Composer).locale.value = lang;

    (document.querySelector('html') as HTMLHtmlElement).setAttribute('lang', lang);
};

export function setupI18n(app: App) {
    langStore = useLangStore();
    initPageLang();
    app.use(i18n);
}
