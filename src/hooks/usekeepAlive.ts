import { useKeepAliveStore } from '@/store';

export default function usekeepAlive(keepalivename: string, toname: string) {
    const keepAliveStore = useKeepAliveStore();

    onBeforeRouteLeave(to => {
        if (to.name === toname) {
            keepAliveStore.setkeepAlive(keepalivename);
        } else {
            keepAliveStore.removekeepAlive(keepalivename);
        }
    });

    return {};
}
