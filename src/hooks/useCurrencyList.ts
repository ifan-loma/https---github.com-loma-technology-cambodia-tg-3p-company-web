/*
 * @Author: your name
 * @Date: 2024-03-23 09:47:25
 * @LastEditors: your name
 * @LastEditTime: 2024-07-31 14:15:35
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\hooks\useCurrencyList.ts
 */
import { getCurrencyBoxList } from '@/api';

export default function useCurrencyList() {
    const currencyList = ref<Request_API.allCurrenciesRes[]>([]);

    const getCurrencyList = async () => {
        const { datas } = await getCurrencyBoxList({ params: {} });
        currencyList.value = datas ? datas : [];
    };

    getCurrencyList();

    return {
        currencyList,
    };
}
