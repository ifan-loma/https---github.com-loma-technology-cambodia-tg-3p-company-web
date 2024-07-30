/*
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-07-30 16:59:37
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\hooks\usePayerList.ts
 */
import { getpPayerProviderList } from '@/api';

export default function usePayerList() {
    const payerList = ref<Request_API.payerNameAndCodeRes[]>([]);

    const _getListOfPayerNameAndCode = async () => {
        const { datas } = await getpPayerProviderList();
        payerList.value = datas ? datas.data : [];
    };

    _getListOfPayerNameAndCode();

    return {
        payerList,
    };
}
