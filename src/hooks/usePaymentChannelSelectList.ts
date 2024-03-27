import { getPaymentChannelSelectList} from '@/api';

export default function usePaymentChannelSelectList() {
    const paymentChannelSelectList = ref<Request_API.PaymentType[]>([]);

    const _getPaymentChannelSelectList = async () => {
        const { datas } = await getPaymentChannelSelectList();
        paymentChannelSelectList.value = datas ? datas : [];
    };

    _getPaymentChannelSelectList();

    return {
        paymentChannelSelectList,
    };
}
