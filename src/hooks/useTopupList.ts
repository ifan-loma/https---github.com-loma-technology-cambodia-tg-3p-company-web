import { getTopupList } from '@/api';

export default function useTopUpList() {
    const topupList = ref<any[]>([]);

    const _getTopupList = async () => {
        const { datas } = await getTopupList();
        topupList.value = datas.data || [];
    };

    _getTopupList();

    return {
        topupList,
    };
}
