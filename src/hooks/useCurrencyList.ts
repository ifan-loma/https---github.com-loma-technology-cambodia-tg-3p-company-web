import { postfindAllCurrencies } from '@/api';

export default function useCurrencyList() {
    const currencyList = ref<Request_API.allCurrenciesRes[]>([]);

    const _postfindAllCurrencies = async () => {
        const { datas } = await postfindAllCurrencies({ params: {} });
        currencyList.value = datas.data || [];
    };

    _postfindAllCurrencies();

    return {
        currencyList,
    };
}
