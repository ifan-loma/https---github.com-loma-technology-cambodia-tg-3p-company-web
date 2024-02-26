import type { Router } from 'vue-router';
import { createPageLoadingGuard } from './page-loading-guard';
import { createPageTitleGuard } from './page-title-guard';
import { createPermissionGuard } from './permission-guard';
import { createkeepaliveGuard } from './page-keepalive';

export function setupRouterGuard(router: Router) {
    createPageLoadingGuard(router);
    createPermissionGuard(router);
    createPageTitleGuard(router);
    createkeepaliveGuard(router);
}
