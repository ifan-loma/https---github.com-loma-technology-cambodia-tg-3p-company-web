import { getPaymentChannelSelectList } from '@/api';

export default function usePaymentChannelSelectList() {
    const paymentChannelSelectList = ref<Request_API.PaymentType[]>([]);

    const _getPaymentChannelSelectList = async () => {
        const { datas } = await getPaymentChannelSelectList({ params: {} });
        paymentChannelSelectList.value = datas ? datas : [];
        console.log(paymentChannelSelectList);
    };

    _getPaymentChannelSelectList();

    return {
        paymentChannelSelectList,
    };
}
