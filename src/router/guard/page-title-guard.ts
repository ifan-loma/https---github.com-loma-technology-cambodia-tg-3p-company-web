import type { Router } from 'vue-router';
import { i18n } from '@/locales';

const baseTitle: string = import.meta.env.VITE_APP_TITLE;

export function createPageTitleGuard(router: Router) {
    router.afterEach(to => {
        const pageTitle = (i18n.global as any).t(to.meta?.title);
        if (pageTitle) document.title = `${pageTitle} | ${baseTitle}`;
        else document.title = baseTitle;
    });
}
