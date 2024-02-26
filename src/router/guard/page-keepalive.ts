import type { Router } from 'vue-router';

import { useKeepAliveStore } from '@/store';

export function createkeepaliveGuard(router: Router) {
    const keepAliveStore = useKeepAliveStore();

    router.beforeEach(_to => {
        if (_to.meta.keepAlive) keepAliveStore.setkeepAlive(_to.name as string);
    });
}
