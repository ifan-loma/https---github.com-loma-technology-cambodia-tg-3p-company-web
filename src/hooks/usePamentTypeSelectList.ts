import { getPaymentTypeSelectlList } from '@/api';

export default function usePaymentTypeSelectList() {
    const paymentTypeSelectList = ref<Request_API.Payer[]>([]);

    const _usePaymentTypeSelectList = async () => {
        const { datas } = await getPaymentTypeSelectlList({ params: {} });
        paymentTypeSelectList.value = datas ? datas : [];
    };

    _usePaymentTypeSelectList();

    return {
        paymentTypeSelectList,
    };
}
