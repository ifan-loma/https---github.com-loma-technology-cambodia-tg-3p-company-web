import { router } from '@/router';

export default function usePermission() {
    function hasPermission(value: string): boolean {
        // if (!value) {
        return true;
        // }
        const permission = (router.currentRoute.value.meta.permission as Array<string>) || '';
        return permission ? permission.includes(value) : true;
    }

    return {
        hasPermission,
    };
}
