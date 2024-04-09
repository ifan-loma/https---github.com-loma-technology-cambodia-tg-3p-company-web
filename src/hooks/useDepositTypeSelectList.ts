import { getDepositTypeSelectlList } from '@/api';

export default function useDepositTypeSelectList() {
    const depositTypeSelectList = ref<Request_API.Payer[]>([]);

    const _useDepositTypeSelectList = async () => {
        const { datas } = await getDepositTypeSelectlList({ params: {} });
        depositTypeSelectList.value = datas ? datas : [];
    };

    _useDepositTypeSelectList();

    return {
        depositTypeSelectList,
        _useDepositTypeSelectList
    };
}
