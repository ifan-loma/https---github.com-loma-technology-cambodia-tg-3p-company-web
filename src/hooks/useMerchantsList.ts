import { useLoading } from '@/hooks';
import { useMerchantsListStore } from '@/store';

export default function useMerchantsList() {
    const merchantListStore = useMerchantsListStore();
    const { loading, setLoading } = useLoading();

    const merchantList = computed(() => merchantListStore.getMerchantsList);

    const setMerchantsList = merchantListStore.setMerchantsList;

    if (!merchantListStore.getMerchantsList.length) {
        setLoading(true);
        merchantListStore
            .setMerchantsList()
            .then(() => {
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    }

    return {
        loading,
        setLoading,
        merchantList,
        setMerchantsList,
    };
}
