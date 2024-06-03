/*
 * @Author: your name
 * @Date: 2024-03-23 09:47:25
 * @LastEditors: your name
 * @LastEditTime: 2024-06-03 10:17:49
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\hooks\useCurrencySelectList.ts
 */
import { getCurrencySelectList } from '@/api';

export default function useCurrencySelectList() {
    const currencySelectList = ref<Request_API.allCurrenciesRes[]>([]);

    const _getCurrencySelectList = async () => {
        const { datas } = await getCurrencySelectList({ params: {} });
        currencySelectList.value = datas ? datas : [];
    };

    _getCurrencySelectList();

    return {
        currencySelectList,
    };
}
