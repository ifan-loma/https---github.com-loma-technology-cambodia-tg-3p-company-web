import { getPayerSelectlList } from '@/api';

export default function usePayerSelectList() {
    const payerSelectList = ref<Request_API.Payer[]>([]);

    const _usePayerSelectList = async () => {
        const { datas } = await getPayerSelectlList({ params: {} });
        payerSelectList.value = datas ? datas : [];
    };

    _usePayerSelectList();

    return {
        payerSelectList,
    };
}
