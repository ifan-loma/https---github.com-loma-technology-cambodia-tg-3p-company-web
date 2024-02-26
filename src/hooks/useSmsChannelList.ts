import { getfindSmsChannelList } from '@/api';

export default function useSmsChannelList() {
    const smsChannelList = ref<any[]>([]);

    const _getfindSmsChannelList = async () => {
        const { datas } = await getfindSmsChannelList();
        smsChannelList.value = datas.data || [];
    };

    _getfindSmsChannelList();

    return {
        smsChannelList,
    };
}
