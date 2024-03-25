import { getPaymentChannelSelectList, getPaymentChannelSelectList1 } from '@/api';

export default function usePaymentChannelSelectList() {
    const paymentChannelSelectList = ref<Request_API.PaymentType[]>([]);

    const _getPaymentChannelSelectList = async () => {
        // const { datas } = await getPaymentChannelSelectList();
        const { datas1 } = await getPaymentChannelSelectList1({ params: { paymentType: 1 } });
        const { datas } = await getPaymentChannelSelectList();
        paymentChannelSelectList.value = datas ? datas : [];
        console.log(paymentChannelSelectList);
    };

    _getPaymentChannelSelectList();

    return {
        paymentChannelSelectList,
    };
}
