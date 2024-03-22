import { getCurrencySelectList } from '@/api';

export default function useCurrencySelectList() {
    const currencySelectList = ref<Request_API.allCurrenciesRes[]>([]);

    const _getCurrencySelectList = async () => {
        const { datas } = await getCurrencySelectList({ params: {} });
        currencySelectList.value = datas ? datas : [];
        console.log(currencySelectList);
    };

    _getCurrencySelectList();

    return {
        currencySelectList,
    };
}
