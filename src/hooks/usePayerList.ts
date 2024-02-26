import { getListOfPayerNameAndCode } from '@/api';

export default function usePayerList() {
    const payerList = ref<Request_API.payerNameAndCodeRes[]>([]);

    const _getListOfPayerNameAndCode = async () => {
        const { datas } = await getListOfPayerNameAndCode();
        payerList.value = datas ? datas.data : [];
    };

    _getListOfPayerNameAndCode();

    return {
        payerList,
    };
}
