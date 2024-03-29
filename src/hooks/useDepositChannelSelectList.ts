import { getDepositChannelSelectList } from '@/api';

export default function useDepositChannelSelectList() {
    const depositChannelSelectList = ref<Request_API.PaymentType[]>([]);

    const _getDepositChannelSelectList = async () => {
        const { datas } = await getDepositChannelSelectList();
        depositChannelSelectList.value = datas ? datas : [];
    };

    _getDepositChannelSelectList();

    return {
        depositChannelSelectList,
    };
}
