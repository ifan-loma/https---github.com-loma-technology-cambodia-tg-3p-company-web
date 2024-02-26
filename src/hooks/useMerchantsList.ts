import { getfindAllMerchantNameAndCode } from '@/api';

export default function useMerchantsList() {
    const merchantList = ref<Request_API.merchantNameAndCodeRes[]>([]);

    const _getMerchantsList = async () => {
        const { datas } = await getfindAllMerchantNameAndCode();
        merchantList.value = datas ? datas.data : [];
    };

    _getMerchantsList();

    return {
        merchantList,
    };
}
