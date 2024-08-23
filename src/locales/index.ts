import type { App } from 'vue';

import type { Composer } from 'vue-i18n';

import { createI18n } from 'vue-i18n';

import { getLocal, setLocal } from '../utils';

export let i18n: ReturnType<typeof createI18n>;

const language = ref<string>('');

const initPageLang = () => {
    i18n = createI18n({
        fallbackLocale: 'zh-CN',
        messages: {},
        legacy: false,
        silentTranslationWarn: true,
        missingWarn: false,
        silentFallbackWarn: true,
        fallbackWarn: false,
    });

    loadLocaleMessages();
};

export const loadLocaleMessages = async () => {
    language.value = getLocal('language') || 'zh-CN';
    if ((i18n.global as unknown as Composer).locale.value === language.value) {
        return;
    }

    setLocal('language', language.value);

    (i18n.global as unknown as Composer).locale.value = language.value;

    (document.querySelector('html') as HTMLHtmlElement).setAttribute('lang', language.value);
};

export function setupI18n(app: App) {
    initPageLang();
    app.use(i18n);
}
