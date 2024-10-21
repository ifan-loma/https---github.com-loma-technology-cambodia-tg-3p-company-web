import { getCurrencyBoxList } from '@/api';

export default function useCurrencyList() {
    const currencyList = ref<any[]>([]);

    const getCurrencyList = async () => {
        const { datas } = await getCurrencyBoxList({ params: {} });
        currencyList.value = datas ? datas : [];
    };

    getCurrencyList();

    return {
        currencyList,
    };
}
