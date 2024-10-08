import { i18n } from '@/locales/index';
import type { Router } from 'vue-router';

const baseTitle: string = import.meta.env.VITE_APP_TITLE;

export function createPageTitleGuard(router: Router) {
    router.afterEach(to => {
        console.log(to.meta?.title);
        const pageTitle = to.meta?.title;
        if (pageTitle) document.title = `${i18n.global.t(pageTitle as string)} | ${baseTitle}`;
        else document.title = i18n.global.t(baseTitle);
    });
}
