import { getCurrencyBoxList } from '@/api';

export default function useCurrencyList() {
    const currencyList = ref<any[]>([]);
    const { t } = useI18n();
    const currencyOptions = ref<any[]>([]);
    const getCurrencyList = async () => {
        const { datas } = await getCurrencyBoxList({ params: {} });
        currencyList.value = datas ? datas : [];
        datas.forEach((item: any) => {
            currencyOptions.value.push({
                label: item.currencyName,
                value: item.currencyId.toString(),
                icon: item.currencyIcon,
            });
        });
        currencyOptions.value.unshift({
            value: '',
            label: t('all'),
        });
    };

    getCurrencyList();

    return {
        currencyList,
        currencyOptions,
    };
}
