import { useEventListener } from '@vueuse/core';
import { useTabStore } from '@/store';

export default function useGlobalEvents() {
    const tab = useTabStore();

    useEventListener(window, 'beforeunload', () => {
        tab.cacheTabRoutes();
    });
}
