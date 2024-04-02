/*
 * @Author: your name
 * @Date: 2024-03-30 13:47:20
 * @LastEditors: your name
 * @LastEditTime: 2024-03-30 13:59:37
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\hooks\usePhoneList.ts
 */
import { queryPhoneList } from '@/api';

export default function usePhoneList() {
    const phoneList = ref<any[]>([]);

    const queryPhoneListHandle = async () => {
        const { datas } = await queryPhoneList({ params: {} });
        phoneList.value = datas || [];
    };

    queryPhoneListHandle();

    return {
        phoneList,
    };
}
