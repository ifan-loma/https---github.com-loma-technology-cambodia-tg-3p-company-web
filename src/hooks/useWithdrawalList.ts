import { getWithdrawalsList } from '@/api';

export default function useWithdrawalList() {
    const withdrawalList = ref<any[]>([]);

    const _getWithdrawalsList = async () => {
        const { datas } = await getWithdrawalsList();
        withdrawalList.value = datas.data || [];
    };

    _getWithdrawalsList();

    return {
        withdrawalList,
    };
}
