import { getDepositTabSelectlList } from '@/api';

export default function useDepositTabSelectList() {
    const depositTabSelectList = ref<Request_API.Payer[]>([]);

    const _useDepositTabSelectList = async () => {
        const { datas } = await getDepositTabSelectlList({ params: {} });
        depositTabSelectList.value = datas ? datas : [];
    };

    _useDepositTabSelectList();

    return {
        depositTabSelectList,
    };
}
