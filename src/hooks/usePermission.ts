/*
 * @Author: your name
 * @Date: 2024-07-10 13:39:53
 * @LastEditors: your name
 * @LastEditTime: 2024-07-27 15:09:14
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\hooks\usePermission.ts
 */
import { router } from '@/router';

export default function usePermission() {
    function hasPermission(value: string): boolean {
        if (!value) {
            return true;
        }
        const permission = (router.currentRoute.value.meta.permission as Array<string>) || '';
        return permission ? permission.includes(value) : true;
    }

    return {
        hasPermission,
    };
}
